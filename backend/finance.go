package main

import (
	"encoding/json"
	"errors"
	"net/http"
	"strconv"
	"strings"
	"time"

	"github.com/jackc/pgx/v5"
)

// Money in and money out in one place: invoice payments and refunds come from
// the payments ledger, everything else is entered by hand here.
var financeIncomeCategories = map[string]bool{
	"sale": true, "capital": true, "interest": true, "grant": true, "other": true,
}
var financeExpenseCategories = map[string]bool{
	"software": true, "hosting": true, "hardware": true, "marketing": true,
	"travel": true, "office": true, "salaries": true, "contractors": true,
	"taxes": true, "bank_fees": true, "other": true,
}
var financeMethods = map[string]bool{
	"cash": true, "bank_transfer": true, "cheque": true, "card": true, "other": true,
}

type financeInput struct {
	RequestID   string `json:"request_id"`
	Direction   string `json:"direction"`
	Category    string `json:"category"`
	Description string `json:"description"`
	Amount      int64  `json:"amount_minor"`
	Currency    string `json:"currency"`
	Method      string `json:"method"`
	Date        string `json:"entry_date"`
	RecordID    string `json:"record_id"`
	PotID       string `json:"pot_id"`
	Reference   string `json:"reference"`
	Notes       string `json:"notes"`
	Version     int    `json:"version"`
}

func (f *financeInput) validate(isNew bool) string {
	f.Description = strings.TrimSpace(f.Description)
	f.Reference = strings.TrimSpace(f.Reference)
	f.Notes = strings.TrimSpace(f.Notes)
	f.Currency = strings.ToUpper(strings.TrimSpace(f.Currency))
	if isNew && !uuid.MatchString(f.RequestID) {
		return "Invalid request ID."
	}
	if f.Direction != "in" && f.Direction != "out" {
		return "Choose money in or money out."
	}
	categories := financeExpenseCategories
	if f.Direction == "in" {
		categories = financeIncomeCategories
	}
	if !categories[f.Category] {
		return "Choose a category that matches the direction."
	}
	if f.Description == "" || len(f.Description) > 200 {
		return "Add a short description, up to 200 characters."
	}
	if f.Amount <= 0 || f.Amount > 999999999999 {
		return "Enter a positive amount within the supported range."
	}
	if len(f.Currency) != 3 {
		return "Choose a currency."
	}
	if !financeMethods[f.Method] {
		return "Choose a method."
	}
	date, err := time.Parse("2006-01-02", f.Date)
	if err != nil || date.After(time.Now().UTC()) {
		return "Enter a valid date, no later than today."
	}
	if f.RecordID != "" && !uuid.MatchString(f.RecordID) {
		return "Invalid linked record."
	}
	if f.PotID != "" && !uuid.MatchString(f.PotID) {
		return "Invalid budget pot."
	}
	if len(f.Reference) > 200 || len(f.Notes) > 2000 {
		return "Reference or notes are too long."
	}
	return ""
}

func (a *app) financeRoutes(mux *http.ServeMux) {
	mux.HandleFunc("GET /finance", a.auth(a.financeList))
	mux.HandleFunc("POST /finance", a.auth(a.financeCreate))
	mux.HandleFunc("POST /finance/{id}", a.auth(a.financeUpdate))
	mux.HandleFunc("POST /finance/{id}/delete", a.adminOnly(
		"Only administrators can remove a finance entry.", a.financeDelete))
}

// One ledger over both sources. Refunds are money out, payments are money in.
const financeLedger = `WITH ledger AS (
	SELECT p.id::text AS id, 'payment' AS source, p.payment_no AS entry_no,
		CASE WHEN p.kind='payment' THEN 'in' ELSE 'out' END AS direction,
		CASE WHEN p.kind='payment' THEN 'invoice_payment' ELSE 'invoice_refund' END AS category,
		i.invoice_no AS description, p.amount_minor, p.currency, p.method,
		p.received_date AS entry_date, p.reference, p.notes, r.name AS record_name,
		p.invoice_id::text AS invoice_id, i.invoice_no, NULL AS pot_id, NULL AS pot_name,
		p.created_by, p.created_at, 0 AS version, NULL AS record_id
	FROM payments p JOIN invoices i ON i.id=p.invoice_id JOIN crm_records r ON r.id=i.record_id
	UNION ALL
	SELECT f.id::text, 'manual', f.entry_no, f.direction, f.category, f.description,
		f.amount_minor, f.currency, f.method, f.entry_date, f.reference, f.notes,
		coalesce(r.name,''), NULL, NULL, f.pot_id::text, b.name,
		f.created_by, f.created_at, f.version, f.record_id::text
	FROM finance_entries f
	LEFT JOIN crm_records r ON r.id=f.record_id
	LEFT JOIN budget_pots b ON b.id=f.pot_id
	WHERE f.deleted_at IS NULL
)`

// $1 direction, $2 search, $3 from date, $4 to date, $5 currency, $6 pot.
const financeWhere = ` WHERE ($1='' OR direction=$1)
	AND (entry_no ILIKE $2 OR record_name ILIKE $2 OR reference ILIKE $2 OR description ILIKE $2)
	AND ($3='' OR entry_date>=$3::date) AND ($4='' OR entry_date<=$4::date)
	AND ($5='' OR currency=$5) AND ($6='' OR pot_id=$6)`

func financeFilters(r *http.Request) ([]any, string) {
	q := r.URL.Query()
	direction := q.Get("direction")
	search := strings.TrimSpace(q.Get("q"))
	from, to := q.Get("from"), q.Get("to")
	currency := strings.ToUpper(strings.TrimSpace(q.Get("currency")))
	pot := q.Get("pot")
	if pot != "" && !uuid.MatchString(pot) {
		return nil, "Invalid pot filter"
	}
	if direction != "" && direction != "in" && direction != "out" {
		return nil, "Invalid direction filter"
	}
	if len(search) > 200 || len(currency) > 3 {
		return nil, "Invalid finance filters"
	}
	for _, date := range []string{from, to} {
		if date == "" {
			continue
		}
		if _, err := time.Parse("2006-01-02", date); err != nil {
			return nil, "Invalid date filter"
		}
	}
	return []any{direction, "%" + search + "%", from, to, currency, pot}, ""
}

func (a *app) financeList(w http.ResponseWriter, r *http.Request) {
	args, msg := financeFilters(r)
	if msg != "" {
		fail(w, 400, msg)
		return
	}
	page, _ := strconv.Atoi(r.URL.Query().Get("page"))
	if page < 1 {
		page = 1
	}
	if page > 100000 {
		fail(w, 400, "Invalid page")
		return
	}
	var total int
	if err := a.db.QueryRow(r.Context(), financeLedger+` SELECT count(*) FROM ledger`+financeWhere, args...).Scan(&total); err != nil {
		crmError(w, err)
		return
	}
	rows, err := a.db.Query(r.Context(), financeLedger+` SELECT to_jsonb(ledger) FROM ledger`+financeWhere+
		` ORDER BY entry_date DESC, created_at DESC, id LIMIT 25 OFFSET $7`, append(args, (page-1)*25)...)
	if err != nil {
		crmError(w, err)
		return
	}
	defer rows.Close()
	entries := []json.RawMessage{}
	for rows.Next() {
		var raw json.RawMessage
		if err = rows.Scan(&raw); err != nil {
			crmError(w, err)
			return
		}
		entries = append(entries, raw)
	}
	if err = rows.Err(); err != nil {
		crmError(w, err)
		return
	}
	// The summary ignores the search box so the totals describe the whole period.
	summaryArgs := []any{"", "%%", args[2], args[3], args[4], args[5]}
	var summary json.RawMessage
	if err = a.db.QueryRow(r.Context(), financeLedger+` SELECT coalesce(jsonb_agg(s ORDER BY s.currency),'[]'::jsonb) FROM (
		SELECT currency,
			coalesce(sum(amount_minor) FILTER (WHERE direction='in'),0) AS in_minor,
			coalesce(sum(amount_minor) FILTER (WHERE direction='out'),0) AS out_minor,
			coalesce(sum(amount_minor) FILTER (WHERE direction='in'),0)
				- coalesce(sum(amount_minor) FILTER (WHERE direction='out'),0) AS net_minor
		FROM ledger`+financeWhere+` GROUP BY currency) s`, summaryArgs...).Scan(&summary); err != nil {
		crmError(w, err)
		return
	}
	respond(w, 200, map[string]any{"entries": entries, "total": total, "page": page, "summary": summary})
}

func (a *app) financeCreate(w http.ResponseWriter, r *http.Request) {
	var in financeInput
	if decode(w, r, &in) != nil {
		fail(w, 400, "Invalid finance entry")
		return
	}
	if msg := in.validate(true); msg != "" {
		fail(w, 400, msg)
		return
	}
	var record any
	if in.RecordID != "" {
		record = in.RecordID
	}
	pot, msg := a.checkPot(r, in.PotID, in.Currency)
	if msg != "" {
		fail(w, 400, msg)
		return
	}
	var id, number string
	err := a.db.QueryRow(r.Context(), `INSERT INTO finance_entries
		(request_id,direction,category,description,amount_minor,currency,method,entry_date,record_id,pot_id,reference,notes,created_by)
		VALUES($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13)
		ON CONFLICT (request_id) DO NOTHING RETURNING id::text,entry_no`,
		in.RequestID, in.Direction, in.Category, in.Description, in.Amount, in.Currency,
		in.Method, in.Date, record, pot, in.Reference, in.Notes, actor(r)).Scan(&id, &number)
	if errors.Is(err, pgx.ErrNoRows) {
		// A retried submission: return the entry the first attempt created.
		if err = a.db.QueryRow(r.Context(), `SELECT id::text,entry_no FROM finance_entries WHERE request_id=$1`, in.RequestID).Scan(&id, &number); err != nil {
			crmError(w, err)
			return
		}
		respond(w, 200, map[string]string{"id": id, "entry_no": number})
		return
	}
	if err != nil {
		crmError(w, err)
		return
	}
	respond(w, 201, map[string]string{"id": id, "entry_no": number})
}

func (a *app) financeDelete(w http.ResponseWriter, r *http.Request) {
	id := r.PathValue("id")
	if !uuid.MatchString(id) {
		fail(w, 400, "Invalid entry ID")
		return
	}
	tag, err := a.db.Exec(r.Context(),
		`UPDATE finance_entries SET deleted_at=now(),deleted_by=$2 WHERE id=$1 AND deleted_at IS NULL`, id, actor(r))
	if err != nil {
		crmError(w, err)
		return
	}
	if tag.RowsAffected() == 0 {
		fail(w, 404, "Entry not found")
		return
	}
	respond(w, 200, map[string]string{"id": id})
}

// A pot must be open and hold the same currency as the entry tagged to it.
func (a *app) checkPot(r *http.Request, potID, currency string) (any, string) {
	if potID == "" {
		return nil, ""
	}
	var status, potCurrency string
	if err := a.db.QueryRow(r.Context(), "SELECT status,currency FROM budget_pots WHERE id=$1", potID).Scan(&status, &potCurrency); err != nil {
		return nil, "That budget pot no longer exists."
	}
	if status != "open" {
		return nil, "That pot is closed. Reopen it or choose another."
	}
	if potCurrency != currency {
		return nil, "The entry currency must match the pot's currency."
	}
	return potID, ""
}

// Only manual entries are editable; invoice payments are changed where they are logged.
func (a *app) financeUpdate(w http.ResponseWriter, r *http.Request) {
	id := r.PathValue("id")
	if !uuid.MatchString(id) {
		fail(w, 400, "Invalid entry ID")
		return
	}
	var in financeInput
	if decode(w, r, &in) != nil {
		fail(w, 400, "Invalid finance entry")
		return
	}
	if msg := in.validate(false); msg != "" {
		fail(w, 400, msg)
		return
	}
	pot, msg := a.checkPot(r, in.PotID, in.Currency)
	if msg != "" {
		fail(w, 400, msg)
		return
	}
	tx, err := a.db.Begin(r.Context())
	if err != nil {
		crmError(w, err)
		return
	}
	defer tx.Rollback(r.Context())
	var version int
	if err = tx.QueryRow(r.Context(),
		"SELECT version FROM finance_entries WHERE id=$1 AND deleted_at IS NULL FOR UPDATE", id).Scan(&version); err != nil {
		crmError(w, err)
		return
	}
	if version != in.Version {
		fail(w, 409, "This entry changed. Reload it before saving.")
		return
	}
	var record any
	if in.RecordID != "" {
		record = in.RecordID
	}
	if _, err = tx.Exec(r.Context(), `UPDATE finance_entries SET direction=$2,category=$3,description=$4,
		amount_minor=$5,currency=$6,method=$7,entry_date=$8::date,record_id=$9,pot_id=$10,
		reference=$11,notes=$12,version=version+1,updated_at=now(),updated_by=$13 WHERE id=$1`,
		id, in.Direction, in.Category, in.Description, in.Amount, in.Currency,
		in.Method, in.Date, record, pot, in.Reference, in.Notes, actor(r)); err != nil {
		crmError(w, err)
		return
	}
	if err = tx.Commit(r.Context()); err != nil {
		crmError(w, err)
		return
	}
	respond(w, 200, map[string]string{"id": id})
}
