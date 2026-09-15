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

	"github.com/jackc/pgx/v5"
	"github.com/jackc/pgx/v5/pgxpool"
)

func TestNoteValidationAndAccess(t *testing.T) {
	good := noteInput{Title: "Meeting summary", Body: "Agreed next steps", Type: "meeting"}
	if good.validate() != "" {
		t.Fatal("valid note rejected")
	}
	for _, change := range []func(*noteInput){func(n *noteInput) { n.Title = " " }, func(n *noteInput) { n.Body = " " }, func(n *noteInput) { n.Type = "unknown" }, func(n *noteInput) { n.RecordID = "bad" }, func(n *noteInput) { n.Title = strings.Repeat("x", 201) }, func(n *noteInput) { n.Body = strings.Repeat("x", 15001) }} {
		n := good
		change(&n)
		if n.validate() == "" {
			t.Fatal("invalid note accepted")
		}
	}
	a := &app{origin: "http://localhost:3001"}
	for _, tc := range []struct{ method, path string }{{"GET", "/notes"}, {"POST", "/notes"}, {"GET", "/notes/123"}, {"POST", "/notes/123"}, {"POST", "/notes/123/archive"}} {
		r := httptest.NewRequest(tc.method, tc.path, nil)
		r.Header.Set("Origin", a.origin)
		w := httptest.NewRecorder()
		a.routes().ServeHTTP(w, r)
		if w.Code != 401 {
			t.Fatalf("%s %s: %d", tc.method, tc.path, w.Code)
		}
	}
	r := httptest.NewRequest("POST", "/notes", nil)
	r.Header.Set("Origin", "https://other.example")
	w := httptest.NewRecorder()
	a.routes().ServeHTTP(w, r)
	if w.Code != 403 {
		t.Fatal("cross-origin note write accepted")
	}
}

func TestNotesDatabaseWorkflow(t *testing.T) {
	dsn := os.Getenv("NOTES_TEST_DATABASE_URL")
	if dsn == "" {
		t.Skip("NOTES_TEST_DATABASE_URL not configured")
	}
	ctx, cancel := context.WithTimeout(context.Background(), 45*time.Second)
	defer cancel()
	rootConfig, err := pgxpool.ParseConfig(dsn)
	if err != nil {
		t.Fatal(err)
	}
	rootConfig.ConnConfig.ConnectTimeout = 5 * time.Second
	root, err := pgxpool.NewWithConfig(ctx, rootConfig)
	if err != nil {
		t.Fatal(err)
	}
	defer root.Close()
	schemaName := fmt.Sprintf("notes_test_%d", time.Now().UnixNano())
	identifier := pgx.Identifier{schemaName}.Sanitize()
	if _, err = root.Exec(ctx, "CREATE SCHEMA "+identifier); err != nil {
		t.Fatal(err)
	}
	defer root.Exec(ctx, "DROP SCHEMA "+identifier+" CASCADE")
	config, err := pgxpool.ParseConfig(dsn)
	if err != nil {
		t.Fatal(err)
	}
	config.ConnConfig.RuntimeParams["search_path"] = schemaName
	config.ConnConfig.ConnectTimeout = 5 * time.Second
	db, err := pgxpool.NewWithConfig(ctx, config)
	if err != nil {
		t.Fatal(err)
	}
	defer db.Close()
	for i := 0; i < 2; i++ {
		if _, err = db.Exec(ctx, schema); err != nil {
			t.Fatal(err)
		}
	}
	mustExec := func(sql string, args ...any) {
		t.Helper()
		if _, err = db.Exec(ctx, sql, args...); err != nil {
			t.Fatal(err)
		}
	}
	mustExec(`INSERT INTO admins(email,password_hash,role,full_name) VALUES('notes-member@example.com','unused','member','Note Author')`)
	mustExec(`INSERT INTO sessions VALUES($1,'notes-member@example.com',now()+interval '1 hour')`, digest("notes-session"))
	a := &app{db: db, origin: "http://localhost:3001"}
	call := func(method, path string, body any) *httptest.ResponseRecorder {
		raw, _ := json.Marshal(body)
		r := httptest.NewRequest(method, path, bytes.NewReader(raw))
		r.Header.Set("Origin", a.origin)
		r.AddCookie(&http.Cookie{Name: "gacks_session", Value: "notes-session"})
		w := httptest.NewRecorder()
		a.routes().ServeHTTP(w, r)
		return w
	}
	expect := func(w *httptest.ResponseRecorder, status int) {
		t.Helper()
		if w.Code != status {
			t.Fatalf("got %d want %d: %s", w.Code, status, w.Body.String())
		}
	}
	idOf := func(w *httptest.ResponseRecorder) string {
		t.Helper()
		var data struct {
			ID string `json:"id"`
		}
		if err = json.Unmarshal(w.Body.Bytes(), &data); err != nil {
			t.Fatal(err)
		}
		return data.ID
	}
	listHas := func(path, id string, want bool) {
		t.Helper()
		w := call("GET", path, nil)
		expect(w, 200)
		if strings.Contains(w.Body.String(), id) != want {
			t.Fatalf("unexpected list result for %s: %s", path, w.Body.String())
		}
	}
	// An ordinary member can create shared company notes without CRM links.
	in := noteInput{Title: "Team decisions", Body: "Office planning\nSecond line", Type: "internal"}
	w := call("POST", "/notes", in)
	expect(w, 201)
	companyID := idOf(w)
	listHas("/notes?scope=company", companyID, true)
	listHas("/notes?scope=contact", companyID, false)
	listHas("/notes?q=Second%20line&note_type=internal", companyID, true)
	expect(call("GET", "/notes?note_type=bad", nil), 400)
	expect(call("GET", "/notes?scope=bad", nil), 400)
	expect(call("GET", "/notes?record_id=bad", nil), 400)
	expect(call("GET", "/notes/12345678-1234-1234-1234-123456789abc", nil), 404)
	// Contact notes appear in the global directory and both profiles after conversion.
	w = call("POST", "/crm/records", sampleLead())
	expect(w, 201)
	lead := idOf(w)
	in = noteInput{Title: "Discovery call", Body: "The client needs a new website", Type: "call", RecordID: lead}
	w = call("POST", "/notes", in)
	expect(w, 201)
	id := idOf(w)
	w = call("POST", "/crm/records/"+lead+"/convert", nil)
	expect(w, 201)
	client := idOf(w)
	listHas("/notes", id, true)
	listHas("/notes?record_id="+client, id, true)
	listHas("/notes?record_id="+lead, id, true)
	w = call("GET", "/notes/"+id, nil)
	expect(w, 200)
	if !strings.Contains(w.Body.String(), "Note Author") {
		t.Fatal("author missing")
	}
	// A stale edit cannot overwrite an update, including archive/restore operations.
	in.Version = 1
	in.Type = "meeting"
	in.Body = "Updated brief"
	expect(call("POST", "/notes/"+id, in), 200)
	expect(call("POST", "/notes/"+id, in), 409)
	expect(call("POST", "/notes/"+id+"/archive", map[string]any{"version": 1, "archived": true}), 409)
	expect(call("POST", "/notes/"+id+"/archive", map[string]any{"version": 2, "archived": true}), 200)
	listHas("/notes", id, false)
	listHas("/notes?archived=true", id, true)
	in.Version = 3
	expect(call("POST", "/notes/"+id, in), 409)
	expect(call("POST", "/notes/"+id+"/archive", map[string]any{"version": 3, "archived": false}), 200)
	// Competing changes get one success and one conflict.
	in.Version = 4
	in.Body = "Concurrent update"
	results := make(chan *httptest.ResponseRecorder, 2)
	for i := 0; i < 2; i++ {
		go func() { results <- call("POST", "/notes/"+id, in) }()
	}
	codes := map[int]int{}
	for i := 0; i < 2; i++ {
		codes[(<-results).Code]++
	}
	if codes[200] != 1 || codes[409] != 1 {
		t.Fatalf("lost update: %v", codes)
	}
	// Move a contact note to the internal company directory.
	in.Version = 5
	in.RecordID = ""
	expect(call("POST", "/notes/"+id, in), 200)
	listHas("/notes?record_id="+lead, id, false)
	listHas("/notes?scope=company", id, true)
	in.RecordID = "12345678-1234-1234-1234-123456789abc"
	expect(call("POST", "/notes", in), 400)
	var activityCount int
	_ = db.QueryRow(ctx, "SELECT count(*) FROM crm_activities WHERE record_id=$1 AND link=$2", lead, "/dashboard/notes?note="+id).Scan(&activityCount)
	if activityCount < 5 {
		t.Fatal("note actions missing from contact history")
	}
	// Pagination spans the full directory and archived bodies remain available.
	mustExec(`INSERT INTO notes(title,body,note_type,created_by,updated_by) SELECT 'Company note '||n,'Details','general','notes-member@example.com','notes-member@example.com' FROM generate_series(1,26) n`)
	var page struct {
		Notes []json.RawMessage `json:"notes"`
		Total int               `json:"total"`
	}
	w = call("GET", "/notes", nil)
	expect(w, 200)
	_ = json.Unmarshal(w.Body.Bytes(), &page)
	if len(page.Notes) != 25 || page.Total != 28 {
		t.Fatalf("bad page: %d/%d", len(page.Notes), page.Total)
	}
	w = call("GET", "/notes?page=2", nil)
	expect(w, 200)
	_ = json.Unmarshal(w.Body.Bytes(), &page)
	if len(page.Notes) != 3 {
		t.Fatal("missing next page")
	}
	// The shared schema also continues to support the current overall dashboard.
	expect(call("GET", "/dashboard", nil), 200)
	mustExec("UPDATE admins SET disabled=true WHERE email='notes-member@example.com'")
	expect(call("GET", "/notes", nil), 401)
	expect(call("POST", "/notes", in), 401)
}
