package main

import (
	"encoding/json"
	"net/http"
	"strconv"
	"strings"
)

// A pot earmarks a fixed amount for a purpose. It is not a monthly budget: it
// rolls over until it is spent or closed.
type budgetInput struct {
	Name        string `json:"name"`
	Description string `json:"description"`
	Allocated   int64  `json:"allocated_minor"`
	Currency    string `json:"currency"`
	Status      string `json:"status"`
	Version     int    `json:"version"`
}

func (b *budgetInput) validate() string {
	b.Name = strings.TrimSpace(b.Name)
	b.Description = strings.TrimSpace(b.Description)
	b.Currency = strings.ToUpper(strings.TrimSpace(b.Currency))
	if b.Name == "" || len(b.Name) > 80 {
		return "Name the pot, up to 80 characters."
	}
	if len(b.Description) > 500 {
		return "The description is too long."
	}
	if b.Allocated <= 0 || b.Allocated > 999999999999 {
		return "Allocate a positive amount within the supported range."
	}
	if len(b.Currency) != 3 {
		return "Choose a currency."
	}
	if b.Status != "open" && b.Status != "closed" {
		return "A pot is either open or closed."
	}
	return ""
}

func (a *app) budgetRoutes(mux *http.ServeMux) {
	mux.HandleFunc("GET /budgets", a.auth(a.budgetList))
	mux.HandleFunc("POST /budgets", a.auth(a.budgetCreate))
	mux.HandleFunc("GET /budgets/{id}", a.auth(a.budgetDetail))
	mux.HandleFunc("POST /budgets/{id}", a.auth(a.budgetUpdate))
}

const budgetSelect = `SELECT jsonb_build_object(
	'id', p.id::text, 'pot_no', p.pot_no, 'name', p.name, 'description', p.description,
	'allocated_minor', p.allocated_minor, 'currency', p.currency, 'status', p.status,
	'version', p.version, 'spent_minor', t.spent_minor, 'entry_count', t.entry_count,
	'remaining_minor', p.allocated_minor - t.spent_minor,
	'created_by', p.created_by, 'created_at', p.created_at, 'closed_at', p.closed_at
) FROM budget_pots p JOIN budget_pot_totals t ON t.id=p.id`

func (a *app) budgetList(w http.ResponseWriter, r *http.Request) {
	q := r.URL.Query()
	status := q.Get("status")
	search := strings.TrimSpace(q.Get("q"))
	currency := strings.ToUpper(strings.TrimSpace(q.Get("currency")))
	if (status != "" && status != "open" && status != "closed") || len(search) > 200 || len(currency) > 3 {
		fail(w, 400, "Invalid pot filters")
		return
	}
	page, _ := strconv.Atoi(q.Get("page"))
	if page < 1 {
		page = 1
	}
	if page > 100000 {
		fail(w, 400, "Invalid page")
		return
	}
	args := []any{status, "%" + search + "%", currency}
	where := ` WHERE ($1='' OR p.status=$1) AND (p.name ILIKE $2 OR p.pot_no ILIKE $2 OR p.description ILIKE $2) AND ($3='' OR p.currency=$3)`
	var total int
	if err := a.db.QueryRow(r.Context(), `SELECT count(*) FROM budget_pots p`+where, args...).Scan(&total); err != nil {
		crmError(w, err)
		return
	}
	rows, err := a.db.Query(r.Context(), budgetSelect+where+
		` ORDER BY p.status, p.created_at DESC, p.id LIMIT 25 OFFSET $4`, append(args, (page-1)*25)...)
	if err != nil {
		crmError(w, err)
		return
	}
	defer rows.Close()
	pots := []json.RawMessage{}
	for rows.Next() {
		var raw json.RawMessage
		if err = rows.Scan(&raw); err != nil {
			crmError(w, err)
			return
		}
		pots = append(pots, raw)
	}
	if err = rows.Err(); err != nil {
		crmError(w, err)
		return
	}
	var summary json.RawMessage
	if err = a.db.QueryRow(r.Context(), `SELECT coalesce(jsonb_agg(s ORDER BY s.currency),'[]'::jsonb) FROM (
		SELECT p.currency, sum(p.allocated_minor) AS allocated_minor, sum(t.spent_minor) AS spent_minor,
			sum(p.allocated_minor)-sum(t.spent_minor) AS remaining_minor
		FROM budget_pots p JOIN budget_pot_totals t ON t.id=p.id
		WHERE p.status='open' GROUP BY p.currency) s`).Scan(&summary); err != nil {
		crmError(w, err)
		return
	}
	respond(w, 200, map[string]any{"pots": pots, "total": total, "page": page, "summary": summary})
}

func (a *app) budgetDetail(w http.ResponseWriter, r *http.Request) {
	id := r.PathValue("id")
	if !uuid.MatchString(id) {
		fail(w, 400, "Invalid pot ID")
		return
	}
	var pot json.RawMessage
	if err := a.db.QueryRow(r.Context(), budgetSelect+` WHERE p.id=$1`, id).Scan(&pot); err != nil {
		crmError(w, err)
		return
	}
	rows, err := a.db.Query(r.Context(), `SELECT jsonb_build_object(
		'id', f.id::text, 'entry_no', f.entry_no, 'direction', f.direction, 'category', f.category,
		'description', f.description, 'amount_minor', f.amount_minor, 'currency', f.currency,
		'method', f.method, 'entry_date', f.entry_date, 'reference', f.reference,
		'created_by', f.created_by
	) FROM finance_entries f WHERE f.pot_id=$1 AND f.deleted_at IS NULL
	ORDER BY f.entry_date DESC, f.created_at DESC, f.id`, id)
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
	respond(w, 200, map[string]any{"pot": pot, "entries": entries})
}

func (a *app) budgetCreate(w http.ResponseWriter, r *http.Request) {
	var in budgetInput
	if decode(w, r, &in) != nil {
		fail(w, 400, "Invalid pot")
		return
	}
	if in.Status == "" {
		in.Status = "open"
	}
	if msg := in.validate(); msg != "" {
		fail(w, 400, msg)
		return
	}
	var id string
	if err := a.db.QueryRow(r.Context(), `INSERT INTO budget_pots(name,description,allocated_minor,currency,status,created_by)
		VALUES($1,$2,$3,$4,$5,$6) RETURNING id::text`,
		in.Name, in.Description, in.Allocated, in.Currency, in.Status, actor(r)).Scan(&id); err != nil {
		crmError(w, err)
		return
	}
	respond(w, 201, map[string]string{"id": id})
}

func (a *app) budgetUpdate(w http.ResponseWriter, r *http.Request) {
	id := r.PathValue("id")
	if !uuid.MatchString(id) {
		fail(w, 400, "Invalid pot ID")
		return
	}
	var in budgetInput
	if decode(w, r, &in) != nil {
		fail(w, 400, "Invalid pot")
		return
	}
	if msg := in.validate(); msg != "" {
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
	var currency string
	if err = tx.QueryRow(r.Context(), "SELECT version,currency FROM budget_pots WHERE id=$1 FOR UPDATE", id).Scan(&version, &currency); err != nil {
		crmError(w, err)
		return
	}
	if version != in.Version {
		fail(w, 409, "This pot changed. Reload it before saving.")
		return
	}
	// Entries are already tagged in the pot's currency, so it cannot change.
	if in.Currency != currency {
		var tagged int
		if err = tx.QueryRow(r.Context(), "SELECT count(*) FROM finance_entries WHERE pot_id=$1 AND deleted_at IS NULL", id).Scan(&tagged); err != nil {
			crmError(w, err)
			return
		}
		if tagged > 0 {
			fail(w, 400, "This pot already has entries, so its currency cannot change.")
			return
		}
	}
	if _, err = tx.Exec(r.Context(), `UPDATE budget_pots SET name=$2,description=$3,allocated_minor=$4,
		currency=$5,status=$6,version=version+1,updated_at=now(),
		closed_at=CASE WHEN $6='closed' THEN coalesce(closed_at,now()) ELSE NULL END,
		closed_by=CASE WHEN $6='closed' THEN coalesce(closed_by,$7) ELSE NULL END
		WHERE id=$1`, id, in.Name, in.Description, in.Allocated, in.Currency, in.Status, actor(r)); err != nil {
		crmError(w, err)
		return
	}
	if err = tx.Commit(r.Context()); err != nil {
		crmError(w, err)
		return
	}
	respond(w, 200, map[string]string{"id": id})
}
