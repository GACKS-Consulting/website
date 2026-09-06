package main

import (
	"encoding/json"
	"errors"
	"fmt"
	"log"
	"net/http"
	"net/mail"
	"net/url"
	"regexp"
	"strconv"
	"strings"
	"time"

	"github.com/jackc/pgx/v5"
)

type crmInput struct {
	Kind         string `json:"kind"`
	Name         string `json:"name"`
	Company      string `json:"company"`
	Phone        string `json:"phone"`
	Email        string `json:"email"`
	Source       string `json:"source"`
	Campaign     string `json:"campaign"`
	Interest     string `json:"interest"`
	ValueMinor   int64  `json:"value_minor"`
	Currency     string `json:"currency"`
	Stage        string `json:"stage"`
	LostReason   string `json:"lost_reason"`
	NextFollowUp string `json:"next_follow_up"`
	Notes        string `json:"notes"`
	Version      int    `json:"version"`
}

var currencies = map[string]bool{"MUR": true, "USD": true, "EUR": true, "GBP": true, "AED": true}
var stages = map[string]bool{"new": true, "contacted": true, "call": true, "proposal": true, "won": true, "lost": true}
var phonePattern = regexp.MustCompile(`^[+0-9 ()-]{5,40}$`)

func (in *crmInput) validate() error {
	in.Name = strings.TrimSpace(in.Name)
	in.Email = strings.TrimSpace(in.Email)
	in.Phone = strings.TrimSpace(in.Phone)
	in.LostReason = strings.TrimSpace(in.LostReason)
	if in.Kind != "lead" && in.Kind != "client" {
		return errors.New("Invalid record type")
	}
	if in.Name == "" || len(in.Name) > 160 {
		return errors.New("Enter a name of up to 160 characters")
	}
	if in.Phone == "" && in.Email == "" {
		return errors.New("Add a phone number or email address")
	}
	if in.Phone != "" && !phonePattern.MatchString(in.Phone) {
		return errors.New("Enter a valid phone number, including country code")
	}
	if in.Email != "" {
		address, err := mail.ParseAddress(in.Email)
		if err != nil || address.Address != in.Email || len(in.Email) > 254 {
			return errors.New("Enter a valid email address")
		}
	}
	if len(in.Company) > 160 || len(in.Source) > 100 || len(in.Campaign) > 200 || len(in.Interest) > 200 || len(in.Notes) > 5000 || len(in.LostReason) > 1000 {
		return errors.New("One or more fields are too long")
	}
	if in.ValueMinor < 0 || in.ValueMinor > 999999999999 || !currencies[in.Currency] {
		return errors.New("Enter a valid estimated value and currency")
	}
	if !stages[in.Stage] {
		return errors.New("Invalid pipeline stage")
	}
	if in.Kind == "client" && in.Stage != "won" {
		return errors.New("Clients must have won status")
	}
	if in.Stage == "lost" && in.LostReason == "" {
		return errors.New("Add a reason before marking this lead as failed")
	}
	if in.Stage != "lost" {
		in.LostReason = ""
	}
	if in.NextFollowUp != "" {
		if _, err := time.Parse("2006-01-02", in.NextFollowUp); err != nil {
			return errors.New("Enter a valid follow-up date")
		}
	}
	return nil
}
func actor(r *http.Request) string { s, _ := r.Context().Value(authContextKey{}).(string); return s }
func crmError(w http.ResponseWriter, err error) {
	if errors.Is(err, pgx.ErrNoRows) {
		fail(w, 404, "Record not found")
		return
	}
	log.Printf("CRM: %v", err)
	fail(w, 503, "CRM storage unavailable. Please try again.")
}
func (a *app) crmRoutes(mux *http.ServeMux) {
	mux.HandleFunc("GET /crm/records", a.auth(a.crmList))
	mux.HandleFunc("POST /crm/records", a.auth(a.crmCreate))
	mux.HandleFunc("GET /crm/records/{id}", a.auth(a.crmDetail))
	mux.HandleFunc("POST /crm/records/{id}", a.auth(a.crmUpdate))
	mux.HandleFunc("POST /crm/records/{id}/convert", a.auth(a.crmConvert))
	mux.HandleFunc("POST /crm/records/{id}/activities", a.auth(a.crmActivity))
}
func (a *app) crmList(w http.ResponseWriter, r *http.Request) {
	q := r.URL.Query()
	kind := q.Get("kind")
	stage := q.Get("stage")
	search := strings.TrimSpace(q.Get("q"))
	due := q.Get("due") == "true"
	if (kind != "lead" && kind != "client") || (stage != "" && !stages[stage]) || len(search) > 200 {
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
	args := []any{kind, stage, "%" + search + "%", due}
	where := ` WHERE r.kind=$1 AND ($2='' OR r.stage=$2) AND (r.name ILIKE $3 OR r.company ILIKE $3 OR r.email ILIKE $3 OR r.phone ILIKE $3 OR r.campaign ILIKE $3) AND (NOT $4 OR (r.next_follow_up<=CURRENT_DATE AND (r.kind='client' OR r.stage NOT IN ('won','lost'))))`
	var total int
	if err := a.db.QueryRow(r.Context(), "SELECT count(*) FROM crm_records r"+where, args...).Scan(&total); err != nil {
		crmError(w, err)
		return
	}
	rows, err := a.db.Query(r.Context(), "SELECT row_to_json(r) FROM crm_records r"+where+" ORDER BY r.updated_at DESC,r.id LIMIT 25 OFFSET $5", append(args, (page-1)*25)...)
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
	err = a.db.QueryRow(r.Context(), `SELECT json_build_object('total',count(*),'open',count(*) FILTER(WHERE stage NOT IN ('won','lost')),'won',count(*) FILTER(WHERE stage='won'),'lost',count(*) FILTER(WHERE stage='lost'),'due',count(*) FILTER(WHERE next_follow_up<=CURRENT_DATE AND (kind='client' OR stage NOT IN ('won','lost')))) FROM crm_records WHERE kind=$1`, kind).Scan(&summary)
	if err != nil {
		crmError(w, err)
		return
	}
	respond(w, 200, map[string]any{"records": records, "total": total, "page": page, "page_size": 25, "summary": summary})
}
func (a *app) crmCreate(w http.ResponseWriter, r *http.Request) {
	var in crmInput
	if decode(w, r, &in) != nil {
		fail(w, 400, "Invalid record")
		return
	}
	if err := in.validate(); err != nil {
		fail(w, 400, err.Error())
		return
	}
	if in.Kind == "lead" && in.Stage == "won" {
		fail(w, 400, "Convert a lead to create a client")
		return
	}
	tx, err := a.db.Begin(r.Context())
	if err != nil {
		crmError(w, err)
		return
	}
	defer tx.Rollback(r.Context())
	var id string
	err = tx.QueryRow(r.Context(), `INSERT INTO crm_records(kind,name,company,phone,email,source,campaign,interest,value_minor,currency,stage,lost_reason,next_follow_up,notes) VALUES($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,NULLIF($13,'')::date,$14) RETURNING id::text`, in.Kind, in.Name, in.Company, in.Phone, in.Email, in.Source, in.Campaign, in.Interest, in.ValueMinor, in.Currency, in.Stage, in.LostReason, in.NextFollowUp, in.Notes).Scan(&id)
	if err != nil {
		crmError(w, err)
		return
	}
	_, err = tx.Exec(r.Context(), "INSERT INTO crm_activities(record_id,kind,body,actor) VALUES($1,'created',$2,$3)", id, "Created "+in.Kind, actor(r))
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
func (a *app) crmDetail(w http.ResponseWriter, r *http.Request) {
	id := r.PathValue("id")
	if !uuid.MatchString(id) {
		fail(w, 400, "Invalid record ID")
		return
	}
	var record json.RawMessage
	err := a.db.QueryRow(r.Context(), `SELECT to_jsonb(r)||jsonb_build_object('client_id',(SELECT id::text FROM crm_records WHERE origin_lead_id=r.id)) FROM crm_records r WHERE r.id=$1`, id).Scan(&record)
	if err != nil {
		crmError(w, err)
		return
	}
	rows, err := a.db.Query(r.Context(), `SELECT row_to_json(a) FROM crm_activities a WHERE a.record_id=$1 OR a.record_id=(SELECT origin_lead_id FROM crm_records WHERE id=$1) ORDER BY a.created_at DESC,a.id LIMIT 500`, id)
	if err != nil {
		crmError(w, err)
		return
	}
	defer rows.Close()
	activities := []json.RawMessage{}
	for rows.Next() {
		var raw json.RawMessage
		if err = rows.Scan(&raw); err != nil {
			crmError(w, err)
			return
		}
		activities = append(activities, raw)
	}
	if rows.Err() != nil {
		crmError(w, rows.Err())
		return
	}
	respond(w, 200, map[string]any{"record": record, "activities": activities})
}
func (a *app) crmUpdate(w http.ResponseWriter, r *http.Request) {
	id := r.PathValue("id")
	if !uuid.MatchString(id) {
		fail(w, 400, "Invalid record ID")
		return
	}
	var in crmInput
	if decode(w, r, &in) != nil {
		fail(w, 400, "Invalid record")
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
	var kind, stage string
	var version int
	err = tx.QueryRow(r.Context(), "SELECT kind,stage,version FROM crm_records WHERE id=$1 FOR UPDATE", id).Scan(&kind, &stage, &version)
	if err != nil {
		crmError(w, err)
		return
	}
	if kind != in.Kind {
		fail(w, 400, "Record type cannot be changed")
		return
	}
	if version != in.Version {
		fail(w, 409, "This record changed. Reload it before saving.")
		return
	}
	if kind == "lead" && (stage == "won" || in.Stage == "won") {
		fail(w, 409, "Won leads are preserved. Edit the linked client instead.")
		return
	}
	_, err = tx.Exec(r.Context(), `UPDATE crm_records SET name=$2,company=$3,phone=$4,email=$5,source=$6,campaign=$7,interest=$8,value_minor=$9,currency=$10,stage=$11,lost_reason=$12,next_follow_up=NULLIF($13,'')::date,notes=$14,version=version+1,updated_at=now() WHERE id=$1`, id, in.Name, in.Company, in.Phone, in.Email, in.Source, in.Campaign, in.Interest, in.ValueMinor, in.Currency, in.Stage, in.LostReason, in.NextFollowUp, in.Notes)
	if err != nil {
		crmError(w, err)
		return
	}
	activityKind, body := "updated", "Updated contact details"
	if stage != in.Stage {
		activityKind = "stage"
		body = fmt.Sprintf("Stage changed from %s to %s", stage, in.Stage)
		if in.Stage == "lost" {
			body += ". Reason: " + in.LostReason
		}
	}
	_, err = tx.Exec(r.Context(), "INSERT INTO crm_activities(record_id,kind,body,actor) VALUES($1,$2,$3,$4)", id, activityKind, body, actor(r))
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
func (a *app) crmConvert(w http.ResponseWriter, r *http.Request) {
	id := r.PathValue("id")
	if !uuid.MatchString(id) {
		fail(w, 400, "Invalid record ID")
		return
	}
	tx, err := a.db.Begin(r.Context())
	if err != nil {
		crmError(w, err)
		return
	}
	defer tx.Rollback(r.Context())
	var kind, stage string
	err = tx.QueryRow(r.Context(), "SELECT kind,stage FROM crm_records WHERE id=$1 FOR UPDATE", id).Scan(&kind, &stage)
	if err != nil {
		crmError(w, err)
		return
	}
	if kind != "lead" {
		fail(w, 400, "Only leads can be converted")
		return
	}
	var clientID string
	err = tx.QueryRow(r.Context(), "SELECT id::text FROM crm_records WHERE origin_lead_id=$1", id).Scan(&clientID)
	if err == nil {
		respond(w, 200, map[string]string{"id": clientID})
		return
	}
	if !errors.Is(err, pgx.ErrNoRows) {
		crmError(w, err)
		return
	}
	if stage == "lost" {
		fail(w, 409, "Reopen this failed lead before converting it")
		return
	}
	err = tx.QueryRow(r.Context(), `INSERT INTO crm_records(kind,name,company,phone,email,source,campaign,interest,value_minor,currency,stage,notes,origin_lead_id) SELECT 'client',name,company,phone,email,source,campaign,interest,value_minor,currency,'won',notes,id FROM crm_records WHERE id=$1 RETURNING id::text`, id).Scan(&clientID)
	if err != nil {
		crmError(w, err)
		return
	}
	_, err = tx.Exec(r.Context(), "UPDATE crm_records SET stage='won',next_follow_up=NULL,version=version+1,updated_at=now() WHERE id=$1", id)
	if err != nil {
		crmError(w, err)
		return
	}
	_, err = tx.Exec(r.Context(), "INSERT INTO crm_activities(record_id,kind,body,actor) VALUES($1,'converted','Lead won and converted to a client',$3),($2,'created','Client created from lead; previous history retained',$3)", id, clientID, actor(r))
	if err != nil {
		crmError(w, err)
		return
	}
	if err = tx.Commit(r.Context()); err != nil {
		crmError(w, err)
		return
	}
	respond(w, 201, map[string]string{"id": clientID})
}
func (a *app) crmActivity(w http.ResponseWriter, r *http.Request) {
	id := r.PathValue("id")
	if !uuid.MatchString(id) {
		fail(w, 400, "Invalid record ID")
		return
	}
	var in struct {
		Kind string `json:"kind"`
		Body string `json:"body"`
		Link string `json:"link"`
	}
	if decode(w, r, &in) != nil {
		fail(w, 400, "Invalid activity")
		return
	}
	in.Body = strings.TrimSpace(in.Body)
	if (in.Kind != "note" && in.Kind != "call" && in.Kind != "whatsapp" && in.Kind != "proposal") || in.Body == "" || len(in.Body) > 5000 || len(in.Link) > 2000 {
		fail(w, 400, "Add activity details of up to 5000 characters")
		return
	}
	if in.Link != "" {
		u, err := url.Parse(in.Link)
		if err != nil || (u.Scheme != "http" && u.Scheme != "https") || u.Host == "" || u.User != nil {
			fail(w, 400, "Use a valid HTTP or HTTPS link")
			return
		}
	}
	tx, err := a.db.Begin(r.Context())
	if err != nil {
		crmError(w, err)
		return
	}
	defer tx.Rollback(r.Context())
	var exists string
	if err = tx.QueryRow(r.Context(), "SELECT id::text FROM crm_records WHERE id=$1 FOR UPDATE", id).Scan(&exists); err != nil {
		crmError(w, err)
		return
	}
	_, err = tx.Exec(r.Context(), "INSERT INTO crm_activities(record_id,kind,body,link,actor) VALUES($1,$2,$3,$4,$5)", id, in.Kind, in.Body, in.Link, actor(r))
	if err != nil {
		crmError(w, err)
		return
	}
	_, err = tx.Exec(r.Context(), "UPDATE crm_records SET updated_at=now() WHERE id=$1", id)
	if err != nil {
		crmError(w, err)
		return
	}
	if err = tx.Commit(r.Context()); err != nil {
		crmError(w, err)
		return
	}
	respond(w, 201, map[string]bool{"ok": true})
}
