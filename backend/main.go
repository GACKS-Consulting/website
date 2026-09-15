package main

import (
	"context"
	"crypto/rand"
	"crypto/sha256"
	"crypto/subtle"
	_ "embed"
	"encoding/hex"
	"encoding/json"
	"fmt"
	"log"
	"math"
	"net/http"
	"os"
	"os/signal"
	"regexp"
	"strconv"
	"strings"
	"sync"
	"time"

	"github.com/jackc/pgx/v5/pgxpool"
	"github.com/joho/godotenv"
	"golang.org/x/crypto/bcrypt"
)

type authContextKey struct{}

//go:embed schema.sql
var schema string

type app struct {
	db          *pgxpool.Pool
	key, origin string
	secure      bool
	mu          sync.Mutex
	attempts    int
	reset       time.Time
	sendInvite  func(context.Context, string, string, string) error
}
type event struct {
	ID      string  `json:"id"`
	Visitor string  `json:"visitor_id"`
	Session string  `json:"session_id"`
	Kind    string  `json:"kind"`
	Path    string  `json:"path"`
	Label   string  `json:"label"`
	Seconds float64 `json:"seconds"`
	Source  string  `json:"source"`
	Country string  `json:"country"`
	Device  string  `json:"device"`
}

var uuid = regexp.MustCompile(`^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$`)

func valid(e event) bool {
	return uuid.MatchString(e.ID) && uuid.MatchString(e.Visitor) && uuid.MatchString(e.Session) && strings.HasPrefix(e.Path, "/") && !strings.ContainsAny(e.Path, "?#") && len(e.Path) <= 500 && len(e.Label) <= 120 && len(e.Source) <= 120 && len(e.Country) <= 2 && len(e.Device) <= 20 && !math.IsNaN(e.Seconds) && !math.IsInf(e.Seconds, 0) && e.Seconds >= 0 && e.Seconds <= 30 && (e.Kind == "page_view" || e.Kind == "click" || e.Kind == "section_view" || e.Kind == "engagement") && (e.Kind == "engagement" || e.Seconds == 0)
}
func respond(w http.ResponseWriter, status int, v any) {
	w.Header().Set("Content-Type", "application/json")
	w.Header().Set("Cache-Control", "no-store")
	w.WriteHeader(status)
	json.NewEncoder(w).Encode(v)
}
func fail(w http.ResponseWriter, status int, msg string) {
	respond(w, status, map[string]string{"error": msg})
}
func digest(s string) string { h := sha256.Sum256([]byte(s)); return hex.EncodeToString(h[:]) }
func decode(w http.ResponseWriter, r *http.Request, v any) error {
	r.Body = http.MaxBytesReader(w, r.Body, 32768)
	d := json.NewDecoder(r.Body)
	d.DisallowUnknownFields()
	return d.Decode(v)
}
func (a *app) auth(next http.HandlerFunc) http.HandlerFunc {
	return func(w http.ResponseWriter, r *http.Request) {
		c, err := r.Cookie("gacks_session")
		if err != nil {
			fail(w, 401, "Sign in to continue")
			return
		}
		var email string
		err = a.db.QueryRow(r.Context(), "SELECT s.email FROM sessions s JOIN admins a ON a.email=s.email WHERE token_hash=$1 AND expires_at>now() AND NOT a.disabled", digest(c.Value)).Scan(&email)
		if err != nil {
			fail(w, 401, "Session expired")
			return
		}
		next(w, r.WithContext(context.WithValue(r.Context(), authContextKey{}, email)))
	}
}
func (a *app) login(w http.ResponseWriter, r *http.Request) {
	a.mu.Lock()
	if time.Now().After(a.reset) {
		a.attempts = 0
		a.reset = time.Now().Add(time.Minute)
	}
	a.attempts++
	blocked := a.attempts > 20
	a.mu.Unlock()
	if blocked {
		fail(w, 429, "Too many attempts. Try again in a minute.")
		return
	}
	var in struct {
		Email    string `json:"email"`
		Password string `json:"password"`
	}
	if decode(w, r, &in) != nil || len(in.Password) > 72 {
		fail(w, 400, "Invalid credentials")
		return
	}
	var hash string
	err := a.db.QueryRow(r.Context(), "SELECT password_hash FROM admins WHERE email=$1 AND NOT disabled", strings.ToLower(strings.TrimSpace(in.Email))).Scan(&hash)
	if err != nil {
		hash = "$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lhWy"
	}
	match := bcrypt.CompareHashAndPassword([]byte(hash), []byte(in.Password))
	if err != nil || match != nil {
		fail(w, 401, "Email or password is incorrect")
		return
	}
	raw := make([]byte, 32)
	if _, err = rand.Read(raw); err != nil {
		fail(w, 500, "Could not create session")
		return
	}
	token := hex.EncodeToString(raw)
	// The password predicate prevents a concurrent reset or disable from issuing a session.
	result, err := a.db.Exec(r.Context(), `WITH logged_in AS (
	 UPDATE admins SET last_login_at=now() WHERE email=$2 AND password_hash=$3 AND NOT disabled RETURNING email
	) INSERT INTO sessions(token_hash,email,expires_at) SELECT $1,email,now()+interval '12 hours' FROM logged_in`, digest(token), strings.ToLower(strings.TrimSpace(in.Email)), hash)
	if err != nil {
		fail(w, 500, "Could not create session")
		return
	}
	if result.RowsAffected() != 1 {
		fail(w, 401, "Account changed. Please sign in again.")
		return
	}
	http.SetCookie(w, &http.Cookie{Name: "gacks_session", Value: token, Path: "/", HttpOnly: true, Secure: a.secure, SameSite: http.SameSiteStrictMode, MaxAge: 43200})
	respond(w, 200, map[string]bool{"ok": true})
}
func (a *app) logout(w http.ResponseWriter, r *http.Request) {
	c, err := r.Cookie("gacks_session")
	if err == nil {
		if _, err = a.db.Exec(r.Context(), "DELETE FROM sessions WHERE token_hash=$1", digest(c.Value)); err != nil {
			fail(w, 500, "Could not sign out")
			return
		}
	}
	http.SetCookie(w, &http.Cookie{Name: "gacks_session", Value: "", Path: "/", HttpOnly: true, Secure: a.secure, SameSite: http.SameSiteStrictMode, MaxAge: -1})
	respond(w, 200, map[string]bool{"ok": true})
}
func (a *app) ingest(w http.ResponseWriter, r *http.Request) {
	if subtle.ConstantTimeCompare([]byte(r.Header.Get("X-Ingest-Key")), []byte(a.key)) != 1 {
		fail(w, 403, "Forbidden")
		return
	}
	var in struct {
		Events []event `json:"events"`
	}
	if decode(w, r, &in) != nil || len(in.Events) == 0 || len(in.Events) > 40 {
		fail(w, 400, "Invalid batch")
		return
	}
	for _, e := range in.Events {
		if !valid(e) {
			fail(w, 400, "Invalid event")
			return
		}
	}
	tx, err := a.db.Begin(r.Context())
	if err != nil {
		fail(w, 503, "Storage unavailable")
		return
	}
	defer tx.Rollback(r.Context())
	for _, e := range in.Events {
		_, err = tx.Exec(r.Context(), "INSERT INTO events(id,visitor_id,session_id,kind,path,label,seconds,source,country,device) VALUES($1,$2,$3,$4,$5,$6,$7,$8,$9,$10) ON CONFLICT(id) DO NOTHING", e.ID, e.Visitor, e.Session, e.Kind, e.Path, e.Label, e.Seconds, e.Source, e.Country, e.Device)
		if err != nil {
			fail(w, 503, "Storage unavailable")
			return
		}
	}
	if tx.Commit(r.Context()) != nil {
		fail(w, 503, "Storage unavailable")
		return
	}
	respond(w, 202, map[string]bool{"ok": true})
}
func (a *app) report(w http.ResponseWriter, r *http.Request) {
	days, _ := strconv.Atoi(r.URL.Query().Get("days"))
	if days != 7 && days != 30 && days != 90 {
		days = 30
	}
	since := time.Now().UTC().Truncate(24*time.Hour).AddDate(0, 0, -days+1)
	out := map[string]any{"days": days, "generated_at": time.Now().UTC()}
	queries := map[string]string{
		"totals":    `SELECT count(DISTINCT visitor_id) visitors,count(DISTINCT session_id) sessions,count(*) FILTER(WHERE kind='page_view') page_views,count(*) FILTER(WHERE kind='click') clicks,count(*) FILTER(WHERE kind='section_view') section_views,coalesce(sum(seconds),0) seconds FROM events WHERE created_at >= $1`,
		"series":    `SELECT d::date::text date,count(DISTINCT e.visitor_id) visitors,count(e.id) FILTER(WHERE kind='page_view') page_views FROM generate_series($1::timestamptz,date_trunc('day',now()),interval '1 day') d LEFT JOIN events e ON e.created_at>=d AND e.created_at<d+interval '1 day' GROUP BY d ORDER BY d`,
		"pages":     `SELECT path label,count(*) FILTER(WHERE kind='page_view') views,count(DISTINCT visitor_id) visitors,coalesce(sum(seconds),0) seconds FROM events WHERE created_at >= $1 GROUP BY path ORDER BY views DESC LIMIT 50`,
		"sources":   `SELECT coalesce(nullif(source,''),'Direct') label,count(DISTINCT visitor_id) visitors FROM events WHERE created_at >= $1 GROUP BY source ORDER BY visitors DESC LIMIT 50`,
		"countries": `SELECT coalesce(nullif(country,''),'Unknown') label,count(DISTINCT visitor_id) visitors FROM events WHERE created_at >= $1 GROUP BY country ORDER BY visitors DESC LIMIT 50`,
		"devices":   `SELECT device label,count(DISTINCT visitor_id) visitors FROM events WHERE created_at >= $1 GROUP BY device ORDER BY visitors DESC`,
		"clicks":    `SELECT label,path,count(*) views,count(DISTINCT visitor_id) visitors FROM events WHERE created_at >= $1 AND kind='click' GROUP BY label,path ORDER BY views DESC LIMIT 50`,
		"sections":  `SELECT label,path,count(*) views,count(DISTINCT visitor_id) visitors FROM events WHERE created_at >= $1 AND kind='section_view' GROUP BY label,path ORDER BY views DESC LIMIT 50`,
		"visitors":  `SELECT visitor_id::text id,min(created_at) first_seen,max(created_at) last_seen,count(*) FILTER(WHERE kind='page_view') page_views,count(*) FILTER(WHERE kind='click') clicks,sum(seconds) seconds,(array_agg(country ORDER BY created_at DESC))[1] country,(array_agg(source ORDER BY created_at))[1] source,(array_agg(device ORDER BY created_at DESC))[1] device FROM events WHERE created_at >= $1 GROUP BY visitor_id ORDER BY last_seen DESC LIMIT 100`,
	}
	for key, q := range queries {
		rows, err := a.db.Query(r.Context(), q, since)
		if err != nil {
			log.Printf("report %s: %v", key, err)
			fail(w, 503, "Report unavailable")
			return
		}
		result := []map[string]any{}
		fields := rows.FieldDescriptions()
		for rows.Next() {
			values, err := rows.Values()
			if err != nil {
				rows.Close()
				fail(w, 503, "Report unavailable")
				return
			}
			item := map[string]any{}
			for i, f := range fields {
				item[f.Name] = values[i]
			}
			result = append(result, item)
		}
		err = rows.Err()
		rows.Close()
		if err != nil {
			fail(w, 503, "Report unavailable")
			return
		}
		out[key] = result
	}
	respond(w, 200, out)
}
func (a *app) journey(w http.ResponseWriter, r *http.Request) {
	id := r.PathValue("id")
	if !uuid.MatchString(id) {
		fail(w, 400, "Invalid visitor")
		return
	}
	rows, err := a.db.Query(r.Context(), "SELECT kind,path,label,seconds,created_at FROM events WHERE visitor_id=$1 ORDER BY created_at DESC LIMIT 500", id)
	if err != nil {
		fail(w, 503, "Journey unavailable")
		return
	}
	defer rows.Close()
	result := []map[string]any{}
	for rows.Next() {
		var kind, path, label string
		var seconds float64
		var at time.Time
		if rows.Scan(&kind, &path, &label, &seconds, &at) != nil {
			fail(w, 503, "Journey unavailable")
			return
		}
		result = append(result, map[string]any{"kind": kind, "path": path, "label": label, "seconds": seconds, "at": at})
	}
	if rows.Err() != nil {
		fail(w, 503, "Journey unavailable")
		return
	}
	respond(w, 200, result)
}
func (a *app) routes() http.Handler {
	mux := http.NewServeMux()
	a.crmRoutes(mux)
	a.userRoutes(mux)
	a.taskRoutes(mux)
	a.noteRoutes(mux)
	a.paymentRoutes(mux)
	a.financeRoutes(mux)
	a.budgetRoutes(mux)
	a.projectRoutes(mux)
	mux.HandleFunc("GET /dashboard", a.auth(a.dashboard))
	a.quotationsRoutes(mux)
	a.invoicesRoutes(mux)
	mux.HandleFunc("POST /auth/login", a.login)
	mux.HandleFunc("POST /auth/logout", a.logout)
	mux.HandleFunc("GET /auth/session", a.auth(func(w http.ResponseWriter, r *http.Request) { respond(w, 200, map[string]bool{"ok": true}) }))
	mux.HandleFunc("POST /events", a.ingest)
	mux.HandleFunc("GET /analytics", a.auth(a.report))
	mux.HandleFunc("GET /visitors/{id}", a.auth(a.journey))
	mux.HandleFunc("GET /health", func(w http.ResponseWriter, r *http.Request) {
		if a.db.Ping(r.Context()) != nil {
			fail(w, 503, "Database unavailable")
			return
		}
		respond(w, 200, map[string]bool{"ok": true})
	})
	return http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		w.Header().Set("X-Content-Type-Options", "nosniff")
		if r.Method == "POST" && r.URL.Path != "/events" && r.Header.Get("Origin") != a.origin {
			fail(w, 403, "Invalid origin")
			return
		}
		mux.ServeHTTP(w, r)
	})
}
func main() {
	_ = godotenv.Load()
	ctx, stop := signal.NotifyContext(context.Background(), os.Interrupt)
	defer stop()
	key := os.Getenv("ANALYTICS_INGEST_KEY")
	origin := os.Getenv("BACKOFFICE_ORIGIN")
	if len(key) < 32 || origin == "" {
		log.Fatal("Set ANALYTICS_INGEST_KEY (32+ characters) and BACKOFFICE_ORIGIN")
	}
	poolConfig, err := pgxpool.ParseConfig(os.Getenv("DATABASE_URL"))
	if err != nil {
		log.Fatal(err)
	}
	poolConfig.ConnConfig.RuntimeParams["timezone"] = "UTC"
	db, err := pgxpool.NewWithConfig(ctx, poolConfig)
	if err != nil {
		log.Fatal(err)
	}
	defer db.Close()
	if _, err = db.Exec(ctx, schema); err != nil {
		log.Fatal(err)
	}
	email := strings.ToLower(strings.TrimSpace(os.Getenv("ADMIN_EMAIL")))
	password := os.Getenv("ADMIN_PASSWORD")
	var count int
	if err = db.QueryRow(ctx, "SELECT count(*) FROM admins").Scan(&count); err != nil {
		log.Fatal(err)
	}
	if count == 0 {
		if email == "" || len(password) < 12 || len(password) > 72 {
			log.Fatal("First startup requires ADMIN_EMAIL and ADMIN_PASSWORD (12–72 bytes)")
		}
		hash, err := bcrypt.GenerateFromPassword([]byte(password), 12)
		if err != nil {
			log.Fatal(err)
		}
		if _, err = db.Exec(ctx, "INSERT INTO admins(email,password_hash) VALUES($1,$2)", email, string(hash)); err != nil {
			log.Fatal(err)
		}
	}
	a := &app{db: db, key: key, origin: origin, secure: os.Getenv("COOKIE_SECURE") == "true"}
	port := os.Getenv("PORT")
	if port == "" {
		port = "8080"
	}
	srv := &http.Server{Addr: ":" + port, Handler: a.routes(), ReadHeaderTimeout: 5 * time.Second, ReadTimeout: 15 * time.Second, WriteTimeout: 30 * time.Second, IdleTimeout: 60 * time.Second}
	go func() {
		<-ctx.Done()
		c, cancel := context.WithTimeout(context.Background(), 10*time.Second)
		defer cancel()
		srv.Shutdown(c)
	}()
	fmt.Printf("GACKS API listening on :%s\n", port)
	if err = srv.ListenAndServe(); err != nil && err != http.ErrServerClosed {
		log.Fatal(err)
	}
}
