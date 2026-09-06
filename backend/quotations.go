package main

import (
	"encoding/json"
	"errors"
	"fmt"
	"net/http"
	"strconv"
	"strings"
	"time"

	"github.com/jackc/pgx/v5"
)

type quotationItemInput struct {
	Description    string  `json:"description"`
	Quantity       float64 `json:"quantity"`
	UnitPriceMinor int64   `json:"unit_price_minor"`
}
type quotationInput struct {
	RecordID        string               `json:"record_id"`
	Status          string               `json:"status"`
	Currency        string               `json:"currency"`
	IssueDate       string               `json:"issue_date"`
	ValidUntil      string               `json:"valid_until"`
	DiscountPercent float64              `json:"discount_percent"`
	Notes           string               `json:"notes"`
	Version         int                  `json:"version"`
	Items           []quotationItemInput `json:"items"`
}

var quotationStatuses = map[string]bool{"draft": true, "sent": true, "accepted": true, "declined": true}

func (in *quotationInput) validate() error {
	in.Notes = strings.TrimSpace(in.Notes)
	if !uuid.MatchString(in.RecordID) {
		return errors.New("Choose a contact for this quotation")
	}
	if !quotationStatuses[in.Status] {
		return errors.New("Invalid quotation status")
	}
	if !currencies[in.Currency] {
		return errors.New("Invalid currency")
	}
	if _, err := time.Parse("2006-01-02", in.IssueDate); err != nil {
		return errors.New("Enter a valid issue date")
	}
	if in.ValidUntil != "" {
		if _, err := time.Parse("2006-01-02", in.ValidUntil); err != nil {
			return errors.New("Enter a valid 'valid until' date")
		}
	}
	if in.DiscountPercent < 0 || in.DiscountPercent > 100 {
		return errors.New("Discount must be between 0 and 100")
	}
	if len(in.Notes) > 5000 {
		return errors.New("Notes are too long")
	}
	if len(in.Items) == 0 || len(in.Items) > 100 {
		return errors.New("Add at least one line item")
	}
	for i := range in.Items {
		in.Items[i].Description = strings.TrimSpace(in.Items[i].Description)
		if in.Items[i].Description == "" || len(in.Items[i].Description) > 300 {
			return errors.New("Each line item needs a description of up to 300 characters")
		}
		if in.Items[i].Quantity <= 0 || in.Items[i].Quantity > 100000 {
			return errors.New("Enter a valid quantity for each line item")
		}
		if in.Items[i].UnitPriceMinor < 0 || in.Items[i].UnitPriceMinor > 999999999999 {
			return errors.New("Enter a valid unit price for each line item")
		}
	}
	return nil
}
func (a *app) quotationsRoutes(mux *http.ServeMux) {
	mux.HandleFunc("GET /quotations", a.auth(a.quotationList))
	mux.HandleFunc("POST /quotations", a.auth(a.quotationCreate))
	mux.HandleFunc("GET /quotations/{id}", a.auth(a.quotationDetail))
	mux.HandleFunc("POST /quotations/{id}", a.auth(a.quotationUpdate))
	mux.HandleFunc("POST /quotations/{id}/convert", a.auth(a.quotationConvert))
}
func (a *app) quotationList(w http.ResponseWriter, r *http.Request) {
	q := r.URL.Query()
	status := q.Get("status")
	search := strings.TrimSpace(q.Get("q"))
	if (status != "" && !quotationStatuses[status]) || len(search) > 200 {
		fail(w, 400, "Invalid filters")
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
	args := []any{status, "%" + search + "%"}
	where := ` WHERE ($1='' OR q.status=$1) AND (r.name ILIKE $2 OR r.company ILIKE $2 OR q.quotation_no ILIKE $2)`
	var total int
	if err := a.db.QueryRow(r.Context(), "SELECT count(*) FROM quotations q JOIN crm_records r ON r.id=q.record_id"+where, args...).Scan(&total); err != nil {
		crmError(w, err)
		return
	}
	rows, err := a.db.Query(r.Context(), `SELECT jsonb_build_object(
		'id', q.id::text, 'quotation_no', q.quotation_no, 'record_id', q.record_id::text,
		'record_name', r.name, 'record_company', r.company,
		'status', q.status, 'currency', q.currency, 'issue_date', q.issue_date, 'valid_until', q.valid_until,
		'discount_percent', q.discount_percent, 'notes', q.notes, 'version', q.version,
		'created_at', q.created_at, 'updated_at', q.updated_at,
		'subtotal_minor', coalesce(i.subtotal_minor,0),
		'total_minor', round(coalesce(i.subtotal_minor,0) * (1 - q.discount_percent/100))
	) FROM quotations q JOIN crm_records r ON r.id=q.record_id
	LEFT JOIN LATERAL (SELECT sum(quantity*unit_price_minor)::numeric AS subtotal_minor FROM quotation_items WHERE quotation_id=q.id) i ON true
	`+where+` ORDER BY q.updated_at DESC, q.id LIMIT 25 OFFSET $3`, append(args, (page-1)*25)...)
	if err != nil {
		crmError(w, err)
		return
	}
	records := []json.RawMessage{}
	for rows.Next() {
		var raw json.RawMessage
		if err = rows.Scan(&raw); err != nil {
			rows.Close()
			crmError(w, err)
			return
		}
		records = append(records, raw)
	}
	err = rows.Err()
	rows.Close()
	if err != nil {
		crmError(w, err)
		return
	}
	var summary json.RawMessage
	err = a.db.QueryRow(r.Context(), `SELECT jsonb_build_object(
		'total', count(*),
		'draft', count(*) FILTER (WHERE status='draft'),
		'sent', count(*) FILTER (WHERE status='sent'),
		'accepted', count(*) FILTER (WHERE status='accepted'),
		'declined', count(*) FILTER (WHERE status='declined')
	) FROM quotations`).Scan(&summary)
	if err != nil {
		crmError(w, err)
		return
	}
	respond(w, 200, map[string]any{"records": records, "total": total, "page": page, "page_size": 25, "summary": summary})
}
func (a *app) quotationCreate(w http.ResponseWriter, r *http.Request) {
	var in quotationInput
	if decode(w, r, &in) != nil {
		fail(w, 400, "Invalid quotation")
		return
	}
	if err := in.validate(); err != nil {
		fail(w, 400, err.Error())
		return
	}
	tx, err := a.db.Begin(r.Context())
	if err != nil {
		crmError(w, err)
		return
	}
	defer tx.Rollback(r.Context())
	var recordExists string
	if err = tx.QueryRow(r.Context(), "SELECT id::text FROM crm_records WHERE id=$1", in.RecordID).Scan(&recordExists); err != nil {
		crmError(w, err)
		return
	}
	var id string
	err = tx.QueryRow(r.Context(), `INSERT INTO quotations(record_id,status,currency,issue_date,valid_until,discount_percent,notes)
		VALUES($1,$2,$3,$4,NULLIF($5,'')::date,$6,$7) RETURNING id::text`,
		in.RecordID, in.Status, in.Currency, in.IssueDate, in.ValidUntil, in.DiscountPercent, in.Notes).Scan(&id)
	if err != nil {
		crmError(w, err)
		return
	}
	for i, item := range in.Items {
		_, err = tx.Exec(r.Context(), `INSERT INTO quotation_items(quotation_id,description,quantity,unit_price_minor,sort_order) VALUES($1,$2,$3,$4,$5)`,
			id, item.Description, item.Quantity, item.UnitPriceMinor, i)
		if err != nil {
			crmError(w, err)
			return
		}
	}
	_, err = tx.Exec(r.Context(), "INSERT INTO crm_activities(record_id,kind,body,actor) VALUES($1,'created',$2,$3)", in.RecordID, "Created quotation", actor(r))
	if err != nil {
		crmError(w, err)
		return
	}
	if err = tx.Commit(r.Context()); err != nil {
		crmError(w, err)
		return
	}
	respond(w, 201, map[string]string{"id": id})
}
func (a *app) quotationDetail(w http.ResponseWriter, r *http.Request) {
	id := r.PathValue("id")
	if !uuid.MatchString(id) {
		fail(w, 400, "Invalid quotation ID")
		return
	}
	var record json.RawMessage
	err := a.db.QueryRow(r.Context(), `SELECT jsonb_build_object(
		'id', q.id::text, 'quotation_no', q.quotation_no, 'record_id', q.record_id::text,
		'record_name', r.name, 'record_company', r.company, 'record_phone', r.phone, 'record_email', r.email,
		'status', q.status, 'currency', q.currency, 'issue_date', q.issue_date, 'valid_until', q.valid_until,
		'discount_percent', q.discount_percent, 'notes', q.notes, 'version', q.version,
		'created_at', q.created_at, 'updated_at', q.updated_at,
		'converted_invoice_id', (SELECT id::text FROM invoices WHERE quotation_id=q.id)
	) FROM quotations q JOIN crm_records r ON r.id=q.record_id WHERE q.id=$1`, id).Scan(&record)
	if err != nil {
		crmError(w, err)
		return
	}
	rows, err := a.db.Query(r.Context(), `SELECT row_to_json(i) FROM (SELECT id::text,description,quantity,unit_price_minor,sort_order FROM quotation_items WHERE quotation_id=$1 ORDER BY sort_order) i`, id)
	if err != nil {
		crmError(w, err)
		return
	}
	defer rows.Close()
	items := []json.RawMessage{}
	for rows.Next() {
		var raw json.RawMessage
		if err = rows.Scan(&raw); err != nil {
			crmError(w, err)
			return
		}
		items = append(items, raw)
	}
	if rows.Err() != nil {
		crmError(w, rows.Err())
		return
	}
	respond(w, 200, map[string]any{"quotation": record, "items": items})
}
func (a *app) quotationUpdate(w http.ResponseWriter, r *http.Request) {
	id := r.PathValue("id")
	if !uuid.MatchString(id) {
		fail(w, 400, "Invalid quotation ID")
		return
	}
	var in quotationInput
	if decode(w, r, &in) != nil {
		fail(w, 400, "Invalid quotation")
		return
	}
	if err := in.validate(); err != nil {
		fail(w, 400, err.Error())
		return
	}
	tx, err := a.db.Begin(r.Context())
	if err != nil {
		crmError(w, err)
		return
	}
	defer tx.Rollback(r.Context())
	var status, quotationNo string
	var version int
	err = tx.QueryRow(r.Context(), "SELECT status,quotation_no,version FROM quotations WHERE id=$1 FOR UPDATE", id).Scan(&status, &quotationNo, &version)
	if err != nil {
		crmError(w, err)
		return
	}
	if version != in.Version {
		fail(w, 409, "This quotation changed. Reload it before saving.")
		return
	}
	var recordExists string
	if err = tx.QueryRow(r.Context(), "SELECT id::text FROM crm_records WHERE id=$1", in.RecordID).Scan(&recordExists); err != nil {
		crmError(w, err)
		return
	}
	_, err = tx.Exec(r.Context(), `UPDATE quotations SET record_id=$2,status=$3,currency=$4,issue_date=$5,valid_until=NULLIF($6,'')::date,discount_percent=$7,notes=$8,version=version+1,updated_at=now() WHERE id=$1`,
		id, in.RecordID, in.Status, in.Currency, in.IssueDate, in.ValidUntil, in.DiscountPercent, in.Notes)
	if err != nil {
		crmError(w, err)
		return
	}
	if _, err = tx.Exec(r.Context(), "DELETE FROM quotation_items WHERE quotation_id=$1", id); err != nil {
		crmError(w, err)
		return
	}
	for i, item := range in.Items {
		if _, err = tx.Exec(r.Context(), `INSERT INTO quotation_items(quotation_id,description,quantity,unit_price_minor,sort_order) VALUES($1,$2,$3,$4,$5)`, id, item.Description, item.Quantity, item.UnitPriceMinor, i); err != nil {
			crmError(w, err)
			return
		}
	}
	activityKind, body := "updated", "Updated quotation details"
	if status != in.Status {
		activityKind = "stage"
		body = fmt.Sprintf("Status changed from %s to %s", status, in.Status)
		if in.Status == "sent" {
			activityKind = "proposal"
			body = fmt.Sprintf("Quotation %s sent", quotationNo)
		}
	}
	_, err = tx.Exec(r.Context(), "INSERT INTO crm_activities(record_id,kind,body,link,actor) VALUES($1,$2,$3,$4,$5)", in.RecordID, activityKind, body, "/dashboard/quotations/"+id, actor(r))
	if err != nil {
		crmError(w, err)
		return
	}
	if err = tx.Commit(r.Context()); err != nil {
		crmError(w, err)
		return
	}
	respond(w, 200, map[string]string{"id": id})
}
func (a *app) quotationConvert(w http.ResponseWriter, r *http.Request) {
	id := r.PathValue("id")
	if !uuid.MatchString(id) {
		fail(w, 400, "Invalid quotation ID")
		return
	}
	tx, err := a.db.Begin(r.Context())
	if err != nil {
		crmError(w, err)
		return
	}
	defer tx.Rollback(r.Context())
	var status, recordID, currency, notes string
	var discountPercent float64
	err = tx.QueryRow(r.Context(), "SELECT status,record_id::text,currency,discount_percent,notes FROM quotations WHERE id=$1 FOR UPDATE", id).Scan(&status, &recordID, &currency, &discountPercent, &notes)
	if err != nil {
		crmError(w, err)
		return
	}
	var invoiceID string
	err = tx.QueryRow(r.Context(), "SELECT id::text FROM invoices WHERE quotation_id=$1", id).Scan(&invoiceID)
	if err == nil {
		respond(w, 200, map[string]string{"id": invoiceID})
		return
	}
	if !errors.Is(err, pgx.ErrNoRows) {
		crmError(w, err)
		return
	}
	if status != "accepted" {
		fail(w, 409, "Only accepted quotations can be converted to an invoice")
		return
	}
	err = tx.QueryRow(r.Context(), `INSERT INTO invoices(record_id,quotation_id,currency,discount_percent,notes) VALUES($1,$2,$3,$4,$5) RETURNING id::text`,
		recordID, id, currency, discountPercent, notes).Scan(&invoiceID)
	if err != nil {
		crmError(w, err)
		return
	}
	rows, err := tx.Query(r.Context(), "SELECT description,quantity,unit_price_minor,sort_order FROM quotation_items WHERE quotation_id=$1 ORDER BY sort_order", id)
	if err != nil {
		crmError(w, err)
		return
	}
	type itemRow struct {
		description    string
		quantity       float64
		unitPriceMinor int64
		sortOrder      int
	}
	var items []itemRow
	for rows.Next() {
		var it itemRow
		if err = rows.Scan(&it.description, &it.quantity, &it.unitPriceMinor, &it.sortOrder); err != nil {
			rows.Close()
			crmError(w, err)
			return
		}
		items = append(items, it)
	}
	err = rows.Err()
	rows.Close()
	if err != nil {
		crmError(w, err)
		return
	}
	for _, it := range items {
		if _, err = tx.Exec(r.Context(), "INSERT INTO invoice_items(invoice_id,description,quantity,unit_price_minor,sort_order) VALUES($1,$2,$3,$4,$5)", invoiceID, it.description, it.quantity, it.unitPriceMinor, it.sortOrder); err != nil {
			crmError(w, err)
			return
		}
	}
	_, err = tx.Exec(r.Context(), "INSERT INTO crm_activities(record_id,kind,body,link,actor) VALUES($1,'converted',$2,$3,$4)", recordID, "Quotation converted to invoice", "/dashboard/invoices/"+invoiceID, actor(r))
	if err != nil {
		crmError(w, err)
		return
	}
	if err = tx.Commit(r.Context()); err != nil {
		crmError(w, err)
		return
	}
	respond(w, 201, map[string]string{"id": invoiceID})
}
