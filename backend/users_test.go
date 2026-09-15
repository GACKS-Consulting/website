package main

import (
	"bytes"
	"context"
	"encoding/json"
	"errors"
	"fmt"
	"net/http"
	"net/http/httptest"
	"net/url"
	"os"
	"strings"
	"testing"
	"time"

	"github.com/jackc/pgx/v5"
	"github.com/jackc/pgx/v5/pgxpool"
)

func TestUsersValidationAndGates(t *testing.T) {
	t.Setenv("SMTP_HOST", "")
	if err := sendUserInvite(context.Background(), "test@example.com", "Test", "https://example.com/set-password"); err == nil {
		t.Fatal("missing SMTP configuration reported success")
	}
	for _, email := range []string{"bad", "A <a@example.com>", "a@example.com\r\nBcc: other@example.com"} {
		in := userInput{Name: "Test", Email: email, Role: "member"}
		if in.validate(true) == "" {
			t.Fatalf("accepted %q", email)
		}
	}
	a := &app{origin: "http://localhost:3001"}
	for _, tc := range []struct {
		method, path, origin, body string
		want                       int
	}{
		{"GET", "/users", "", "", 401}, {"POST", "/users", a.origin, `{}`, 401},
		{"POST", "/users/123/invite", a.origin, `{}`, 401}, {"POST", "/users/123", a.origin, `{}`, 401},
		{"POST", "/auth/set-password", "https://evil.example", `{}`, 403},
		{"POST", "/auth/set-password", a.origin, `{"token":"bad","password":"long-password"}`, 400},
	} {
		r := httptest.NewRequest(tc.method, tc.path, strings.NewReader(tc.body))
		r.Header.Set("Origin", tc.origin)
		w := httptest.NewRecorder()
		a.routes().ServeHTTP(w, r)
		if w.Code != tc.want {
			t.Fatalf("%s %s: %d", tc.method, tc.path, w.Code)
		}
	}
}

// Run against PostgreSQL with USERS_TEST_DATABASE_URL. All data stays in a
// uniquely named temporary schema; no existing account is read or changed.
func TestUsersDatabaseWorkflow(t *testing.T) {
	dsn := os.Getenv("USERS_TEST_DATABASE_URL")
	if dsn == "" {
		t.Skip("USERS_TEST_DATABASE_URL not configured")
	}
	ctx := context.Background()
	root, err := pgxpool.New(ctx, dsn)
	if err != nil {
		t.Fatal(err)
	}
	defer root.Close()
	schemaName := fmt.Sprintf("users_test_%d", time.Now().UnixNano())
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
	// Start with the pre-module schema to exercise additive migration and legacy accounts.
	_, err = db.Exec(ctx, `CREATE TABLE admins(email text PRIMARY KEY,password_hash text NOT NULL); INSERT INTO admins VALUES('legacy','unused');`)
	if err != nil {
		t.Fatal(err)
	}
	for i := 0; i < 2; i++ {
		if _, err = db.Exec(ctx, schema); err != nil {
			t.Fatal(err)
		}
	}
	_, err = db.Exec(ctx, `INSERT INTO sessions VALUES($1,'legacy',now()+interval '1 hour')`, digest("admin-session"))
	if err != nil {
		t.Fatal(err)
	}
	var inviteLink string
	sendFails := false
	a := &app{db: db, origin: "http://localhost:3001", sendInvite: func(ctx context.Context, to, name, link string) error {
		if sendFails {
			return errors.New("test mail failure")
		}
		inviteLink = link
		return nil
	}}
	call := func(method, path, session string, body any) *httptest.ResponseRecorder {
		raw, _ := json.Marshal(body)
		r := httptest.NewRequest(method, path, bytes.NewReader(raw))
		r.Header.Set("Origin", a.origin)
		if session != "" {
			r.AddCookie(&http.Cookie{Name: "gacks_session", Value: session})
		}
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
	input := userInput{Name: "Invited Member", Email: "member@example.com", Role: "member"}
	w := call("POST", "/users", "admin-session", input)
	expect(w, 201)
	var result struct {
		ID string `json:"id"`
	}
	if err = json.Unmarshal(w.Body.Bytes(), &result); err != nil {
		t.Fatal(err)
	}
	if inviteLink == "" {
		t.Fatal("no invitation")
	}
	parsed, _ := url.Parse(inviteLink)
	values, _ := url.ParseQuery(parsed.Fragment)
	token := values.Get("token")
	var stored string
	if err = db.QueryRow(ctx, "SELECT invite_token_hash FROM admins WHERE id=$1", result.ID).Scan(&stored); err != nil {
		t.Fatal(err)
	}
	if stored != digest(token) || stored == token {
		t.Fatal("token not hashed")
	}
	expect(call("POST", "/users", "admin-session", input), 409)
	expect(call("POST", "/auth/login", "", map[string]string{"email": input.Email, "password": ""}), 401)
	passwordBody := map[string]string{"token": token, "password": "A long test password"}
	expect(call("POST", "/auth/set-password", "", passwordBody), 200)
	expect(call("POST", "/auth/set-password", "", passwordBody), 400)
	w = call("POST", "/auth/login", "", map[string]string{"email": input.Email, "password": passwordBody["password"]})
	expect(w, 200)
	cookies := w.Result().Cookies()
	if len(cookies) != 1 {
		t.Fatal("no session cookie")
	}
	memberSession := cookies[0].Value
	expect(call("GET", "/users", memberSession, nil), 403)
	expect(call("POST", "/users", memberSession, input), 403)
	expect(call("POST", "/users/"+result.ID, memberSession, input), 403)
	expect(call("POST", "/users/"+result.ID+"/invite", memberSession, nil), 403)
	var lastLogin time.Time
	if err = db.QueryRow(ctx, "SELECT last_login_at FROM admins WHERE id=$1", result.ID).Scan(&lastLogin); err != nil {
		t.Fatal(err)
	}
	expect(call("POST", "/auth/login", "", map[string]string{"email": input.Email, "password": "wrong"}), 401)
	var after time.Time
	_ = db.QueryRow(ctx, "SELECT last_login_at FROM admins WHERE id=$1", result.ID).Scan(&after)
	if !after.Equal(lastLogin) {
		t.Fatal("failed login updated timestamp")
	}
	// A failed resend keeps an existing usable link; a successful resend supersedes it.
	_, err = db.Exec(ctx, "UPDATE admins SET invite_sent_at=now()-interval '2 minutes' WHERE id=$1", result.ID)
	if err != nil {
		t.Fatal(err)
	}
	expect(call("POST", "/users/"+result.ID+"/invite", "admin-session", nil), 200)
	parsed, _ = url.Parse(inviteLink)
	values, _ = url.ParseQuery(parsed.Fragment)
	newToken := values.Get("token")
	expect(call("POST", "/users/"+result.ID+"/invite", "admin-session", nil), 429)
	_, _ = db.Exec(ctx, "UPDATE admins SET invite_sent_at=now()-interval '2 minutes' WHERE id=$1", result.ID)
	sendFails = true
	expect(call("POST", "/users/"+result.ID+"/invite", "admin-session", nil), 502)
	sendFails = false
	_ = db.QueryRow(ctx, "SELECT invite_token_hash FROM admins WHERE id=$1", result.ID).Scan(&stored)
	if stored != digest(newToken) {
		t.Fatal("failed send invalidated previous link")
	}
	// Single use remains true under concurrent acceptance.
	results := make(chan *httptest.ResponseRecorder, 2)
	for i := 0; i < 2; i++ {
		go func() {
			results <- call("POST", "/auth/set-password", "", map[string]string{"token": newToken, "password": "Another long password"})
		}()
	}
	codes := map[int]int{}
	for i := 0; i < 2; i++ {
		codes[(<-results).Code]++
	}
	if codes[200] != 1 || codes[400] != 1 {
		t.Fatalf("token replay: %v", codes)
	}
	expect(call("GET", "/auth/session", memberSession, nil), 401)
	// Expired invitations cannot change a password.
	_, _ = db.Exec(ctx, "UPDATE admins SET invite_token_hash=$2,invite_expires_at=now()-interval '1 minute' WHERE id=$1", result.ID, digest(token))
	expect(call("POST", "/auth/set-password", "", passwordBody), 400)
	// Disable blocks both existing sessions and new authentication.
	w = call("POST", "/auth/login", "", map[string]string{"email": input.Email, "password": "Another long password"})
	expect(w, 200)
	memberSession = w.Result().Cookies()[0].Value
	input.Disabled = true
	expect(call("POST", "/users/"+result.ID, "admin-session", input), 200)
	expect(call("GET", "/auth/session", memberSession, nil), 401)
	expect(call("POST", "/auth/login", "", map[string]string{"email": input.Email, "password": "Another long password"}), 401)
	expect(call("POST", "/users/"+result.ID+"/invite", "admin-session", nil), 404)
	var adminID string
	_ = db.QueryRow(ctx, "SELECT id::text FROM admins WHERE email='legacy'").Scan(&adminID)
	expect(call("POST", "/users/"+adminID, "admin-session", userInput{Name: "Legacy", Email: "legacy", Role: "member"}), 400)
	// Failed delivery after creation stays visible and the account cannot log in.
	sendFails = true
	input.Email = "failed@example.com"
	input.Disabled = false
	w = call("POST", "/users", "admin-session", input)
	expect(w, 201)
	if !strings.Contains(w.Body.String(), "not sent") {
		t.Fatal("mail failure hidden")
	}
	w = call("GET", "/users", "admin-session", nil)
	expect(w, 200)
	if strings.Contains(w.Body.String(), "password_hash") || strings.Contains(w.Body.String(), "invite_token_hash") {
		t.Fatal("secrets exposed")
	}
	// Manually provisioned accounts work even when SMTP is unavailable.
	input.Email = "manual@example.com"
	input.Password = "A manual test password"
	w = call("POST", "/users", "admin-session", input)
	expect(w, 201)
	if strings.Contains(w.Body.String(), "not sent") {
		t.Fatal("manual account attempted email delivery")
	}
	expect(call("POST", "/auth/login", "", map[string]string{"email": input.Email, "password": input.Password}), 200)
}
