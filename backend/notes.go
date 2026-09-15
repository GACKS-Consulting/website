package main

import (
	"encoding/json"
	"errors"
	"net/http"
	"strconv"
	"strings"

	"github.com/jackc/pgx/v5"
)

var noteTypes = map[string]bool{"general": true, "meeting": true, "call": true, "decision": true, "internal": true}

type noteInput struct {
	Title    string `json:"title"`
	Body     string `json:"body"`
	Type     string `json:"note_type"`
	RecordID string `json:"record_id"`
	Version  int    `json:"version"`
}

func (in *noteInput) validate() string {
	in.Title = strings.TrimSpace(in.Title)
	in.Body = strings.TrimSpace(in.Body)
	if in.Title == "" || len(in.Title) > 200 {
		return "Enter a title of up to 200 characters."
	}
	if in.Body == "" || len(in.Body) > 15000 {
		return "Enter a note of up to 15,000 characters."
	}
	if !noteTypes[in.Type] {
		return "Choose a valid note type."
	}
	if in.RecordID != "" && !uuid.MatchString(in.RecordID) {
		return "Choose a valid lead or client."
	}
	return ""
}

const noteSelect = `SELECT to_jsonb(n)||jsonb_build_object('record_name',coalesce(r.name,''),'record_kind',coalesce(r.kind,''),
 'author_name',coalesce(nullif(a.full_name,''),a.email),'editor_name',coalesce(nullif(u.full_name,''),u.email))
 FROM notes n LEFT JOIN crm_records r ON r.id=n.record_id JOIN admins a ON a.email=n.created_by JOIN admins u ON u.email=n.updated_by`

func (a *app) noteRoutes(mux *http.ServeMux) {
	mux.HandleFunc("GET /notes", a.auth(a.noteList))
	mux.HandleFunc("POST /notes", a.auth(a.noteSave))
	mux.HandleFunc("GET /notes/{id}", a.auth(a.noteDetail))
	mux.HandleFunc("POST /notes/{id}", a.auth(a.noteSave))
	mux.HandleFunc("POST /notes/{id}/archive", a.auth(a.noteArchive))
}
func (a *app) noteList(w http.ResponseWriter, r *http.Request) {
	q := r.URL.Query()
	record, kind, scope, search := q.Get("record_id"), q.Get("note_type"), q.Get("scope"), strings.TrimSpace(q.Get("q"))
	if (record != "" && !uuid.MatchString(record)) || (kind != "" && !noteTypes[kind]) || (scope != "" && scope != "company" && scope != "contact") || len(search) > 200 || (q.Get("archived") != "" && q.Get("archived") != "true" && q.Get("archived") != "false") {
		fail(w, 400, "Invalid note filters")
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
	where := ` WHERE ($1='' OR n.record_id IN (` + relatedRecordIDs + `)) AND ($2='' OR n.note_type=$2)
 AND ($3='' OR ($3='company' AND n.record_id IS NULL) OR ($3='contact' AND n.record_id IS NOT NULL))
 AND (n.title ILIKE $4 OR n.body ILIKE $4 OR r.name ILIKE $4) AND n.archived=$5`
	args := []any{record, kind, scope, "%" + search + "%", q.Get("archived") == "true"}
	var total int
	if err := a.db.QueryRow(r.Context(), "SELECT count(*) FROM notes n LEFT JOIN crm_records r ON r.id=n.record_id"+where, args...).Scan(&total); err != nil {
		crmError(w, err)
		return
	}
	rows, err := a.db.Query(r.Context(), noteSelect+where+" ORDER BY n.updated_at DESC,n.id LIMIT 25 OFFSET $6", append(args, (page-1)*25)...)
	if err != nil {
		crmError(w, err)
		return
	}
	defer rows.Close()
	notes := []json.RawMessage{}
	for rows.Next() {
		var raw json.RawMessage
		if err = rows.Scan(&raw); err != nil {
			crmError(w, err)
			return
		}
		notes = append(notes, raw)
	}
	if rows.Err() != nil {
		crmError(w, rows.Err())
		return
	}
	respond(w, 200, map[string]any{"notes": notes, "total": total, "page": page, "page_size": 25})
}
func (a *app) noteDetail(w http.ResponseWriter, r *http.Request) {
	if !uuid.MatchString(r.PathValue("id")) {
		fail(w, 400, "Invalid note ID")
		return
	}
	var raw json.RawMessage
	err := a.db.QueryRow(r.Context(), noteSelect+" WHERE n.id=$1", r.PathValue("id")).Scan(&raw)
	if err != nil {
		crmError(w, err)
		return
	}
	respond(w, 200, raw)
}
func (a *app) noteSave(w http.ResponseWriter, r *http.Request) {
	id := r.PathValue("id")
	if id != "" && !uuid.MatchString(id) {
		fail(w, 400, "Invalid note ID")
		return
	}
	var in noteInput
	if decode(w, r, &in) != nil {
		fail(w, 400, "Invalid note")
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
	oldRecord := ""
	code := 201
	if id != "" {
		var version int
		var archived bool
		if err = tx.QueryRow(r.Context(), "SELECT version,coalesce(record_id::text,''),archived FROM notes WHERE id=$1 FOR UPDATE", id).Scan(&version, &oldRecord, &archived); err != nil {
			crmError(w, err)
			return
		}
		if version != in.Version {
			fail(w, 409, "This note changed. Reload it before saving.")
			return
		}
		if archived {
			fail(w, 409, "Restore this note before editing it.")
			return
		}
		code = 200
	}
	if in.RecordID != "" {
		var found string
		err = tx.QueryRow(r.Context(), "SELECT id::text FROM crm_records WHERE id=$1 FOR KEY SHARE", in.RecordID).Scan(&found)
		if errors.Is(err, pgx.ErrNoRows) {
			fail(w, 400, "The linked lead or client no longer exists.")
			return
		}
		if err != nil {
			crmError(w, err)
			return
		}
	}
	if id == "" {
		err = tx.QueryRow(r.Context(), `INSERT INTO notes(title,body,note_type,record_id,created_by,updated_by) VALUES($1,$2,$3,NULLIF($4,'')::uuid,$5,$5) RETURNING id::text`, in.Title, in.Body, in.Type, in.RecordID, actor(r)).Scan(&id)
	} else {
		_, err = tx.Exec(r.Context(), `UPDATE notes SET title=$2,body=$3,note_type=$4,record_id=NULLIF($5,'')::uuid,updated_by=$6,updated_at=now(),version=version+1 WHERE id=$1`, id, in.Title, in.Body, in.Type, in.RecordID, actor(r))
	}
	if err != nil {
		crmError(w, err)
		return
	}
	verb := "Updated note: "
	if code == 201 {
		verb = "Created note: "
	}
	for record := range map[string]bool{oldRecord: true, in.RecordID: true} {
		if record != "" {
			_, err = tx.Exec(r.Context(), `INSERT INTO crm_activities(record_id,kind,body,link,actor) VALUES($1,'note',$2,$3,$4)`, record, verb+in.Title, "/dashboard/notes?note="+id, actor(r))
			if err != nil {
				crmError(w, err)
				return
			}
		}
	}
	if err = tx.Commit(r.Context()); err != nil {
		crmError(w, err)
		return
	}
	respond(w, code, map[string]string{"id": id})
}
func (a *app) noteArchive(w http.ResponseWriter, r *http.Request) {
	id := r.PathValue("id")
	if !uuid.MatchString(id) {
		fail(w, 400, "Invalid note ID")
		return
	}
	var in struct {
		Version  int   `json:"version"`
		Archived *bool `json:"archived"`
	}
	if decode(w, r, &in) != nil || in.Version < 1 || in.Archived == nil {
		fail(w, 400, "Choose archive or restore and provide the current version.")
		return
	}
	tx, err := a.db.Begin(r.Context())
	if err != nil {
		crmError(w, err)
		return
	}
	defer tx.Rollback(r.Context())
	var version int
	var record, title string
	if err = tx.QueryRow(r.Context(), "SELECT version,coalesce(record_id::text,''),title FROM notes WHERE id=$1 FOR UPDATE", id).Scan(&version, &record, &title); err != nil {
		crmError(w, err)
		return
	}
	if version != in.Version {
		fail(w, 409, "This note changed. Reload before archiving or restoring.")
		return
	}
	if _, err = tx.Exec(r.Context(), "UPDATE notes SET archived=$2,version=version+1,updated_at=now(),updated_by=$3 WHERE id=$1", id, *in.Archived, actor(r)); err != nil {
		crmError(w, err)
		return
	}
	if record != "" {
		verb := "Restored note: "
		if *in.Archived {
			verb = "Archived note: "
		}
		if _, err = tx.Exec(r.Context(), `INSERT INTO crm_activities(record_id,kind,body,link,actor) VALUES($1,'note',$2,$3,$4)`, record, verb+title, "/dashboard/notes?note="+id, actor(r)); err != nil {
			crmError(w, err)
			return
		}
	}
	if err = tx.Commit(r.Context()); err != nil {
		crmError(w, err)
		return
	}
	respond(w, 200, map[string]bool{"ok": true})
}
