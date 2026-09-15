package main

import (
	"encoding/json"
	"errors"
	"fmt"
	"net/http"
	"strconv"
	"strings"
	"time"
)

type invoiceItemInput struct {
	Description    string  `json:"description"`
	Quantity       float64 `json:"quantity"`
	UnitPriceMinor int64   `json:"unit_price_minor"`
}
type invoiceInput struct {
	RecordID        string             `json:"record_id"`
	Status          string             `json:"status"`
	Currency        string             `json:"currency"`
	IssueDate       string             `json:"issue_date"`
	DueDate         string             `json:"due_date"`
	DiscountPercent float64            `json:"discount_percent"`
	Notes           string             `json:"notes"`
	Version         int                `json:"version"`
	Items           []invoiceItemInput `json:"items"`
}

var invoiceStatuses = map[string]bool{"draft": true, "sent": true, "partially_paid": true, "paid": true, "void": true}

func (in *invoiceInput) validate() error {
	in.Notes = strings.TrimSpace(in.Notes)
	if !uuid.MatchString(in.RecordID) {
		return errors.New("Choose a contact for this invoice")
	}
	if !invoiceStatuses[in.Status] {
		return errors.New("Invalid invoice status")
	}
	if !currencies[in.Currency] {
		return errors.New("Invalid currency")
	}
	if _, err := time.Parse("2006-01-02", in.IssueDate); err != nil {
		return errors.New("Enter a valid issue date")
	}
	if in.DueDate != "" {
		if _, err := time.Parse("2006-01-02", in.DueDate); err != nil {
			return errors.New("Enter a valid due date")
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
func (a *app) invoicesRoutes(mux *http.ServeMux) {
	mux.HandleFunc("GET /invoices", a.auth(a.invoiceList))
	mux.HandleFunc("POST /invoices", a.auth(a.invoiceCreate))
	mux.HandleFunc("GET /invoices/{id}", a.auth(a.invoiceDetail))
	mux.HandleFunc("POST /invoices/{id}", a.auth(a.invoiceUpdate))
}
func (a *app) invoiceList(w http.ResponseWriter, r *http.Request) {
	q := r.URL.Query()
	status := q.Get("status")
	search := strings.TrimSpace(q.Get("q"))
	due := q.Get("due") == "true"
	// The payments module lists invoices that can still take a payment.
	awaiting := q.Get("awaiting") == "true"
	if (status != "" && !invoiceStatuses[status]) || len(search) > 200 {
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
	args := []any{status, "%" + search + "%", due, awaiting}
	where := ` WHERE ($1='' OR i.status=$1) AND (r.name ILIKE $2 OR r.company ILIKE $2 OR i.invoice_no ILIKE $2) AND (NOT $3 OR (i.due_date<=CURRENT_DATE AND i.status NOT IN ('paid','void'))) AND (NOT $4 OR (i.status IN ('sent','partially_paid') AND b.balance_minor>0))`
	var total int
	if err := a.db.QueryRow(r.Context(), "SELECT count(*) FROM invoices i JOIN crm_records r ON r.id=i.record_id JOIN invoice_balances b ON b.id=i.id"+where, args...).Scan(&total); err != nil {
		crmError(w, err)
		return
	}
	rows, err := a.db.Query(r.Context(), `SELECT jsonb_build_object(
		'id', i.id::text, 'invoice_no', i.invoice_no, 'record_id', i.record_id::text,
		'record_name', r.name, 'record_company', r.company,
		'quotation_id', i.quotation_id::text,
		'status', i.status, 'currency', i.currency, 'issue_date', i.issue_date, 'due_date', i.due_date,
		'discount_percent', i.discount_percent, 'notes', i.notes, 'version', i.version,
		'paid_minor', b.paid_minor, 'balance_minor', b.balance_minor, 'payment_count', b.payment_count, 'legacy_paid', b.legacy_paid,
		'created_at', i.created_at, 'updated_at', i.updated_at,
		'subtotal_minor', coalesce(x.subtotal_minor,0),
		'total_minor', round(coalesce(x.subtotal_minor,0) * (1 - i.discount_percent/100))
	) FROM invoices i JOIN crm_records r ON r.id=i.record_id JOIN invoice_balances b ON b.id=i.id
	LEFT JOIN LATERAL (SELECT sum(quantity*unit_price_minor)::numeric AS subtotal_minor FROM invoice_items WHERE invoice_id=i.id) x ON true
	`+where+` ORDER BY i.due_date NULLS LAST, i.updated_at DESC, i.id LIMIT 25 OFFSET $5`, append(args, (page-1)*25)...)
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
		'paid', count(*) FILTER (WHERE status='paid'),
		'void', count(*) FILTER (WHERE status='void'),
		'due', count(*) FILTER (WHERE due_date<=CURRENT_DATE AND status NOT IN ('paid','void'))
	) FROM invoices`).Scan(&summary)
	if err != nil {
		crmError(w, err)
		return
	}
	respond(w, 200, map[string]any{"records": records, "total": total, "page": page, "page_size": 25, "summary": summary})
}
func (a *app) invoiceCreate(w http.ResponseWriter, r *http.Request) {
	var in invoiceInput
	if decode(w, r, &in) != nil {
		fail(w, 400, "Invalid invoice")
		return
	}
	if err := in.validate(); err != nil {
		fail(w, 400, err.Error())
		return
	}
	if in.Status == "paid" || in.Status == "partially_paid" {
		fail(w, 400, "Log payments to settle an invoice.")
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
	err = tx.QueryRow(r.Context(), `INSERT INTO invoices(record_id,status,currency,issue_date,due_date,discount_percent,notes)
		VALUES($1,$2,$3,$4,NULLIF($5,'')::date,$6,$7) RETURNING id::text`,
		in.RecordID, in.Status, in.Currency, in.IssueDate, in.DueDate, in.DiscountPercent, in.Notes).Scan(&id)
	if err != nil {
		crmError(w, err)
		return
	}
	for i, item := range in.Items {
		_, err = tx.Exec(r.Context(), `INSERT INTO invoice_items(invoice_id,description,quantity,unit_price_minor,sort_order) VALUES($1,$2,$3,$4,$5)`,
			id, item.Description, item.Quantity, item.UnitPriceMinor, i)
		if err != nil {
			crmError(w, err)
			return
		}
	}
	_, err = tx.Exec(r.Context(), "INSERT INTO crm_activities(record_id,kind,body,actor) VALUES($1,'created',$2,$3)", in.RecordID, "Created invoice", actor(r))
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
func (a *app) invoiceDetail(w http.ResponseWriter, r *http.Request) {
	id := r.PathValue("id")
	if !uuid.MatchString(id) {
		fail(w, 400, "Invalid invoice ID")
		return
	}
	var record json.RawMessage
	err := a.db.QueryRow(r.Context(), `SELECT jsonb_build_object(
		'id', i.id::text, 'invoice_no', i.invoice_no, 'record_id', i.record_id::text,
		'record_name', r.name, 'record_company', r.company, 'record_phone', r.phone, 'record_email', r.email,
		'quotation_id', i.quotation_id::text, 'quotation_no', qu.quotation_no,
		'status', i.status, 'currency', i.currency, 'issue_date', i.issue_date, 'due_date', i.due_date,
		'discount_percent', i.discount_percent, 'notes', i.notes, 'version', i.version,
		'paid_minor', b.paid_minor, 'balance_minor', b.balance_minor, 'payment_count', b.payment_count, 'legacy_paid', b.legacy_paid,
		'created_at', i.created_at, 'updated_at', i.updated_at
	) FROM invoices i JOIN crm_records r ON r.id=i.record_id JOIN invoice_balances b ON b.id=i.id LEFT JOIN quotations qu ON qu.id=i.quotation_id WHERE i.id=$1`, id).Scan(&record)
	if err != nil {
		crmError(w, err)
		return
	}
	rows, err := a.db.Query(r.Context(), `SELECT row_to_json(x) FROM (SELECT id::text,description,quantity,unit_price_minor,sort_order FROM invoice_items WHERE invoice_id=$1 ORDER BY sort_order) x`, id)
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
	respond(w, 200, map[string]any{"invoice": record, "items": items})
}
func (a *app) invoiceUpdate(w http.ResponseWriter, r *http.Request) {
	id := r.PathValue("id")
	if !uuid.MatchString(id) {
		fail(w, 400, "Invalid invoice ID")
		return
	}
	var in invoiceInput
	if decode(w, r, &in) != nil {
		fail(w, 400, "Invalid invoice")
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
	var status, invoiceNo string
	var version int
	err = tx.QueryRow(r.Context(), "SELECT status,invoice_no,version FROM invoices WHERE id=$1 FOR UPDATE", id).Scan(&status, &invoiceNo, &version)
	if err != nil {
		crmError(w, err)
		return
	}
	if version != in.Version {
		fail(w, 409, "This invoice changed. Reload it before saving.")
		return
	}
	var paymentCount int
	if err = tx.QueryRow(r.Context(), "SELECT count(*) FROM payments WHERE invoice_id=$1", id).Scan(&paymentCount); err != nil {
		crmError(w, err)
		return
	}
	if paymentCount > 0 {
		fail(w, 409, "Invoices with payment history are locked. Use Payments to log payments or refunds.")
		return
	}
	if in.Status == "partially_paid" || (in.Status == "paid" && status != "paid") {
		fail(w, 400, "Log payments to settle an invoice.")
		return
	}
	var recordExists string
	if err = tx.QueryRow(r.Context(), "SELECT id::text FROM crm_records WHERE id=$1", in.RecordID).Scan(&recordExists); err != nil {
		crmError(w, err)
		return
	}
	_, err = tx.Exec(r.Context(), `UPDATE invoices SET record_id=$2,status=$3,currency=$4,issue_date=$5,due_date=NULLIF($6,'')::date,discount_percent=$7,notes=$8,version=version+1,updated_at=now() WHERE id=$1`,
		id, in.RecordID, in.Status, in.Currency, in.IssueDate, in.DueDate, in.DiscountPercent, in.Notes)
	if err != nil {
		crmError(w, err)
		return
	}
	if _, err = tx.Exec(r.Context(), "DELETE FROM invoice_items WHERE invoice_id=$1", id); err != nil {
		crmError(w, err)
		return
	}
	for i, item := range in.Items {
		if _, err = tx.Exec(r.Context(), `INSERT INTO invoice_items(invoice_id,description,quantity,unit_price_minor,sort_order) VALUES($1,$2,$3,$4,$5)`, id, item.Description, item.Quantity, item.UnitPriceMinor, i); err != nil {
			crmError(w, err)
			return
		}
	}
	activityKind, body := "updated", "Updated invoice details"
	if status != in.Status {
		activityKind = "stage"
		body = fmt.Sprintf("Invoice %s status changed from %s to %s", invoiceNo, status, in.Status)
	}
	_, err = tx.Exec(r.Context(), "INSERT INTO crm_activities(record_id,kind,body,link,actor) VALUES($1,$2,$3,$4,$5)", in.RecordID, activityKind, body, "/dashboard/invoices/"+id, actor(r))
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
