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

func TestTaskValidationAndGates(t *testing.T) {
	base := taskInput{Title: "Follow up", Status: "pending", Priority: "normal"}
	if base.validate() != "" {
		t.Fatal("valid task rejected")
	}
	for _, change := range []func(*taskInput){func(v *taskInput) { v.Title = " " }, func(v *taskInput) { v.Status = "bad" }, func(v *taskInput) { v.Priority = "bad" }, func(v *taskInput) { v.RecordID = "bad" }, func(v *taskInput) { v.DueDate = "2026-02-30" }, func(v *taskInput) { v.AssigneeIDs = []string{"bad"} }, func(v *taskInput) { v.Description = strings.Repeat("x", 5001) }} {
		input := base
		change(&input)
		if input.validate() == "" {
			t.Fatal("invalid task accepted")
		}
	}
	a := &app{origin: "http://localhost:3001"}
	for _, tc := range []struct{ method, path string }{{"GET", "/tasks"}, {"POST", "/tasks"}, {"GET", "/tasks/123"}, {"POST", "/tasks/123"}, {"GET", "/task-assignees"}, {"GET", "/crm/records/123/related"}} {
		r := httptest.NewRequest(tc.method, tc.path, nil)
		r.Header.Set("Origin", a.origin)
		w := httptest.NewRecorder()
		a.routes().ServeHTTP(w, r)
		if w.Code != 401 {
			t.Fatalf("%s %s: %d", tc.method, tc.path, w.Code)
		}
	}
	r := httptest.NewRequest("POST", "/tasks", nil)
	r.Header.Set("Origin", "https://evil.example")
	w := httptest.NewRecorder()
	a.routes().ServeHTTP(w, r)
	if w.Code != 403 {
		t.Fatal("cross-origin write accepted")
	}
}

// All fixtures are contained in a temporary PostgreSQL schema.
func TestTasksDatabaseWorkflow(t *testing.T) {
	dsn := os.Getenv("TASKS_TEST_DATABASE_URL")
	if dsn == "" {
		t.Skip("TASKS_TEST_DATABASE_URL not configured")
	}
	ctx := context.Background()
	root, err := pgxpool.New(ctx, dsn)
	if err != nil {
		t.Fatal(err)
	}
	defer root.Close()
	schemaName := fmt.Sprintf("tasks_test_%d", time.Now().UnixNano())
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
	mustExec(`INSERT INTO admins(email,password_hash,role) VALUES('member@example.com','unused','member'),('invited@example.com','','member'),('disabled@example.com','unused','member')`)
	mustExec(`UPDATE admins SET disabled=true WHERE email='disabled@example.com'`)
	mustExec(`INSERT INTO sessions VALUES($1,'member@example.com',now()+interval '1 hour')`, digest("task-session"))
	var member, invited, disabled string
	_ = db.QueryRow(ctx, "SELECT id::text FROM admins WHERE email='member@example.com'").Scan(&member)
	_ = db.QueryRow(ctx, "SELECT id::text FROM admins WHERE email='invited@example.com'").Scan(&invited)
	_ = db.QueryRow(ctx, "SELECT id::text FROM admins WHERE email='disabled@example.com'").Scan(&disabled)
	a := &app{db: db, origin: "http://localhost:3001"}
	call := func(method, path string, body any) *httptest.ResponseRecorder {
		raw, _ := json.Marshal(body)
		r := httptest.NewRequest(method, path, bytes.NewReader(raw))
		r.Header.Set("Origin", a.origin)
		r.AddCookie(&http.Cookie{Name: "gacks_session", Value: "task-session"})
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
	w := call("GET", "/task-assignees", nil)
	expect(w, 200)
	if !strings.Contains(w.Body.String(), invited) || strings.Contains(w.Body.String(), disabled) || strings.Contains(w.Body.String(), "password") {
		t.Fatal("incorrect assignee directory")
	}
	w = call("POST", "/crm/records", sampleLead())
	expect(w, 201)
	lead := idOf(w)
	input := taskInput{Title: "Prepare proposal", Description: "Gather the brief", RecordID: lead, Status: "pending", Priority: "high", DueDate: "2020-01-01", AssigneeIDs: []string{member, invited}}
	w = call("POST", "/tasks", input)
	expect(w, 201)
	taskID := idOf(w)
	w = call("GET", "/tasks/"+taskID, nil)
	expect(w, 200)
	if !strings.Contains(w.Body.String(), invited) {
		t.Fatal("assignment missing")
	}
	expect(call("GET", "/tasks?assignee=bad", nil), 400)
	expect(call("GET", "/tasks/not-a-uuid", nil), 400)
	w = call("GET", "/tasks?assignee="+invited+"&overdue=true&priority=high", nil)
	expect(w, 200)
	if !strings.Contains(w.Body.String(), taskID) {
		t.Fatal("filters omitted task")
	}
	w = call("GET", "/tasks?assignee=unassigned", nil)
	expect(w, 200)
	if strings.Contains(w.Body.String(), taskID) {
		t.Fatal("assigned task listed as unassigned")
	}
	// Linked work remains visible after conversion, from either profile.
	w = call("POST", "/crm/records/"+lead+"/convert", nil)
	expect(w, 201)
	client := idOf(w)
	for _, id := range []string{lead, client} {
		w = call("GET", "/tasks?record_id="+id, nil)
		expect(w, 200)
		if !strings.Contains(w.Body.String(), taskID) {
			t.Fatal("conversion hid task")
		}
	}
	mustExec(`INSERT INTO quotations(record_id) VALUES($1)`, lead)
	mustExec(`INSERT INTO invoices(record_id) VALUES($1)`, client)
	for _, id := range []string{lead, client} {
		w = call("GET", "/crm/records/"+id+"/related", nil)
		expect(w, 200)
		if !strings.Contains(w.Body.String(), "QUO-") || !strings.Contains(w.Body.String(), "INV-") {
			t.Fatal("related documents missing")
		}
	}
	// Disabling an existing assignee preserves history, but blocks new assignment.
	mustExec("UPDATE admins SET disabled=true WHERE id=$1", invited)
	input.Version = 1
	input.Status = "in_progress"
	expect(call("POST", "/tasks/"+taskID, input), 200)
	expect(call("POST", "/tasks/"+taskID, input), 409)
	input.Version = 2
	input.AssigneeIDs = []string{disabled}
	expect(call("POST", "/tasks/"+taskID, input), 400)
	input.AssigneeIDs = []string{member, member}
	expect(call("POST", "/tasks/"+taskID, input), 400)
	// Two competing kanban changes cannot silently overwrite each other.
	input.AssigneeIDs = []string{member}
	input.Status = "done"
	responses := make(chan *httptest.ResponseRecorder, 2)
	for i := 0; i < 2; i++ {
		go func() { responses <- call("POST", "/tasks/"+taskID, input) }()
	}
	codes := map[int]int{}
	for i := 0; i < 2; i++ {
		codes[(<-responses).Code]++
	}
	if codes[200] != 1 || codes[409] != 1 {
		t.Fatalf("lost update: %v", codes)
	}
	w = call("GET", "/tasks?overdue=true", nil)
	expect(w, 200)
	if strings.Contains(w.Body.String(), taskID) {
		t.Fatal("completed task considered overdue")
	}
	// Remove contact and all assignees; the global module retains the task.
	input.Version = 3
	input.RecordID = ""
	input.AssigneeIDs = nil
	expect(call("POST", "/tasks/"+taskID, input), 200)
	w = call("GET", "/tasks?record_id="+client, nil)
	expect(w, 200)
	if strings.Contains(w.Body.String(), taskID) {
		t.Fatal("removed link remained")
	}
	w = call("GET", "/tasks?assignee=unassigned", nil)
	expect(w, 200)
	if !strings.Contains(w.Body.String(), taskID) {
		t.Fatal("unassigned task missing")
	}
	input.RecordID = "12345678-1234-1234-1234-123456789abc"
	expect(call("POST", "/tasks", input), 400)
	mustExec(`INSERT INTO tasks(title,created_by,updated_by) SELECT 'Page task '||n,'member@example.com','member@example.com' FROM generate_series(1,55) n`)
	var page struct {
		Tasks []json.RawMessage `json:"tasks"`
		Total int               `json:"total"`
	}
	w = call("GET", "/tasks", nil)
	expect(w, 200)
	_ = json.Unmarshal(w.Body.Bytes(), &page)
	if len(page.Tasks) != 50 || page.Total != 56 {
		t.Fatal("incorrect first page")
	}
	w = call("GET", "/tasks?page=2", nil)
	expect(w, 200)
	_ = json.Unmarshal(w.Body.Bytes(), &page)
	if len(page.Tasks) != 6 {
		t.Fatal("incorrect second page")
	}
	var count int
	_ = db.QueryRow(ctx, "SELECT count(*) FROM crm_activities WHERE record_id=$1 AND link=$2", lead, "/dashboard/tasks?task="+taskID).Scan(&count)
	if count < 3 {
		t.Fatal("task changes missing from contact history")
	}
}
