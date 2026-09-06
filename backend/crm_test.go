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

func sampleLead() crmInput {
	return crmInput{Kind: "lead", Name: "CRM test lead", Phone: "+230 5000 1234", Source: "Meta ads → WhatsApp", Campaign: "Website campaign", Currency: "MUR", Stage: "new", ValueMinor: 1250000}
}
func TestCRMValidation(t *testing.T) {
	in := sampleLead()
	if err := in.validate(); err != nil {
		t.Fatal(err)
	}
	for name, change := range map[string]func(*crmInput){"missing contact": func(in *crmInput) { in.Phone = "" }, "invalid email": func(in *crmInput) { in.Email = "bad" }, "invalid stage": func(in *crmInput) { in.Stage = "whatever" }, "failed without reason": func(in *crmInput) { in.Stage = "lost" }, "negative value": func(in *crmInput) { in.ValueMinor = -1 }, "invalid date": func(in *crmInput) { in.NextFollowUp = "2026-02-30" }, "client stage": func(in *crmInput) { in.Kind = "client" }} {
		t.Run(name, func(t *testing.T) {
			in := sampleLead()
			change(&in)
			if in.validate() == nil {
				t.Fatal("accepted invalid record")
			}
		})
	}
	in = sampleLead()
	in.Stage = "lost"
	in.LostReason = "Budget"
	if err := in.validate(); err != nil {
		t.Fatal(err)
	}
}
func TestCRMGates(t *testing.T) {
	a := &app{origin: "http://localhost:3001"}
	for _, path := range []string{"/crm/records", "/crm/records/123", "/crm/records/123/convert", "/crm/records/123/activities"} {
		for _, method := range []string{"GET", "POST"} {
			if method == "GET" && strings.Count(path, "/") > 3 {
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
	r := httptest.NewRequest("POST", "/crm/records", nil)
	r.Header.Set("Origin", "https://other.example")
	w := httptest.NewRecorder()
	a.routes().ServeHTTP(w, r)
	if w.Code != 403 {
		t.Fatal("cross-origin CRM write accepted")
	}
}

// Optional integration test; point CRM_TEST_DATABASE_URL at a dedicated test database.
func TestCRMDatabaseWorkflow(t *testing.T) {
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
	actorID := fmt.Sprintf("crm-test-%d", time.Now().UnixNano())
	token := actorID + "-session"
	if _, err = db.Exec(ctx, "INSERT INTO admins(email,password_hash) VALUES($1,'unused')", actorID); err != nil {
		t.Fatal(err)
	}
	if _, err = db.Exec(ctx, "INSERT INTO sessions(token_hash,email,expires_at) VALUES($1,$2,now()+interval '1 hour')", digest(token), actorID); err != nil {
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
	var recordIDs []string
	defer func() {
		for _, id := range recordIDs {
			db.Exec(ctx, "DELETE FROM crm_activities WHERE record_id=$1", id)
		}
		for i := len(recordIDs) - 1; i >= 0; i-- {
			db.Exec(ctx, "DELETE FROM crm_records WHERE id=$1", recordIDs[i])
		}
		db.Exec(ctx, "DELETE FROM sessions WHERE email=$1", actorID)
		db.Exec(ctx, "DELETE FROM admins WHERE email=$1", actorID)
	}()
	in := sampleLead()
	w := call("POST", "/crm/records", in)
	if w.Code != 201 {
		t.Fatal(w.Code, w.Body.String())
	}
	var created map[string]string
	json.Unmarshal(w.Body.Bytes(), &created)
	id := created["id"]
	recordIDs = append(recordIDs, id)
	in.Stage = "proposal"
	in.Version = 1
	w = call("POST", "/crm/records/"+id, in)
	if w.Code != 200 {
		t.Fatal(w.Body.String())
	}
	w = call("POST", "/crm/records/"+id, in)
	if w.Code != 409 {
		t.Fatal("stale edit accepted")
	}
	w = call("POST", "/crm/records/"+id+"/activities", map[string]string{"kind": "proposal", "body": "Sent website proposal", "link": "https://example.com/proposal"})
	if w.Code != 201 {
		t.Fatal(w.Body.String())
	}
	w = call("POST", "/crm/records/"+id+"/activities", map[string]string{"kind": "proposal", "body": "Bad URL", "link": "javascript:alert(1)"})
	if w.Code != 400 {
		t.Fatal("unsafe activity URL accepted")
	}
	results := make(chan *httptest.ResponseRecorder, 2)
	for i := 0; i < 2; i++ {
		go func() { results <- call("POST", "/crm/records/"+id+"/convert", map[string]string{}) }()
	}
	clientID := ""
	for i := 0; i < 2; i++ {
		w := <-results
		if w.Code != 200 && w.Code != 201 {
			t.Fatal(w.Code, w.Body.String())
		}
		var converted map[string]string
		json.Unmarshal(w.Body.Bytes(), &converted)
		if clientID != "" && clientID != converted["id"] {
			t.Fatal("conversion duplicated the client")
		}
		clientID = converted["id"]
	}
	recordIDs = append(recordIDs, clientID)
	var count int
	db.QueryRow(ctx, "SELECT count(*) FROM crm_records WHERE origin_lead_id=$1", id).Scan(&count)
	if count != 1 {
		t.Fatalf("wanted one client, got %d", count)
	}
	w = call("GET", "/crm/records/"+clientID, nil)
	if w.Code != 200 || !strings.Contains(w.Body.String(), "Sent website proposal") || !strings.Contains(w.Body.String(), actorID) {
		t.Fatal("client lost lead history", w.Body.String())
	}
	in.Version = 3
	in.Stage = "new"
	w = call("POST", "/crm/records/"+id, in)
	if w.Code != 409 {
		t.Fatal("won lead modified")
	}
	w = call("GET", "/crm/records?kind=lead&stage=won&q=CRM%20test", nil)
	if w.Code != 200 || !strings.Contains(w.Body.String(), id) {
		t.Fatal("won lead missing from pipeline")
	}
	lost := sampleLead()
	lost.Stage = "lost"
	lost.LostReason = "Budget"
	w = call("POST", "/crm/records", lost)
	if w.Code != 201 {
		t.Fatal(w.Body.String())
	}
	json.Unmarshal(w.Body.Bytes(), &created)
	lostID := created["id"]
	recordIDs = append(recordIDs, lostID)
	w = call("POST", "/crm/records/"+lostID+"/convert", map[string]string{})
	if w.Code != 409 {
		t.Fatal("failed lead converted without reopening")
	}
	lost.Stage = "contacted"
	lost.Version = 1
	w = call("POST", "/crm/records/"+lostID, lost)
	if w.Code != 200 {
		t.Fatal("failed lead could not reopen", w.Body.String())
	}
}
