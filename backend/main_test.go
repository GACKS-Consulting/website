package main

import (
	"net/http/httptest"
	"strings"
	"testing"
)

func TestEventValidation(t *testing.T) {
	base := event{ID: "12345678-1234-1234-1234-123456789abc", Visitor: "12345678-1234-1234-1234-123456789abc", Session: "12345678-1234-1234-1234-123456789abc", Kind: "page_view", Path: "/"}
	if !valid(base) {
		t.Fatal("valid event rejected")
	}
	for _, change := range []func(*event){func(e *event) { e.Visitor = "bad" }, func(e *event) { e.Kind = "admin" }, func(e *event) { e.Path = "/contact?email=private" }, func(e *event) { e.Seconds = 99 }, func(e *event) { e.Label = strings.Repeat("x", 121) }, func(e *event) { e.Seconds = 1 }} {
		e := base
		change(&e)
		if valid(e) {
			t.Fatalf("accepted invalid event: %+v", e)
		}
	}
	base.Kind = "engagement"
	base.Seconds = 10
	if !valid(base) {
		t.Fatal("engagement rejected")
	}
}
func TestAccessGates(t *testing.T) {
	a := &app{key: strings.Repeat("k", 32), origin: "http://localhost:3001"}
	for _, tc := range []struct {
		method, path, origin string
		want                 int
	}{{"GET", "/analytics", "", 401}, {"GET", "/visitors/123", "", 401}, {"POST", "/events", "", 403}, {"POST", "/auth/login", "https://evil.example", 403}, {"POST", "/auth/logout", "", 403}} {
		r := httptest.NewRequest(tc.method, tc.path, nil)
		r.Header.Set("Origin", tc.origin)
		w := httptest.NewRecorder()
		a.routes().ServeHTTP(w, r)
		if w.Code != tc.want {
			t.Fatalf("%s: got %d want %d", tc.path, w.Code, tc.want)
		}
	}
}
