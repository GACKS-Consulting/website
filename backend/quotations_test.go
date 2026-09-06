package main

import (
	"bytes"
	"context"
	"encoding/json"
	"fmt"
	"net/http"
	"net/http/httptest"
	"os"
	"strings"
	"testing"
	"time"

	"github.com/jackc/pgx/v5/pgxpool"
)

func sampleQuotation(recordID string) quotationInput {
	return quotationInput{
		RecordID:  recordID,
		Status:    "draft",
		Currency:  "MUR",
		IssueDate: "2026-01-01",
		Items:     []quotationItemInput{{Description: "Website design", Quantity: 1, UnitPriceMinor: 5000000}},
	}
}
func TestQuotationValidation(t *testing.T) {
	in := sampleQuotation("11111111-1111-1111-1111-111111111111")
	if err := in.validate(); err != nil {
		t.Fatal(err)
	}
	for name, change := range map[string]func(*quotationInput){
		"invalid record":     func(in *quotationInput) { in.RecordID = "not-a-uuid" },
		"invalid status":     func(in *quotationInput) { in.Status = "whatever" },
		"invalid currency":   func(in *quotationInput) { in.Currency = "XXX" },
		"invalid issue date": func(in *quotationInput) { in.IssueDate = "2026-02-30" },
		"invalid discount":   func(in *quotationInput) { in.DiscountPercent = 101 },
		"no items":           func(in *quotationInput) { in.Items = nil },
		"blank description":  func(in *quotationInput) { in.Items[0].Description = "  " },
		"zero quantity":      func(in *quotationInput) { in.Items[0].Quantity = 0 },
		"negative price":     func(in *quotationInput) { in.Items[0].UnitPriceMinor = -1 },
	} {
		t.Run(name, func(t *testing.T) {
			in := sampleQuotation("11111111-1111-1111-1111-111111111111")
			change(&in)
			if in.validate() == nil {
				t.Fatal("accepted invalid quotation")
			}
		})
	}
}
func TestQuotationGates(t *testing.T) {
	a := &app{origin: "http://localhost:3001"}
	for _, path := range []string{"/quotations", "/quotations/123", "/quotations/123/convert"} {
		for _, method := range []string{"GET", "POST"} {
			if method == "GET" && strings.HasSuffix(path, "/convert") {
				continue
			}
			r := httptest.NewRequest(method, path, nil)
			r.Header.Set("Origin", a.origin)
			w := httptest.NewRecorder()
			a.routes().ServeHTTP(w, r)
			if w.Code != 401 {
				t.Fatalf("%s %s: %d", method, path, w.Code)
			}
		}
	}
	r := httptest.NewRequest("POST", "/quotations", nil)
	r.Header.Set("Origin", "https://other.example")
	w := httptest.NewRecorder()
	a.routes().ServeHTTP(w, r)
	if w.Code != 403 {
		t.Fatal("cross-origin quotation write accepted")
	}
}

// Optional integration test; point CRM_TEST_DATABASE_URL at a dedicated test database.
func TestQuotationDatabaseWorkflow(t *testing.T) {
	databaseURL := os.Getenv("CRM_TEST_DATABASE_URL")
	if databaseURL == "" {
		t.Skip("CRM_TEST_DATABASE_URL is not configured")
	}
	ctx := context.Background()
	db, err := pgxpool.New(ctx, databaseURL)
	if err != nil {
		t.Fatal(err)
	}
	defer db.Close()
	if _, err = db.Exec(ctx, schema); err != nil {
		t.Fatal(err)
	}
	actorID := fmt.Sprintf("quote-test-%d", time.Now().UnixNano())
	token := actorID + "-session"
	if _, err = db.Exec(ctx, "INSERT INTO admins(email,password_hash) VALUES($1,'unused')", actorID); err != nil {
		t.Fatal(err)
	}
	if _, err = db.Exec(ctx, "INSERT INTO sessions(token_hash,email,expires_at) VALUES($1,$2,now()+interval '1 hour')", digest(token), actorID); err != nil {
		t.Fatal(err)
	}
	var clientRecordID string
	if err = db.QueryRow(ctx, "INSERT INTO crm_records(kind,name,phone,stage) VALUES('client',$1,'+230 5000 9999','won') RETURNING id::text", "Quotation test client").Scan(&clientRecordID); err != nil {
		t.Fatal(err)
	}
	a := &app{db: db, origin: "http://localhost:3001"}
	handler := a.routes()
	call := func(method, path string, body any) *httptest.ResponseRecorder {
		raw, _ := json.Marshal(body)
		r := httptest.NewRequest(method, path, bytes.NewReader(raw))
		r.Header.Set("Origin", a.origin)
		r.AddCookie(&http.Cookie{Name: "gacks_session", Value: token})
		w := httptest.NewRecorder()
		handler.ServeHTTP(w, r)
		return w
	}
	var quotationIDs, invoiceIDs []string
	defer func() {
		for _, id := range invoiceIDs {
			db.Exec(ctx, "DELETE FROM invoice_items WHERE invoice_id=$1", id)
			db.Exec(ctx, "DELETE FROM invoices WHERE id=$1", id)
		}
		for _, id := range quotationIDs {
			db.Exec(ctx, "DELETE FROM quotation_items WHERE quotation_id=$1", id)
			db.Exec(ctx, "DELETE FROM quotations WHERE id=$1", id)
		}
		db.Exec(ctx, "DELETE FROM crm_activities WHERE record_id=$1", clientRecordID)
		db.Exec(ctx, "DELETE FROM crm_records WHERE id=$1", clientRecordID)
		db.Exec(ctx, "DELETE FROM sessions WHERE email=$1", actorID)
		db.Exec(ctx, "DELETE FROM admins WHERE email=$1", actorID)
	}()
	in := sampleQuotation(clientRecordID)
	w := call("POST", "/quotations", in)
	if w.Code != 201 {
		t.Fatal(w.Code, w.Body.String())
	}
	var created map[string]string
	json.Unmarshal(w.Body.Bytes(), &created)
	id := created["id"]
	quotationIDs = append(quotationIDs, id)

	in.Status = "sent"
	in.Version = 1
	w = call("POST", "/quotations/"+id, in)
	if w.Code != 200 {
		t.Fatal(w.Body.String())
	}
	w = call("POST", "/quotations/"+id, in)
	if w.Code != 409 {
		t.Fatal("stale edit accepted")
	}

	w = call("POST", "/quotations/"+id+"/convert", map[string]string{})
	if w.Code != 409 {
		t.Fatal("converted a non-accepted quotation")
	}

	in.Status = "accepted"
	in.Version = 2
	w = call("POST", "/quotations/"+id, in)
	if w.Code != 200 {
		t.Fatal(w.Body.String())
	}

	results := make(chan *httptest.ResponseRecorder, 2)
	for i := 0; i < 2; i++ {
		go func() { results <- call("POST", "/quotations/"+id+"/convert", map[string]string{}) }()
	}
	invoiceID := ""
	for i := 0; i < 2; i++ {
		w := <-results
		if w.Code != 200 && w.Code != 201 {
			t.Fatal(w.Code, w.Body.String())
		}
		var converted map[string]string
		json.Unmarshal(w.Body.Bytes(), &converted)
		if invoiceID != "" && invoiceID != converted["id"] {
			t.Fatal("conversion duplicated the invoice")
		}
		invoiceID = converted["id"]
	}
	invoiceIDs = append(invoiceIDs, invoiceID)
	var count int
	db.QueryRow(ctx, "SELECT count(*) FROM invoices WHERE quotation_id=$1", id).Scan(&count)
	if count != 1 {
		t.Fatalf("wanted one invoice, got %d", count)
	}
	w = call("GET", "/invoices/"+invoiceID, nil)
	if w.Code != 200 || !strings.Contains(w.Body.String(), "Website design") {
		t.Fatal("invoice missing quotation line items", w.Body.String())
	}
	w = call("GET", "/quotations/"+id, nil)
	if w.Code != 200 || !strings.Contains(w.Body.String(), invoiceID) {
		t.Fatal("quotation missing converted_invoice_id", w.Body.String())
	}
	w = call("GET", "/crm/records/"+clientRecordID, nil)
	if w.Code != 200 || !strings.Contains(w.Body.String(), "converted to invoice") {
		t.Fatal("CRM history missing quotation activity", w.Body.String())
	}
}
