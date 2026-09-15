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

type paymentInput struct {
	RequestID string `json:"request_id"`
	InvoiceID string `json:"invoice_id"`
	Kind      string `json:"kind"`
	Amount    int64  `json:"amount_minor"`
	Method    string `json:"method"`
	Date      string `json:"received_date"`
	Reference string `json:"reference"`
	Notes     string `json:"notes"`
}

func (p *paymentInput) validate() string {
	p.Reference = strings.TrimSpace(p.Reference)
	p.Notes = strings.TrimSpace(p.Notes)
	if !uuid.MatchString(p.InvoiceID) || !uuid.MatchString(p.RequestID) {
		return "Invalid invoice or request ID."
	}
	if p.Kind != "payment" && p.Kind != "refund" {
		return "Choose payment or refund."
	}
	if p.Amount <= 0 || p.Amount > 999999999999 {
		return "Enter a positive amount within the supported range."
	}
	if p.Method != "cash" && p.Method != "bank_transfer" && p.Method != "cheque" {
		return "Choose a payment method."
	}
	date, err := time.Parse("2006-01-02", p.Date)
	if err != nil || date.After(time.Now().UTC()) {
		return "Enter a valid date, no later than today."
	}
	if len(p.Reference) > 200 || len(p.Notes) > 2000 {
		return "Reference or notes are too long."
	}
	return ""
}
func (a *app) paymentRoutes(mux *http.ServeMux) {
	mux.HandleFunc("GET /payments", a.auth(a.paymentList))
	mux.HandleFunc("POST /payments", a.auth(a.paymentCreate))
	mux.HandleFunc("GET /invoices/{id}/payments", a.auth(a.invoicePayments))
}

const paymentSelect = `SELECT to_jsonb(p)||jsonb_build_object('invoice_no',i.invoice_no,'record_name',r.name) FROM payments p JOIN invoices i ON i.id=p.invoice_id JOIN crm_records r ON r.id=i.record_id`

func (a *app) paymentList(w http.ResponseWriter, r *http.Request) {
	q := r.URL.Query()
	search := strings.TrimSpace(q.Get("q"))
	kind := q.Get("kind")
	if len(search) > 200 || (kind != "" && kind != "payment" && kind != "refund") {
		fail(w, 400, "Invalid payment filters")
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
	where := ` WHERE (p.payment_no ILIKE $1 OR i.invoice_no ILIKE $1 OR r.name ILIKE $1 OR p.reference ILIKE $1) AND ($2='' OR p.kind=$2)`
	var total int
	if err := a.db.QueryRow(r.Context(), `SELECT count(*) FROM payments p JOIN invoices i ON i.id=p.invoice_id JOIN crm_records r ON r.id=i.record_id`+where, "%"+search+"%", kind).Scan(&total); err != nil {
		crmError(w, err)
		return
	}
	rows, err := a.db.Query(r.Context(), paymentSelect+where+` ORDER BY p.received_date DESC,p.created_at DESC,p.id LIMIT 25 OFFSET $3`, "%"+search+"%", kind, (page-1)*25)
	if err != nil {
		crmError(w, err)
		return
	}
	defer rows.Close()
	data, err := paymentRows(rows)
	if err != nil {
		crmError(w, err)
		return
	}
	respond(w, 200, map[string]any{"payments": data, "total": total, "page": page})
}
func paymentRows(rows pgx.Rows) ([]json.RawMessage, error) {
	data := []json.RawMessage{}
	for rows.Next() {
		var raw json.RawMessage
		if err := rows.Scan(&raw); err != nil {
			return nil, err
		}
		data = append(data, raw)
	}
	return data, rows.Err()
}
func (a *app) invoicePayments(w http.ResponseWriter, r *http.Request) {
	id := r.PathValue("id")
	if !uuid.MatchString(id) {
		fail(w, 400, "Invalid invoice ID")
		return
	}
	var invoice json.RawMessage
	err := a.db.QueryRow(r.Context(), `SELECT to_jsonb(b)||jsonb_build_object('invoice_no',i.invoice_no,'currency',i.currency,'status',i.status,'record_name',r.name) FROM invoice_balances b JOIN invoices i ON i.id=b.id JOIN crm_records r ON r.id=i.record_id WHERE i.id=$1`, id).Scan(&invoice)
	if err != nil {
		crmError(w, err)
		return
	}
	rows, err := a.db.Query(r.Context(), paymentSelect+` WHERE p.invoice_id=$1 ORDER BY p.received_date DESC,p.created_at DESC,p.id`, id)
	if err != nil {
		crmError(w, err)
		return
	}
	defer rows.Close()
	data, err := paymentRows(rows)
	if err != nil {
		crmError(w, err)
		return
	}
	respond(w, 200, map[string]any{"invoice": invoice, "payments": data})
}
func (a *app) paymentCreate(w http.ResponseWriter, r *http.Request) {
	var in paymentInput
	if decode(w, r, &in) != nil {
		fail(w, 400, "Invalid payment")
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
	// Serialize equal request IDs as well as postings against the same invoice.
	if _, err = tx.Exec(r.Context(), "SELECT pg_advisory_xact_lock(hashtextextended($1,0))", in.RequestID); err != nil {
		crmError(w, err)
		return
	}
	var existingID string
	var same bool
	err = tx.QueryRow(r.Context(), `SELECT id::text,invoice_id=$2::uuid AND kind=$3 AND amount_minor=$4 AND method=$5 AND received_date=$6::date AND reference=$7 AND notes=$8 FROM payments WHERE request_id=$1`, in.RequestID, in.InvoiceID, in.Kind, in.Amount, in.Method, in.Date, in.Reference, in.Notes).Scan(&existingID, &same)
	if err == nil {
		if !same {
			fail(w, 409, "This request was already used for a different payment.")
			return
		}
		respond(w, 200, map[string]string{"id": existingID})
		return
	}
	if !errors.Is(err, pgx.ErrNoRows) {
		crmError(w, err)
		return
	}
	var status, currency, recordID string
	if err = tx.QueryRow(r.Context(), "SELECT status,currency,record_id::text FROM invoices WHERE id=$1 FOR UPDATE", in.InvoiceID).Scan(&status, &currency, &recordID); err != nil {
		crmError(w, err)
		return
	}
	var total, paid int64
	if err = tx.QueryRow(r.Context(), "SELECT total_minor::bigint,paid_minor::bigint FROM invoice_balances WHERE id=$1", in.InvoiceID).Scan(&total, &paid); err != nil {
		crmError(w, err)
		return
	}
	if in.Kind == "payment" {
		if status != "sent" && status != "partially_paid" {
			fail(w, 400, "Payments require a sent or partially paid invoice.")
			return
		}
		if in.Amount > total-paid {
			fail(w, 400, "Payment exceeds the remaining invoice balance.")
			return
		}
		paid += in.Amount
	} else {
		if status != "paid" && status != "partially_paid" {
			fail(w, 400, "Refunds require an invoice with logged payments.")
			return
		}
		if in.Amount > paid {
			fail(w, 400, "Refund exceeds net payments received.")
			return
		}
		paid -= in.Amount
	}
	var id, number string
	err = tx.QueryRow(r.Context(), `INSERT INTO payments(request_id,invoice_id,kind,amount_minor,currency,method,received_date,reference,notes,created_by) VALUES($1,$2,$3,$4,$5,$6,$7,$8,$9,$10) RETURNING id::text,payment_no`, in.RequestID, in.InvoiceID, in.Kind, in.Amount, currency, in.Method, in.Date, in.Reference, in.Notes, actor(r)).Scan(&id, &number)
	if err != nil {
		crmError(w, err)
		return
	}
	next := "sent"
	if paid >= total {
		next = "paid"
	} else if paid > 0 {
		next = "partially_paid"
	}
	if _, err = tx.Exec(r.Context(), "UPDATE invoices SET status=$2,version=version+1,updated_at=now() WHERE id=$1", in.InvoiceID, next); err != nil {
		crmError(w, err)
		return
	}
	if _, err = tx.Exec(r.Context(), `INSERT INTO crm_activities(record_id,kind,body,link,actor) VALUES($1,'note',$2,$3,$4)`, recordID, "Logged "+in.Kind+" "+number, "/dashboard/invoices/"+in.InvoiceID+"/payments", actor(r)); err != nil {
		crmError(w, err)
		return
	}
	if err = tx.Commit(r.Context()); err != nil {
		crmError(w, err)
		return
	}
	respond(w, 201, map[string]string{"id": id})
}
