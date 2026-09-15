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

var projectStatuses = map[string]bool{
	"planned": true, "active": true, "on_hold": true, "done": true, "cancelled": true,
}

type projectInput struct {
	Name        string `json:"name"`
	Description string `json:"description"`
	RecordID    string `json:"record_id"`
	Status      string `json:"status"`
	StartDate   string `json:"start_date"`
	DueDate     string `json:"due_date"`
	Version     int    `json:"version"`
}

func (in *projectInput) validate() string {
	in.Name = strings.TrimSpace(in.Name)
	in.Description = strings.TrimSpace(in.Description)
	if in.Name == "" || len(in.Name) > 200 {
		return "Enter a project name of up to 200 characters."
	}
	if len(in.Description) > 5000 {
		return "Description must be at most 5,000 characters."
	}
	if !projectStatuses[in.Status] {
		return "Choose a valid status."
	}
	// An empty record is deliberate: that is what makes a project internal.
	if in.RecordID != "" && !uuid.MatchString(in.RecordID) {
		return "Choose a valid lead or client."
	}
	for _, date := range []string{in.StartDate, in.DueDate} {
		if date == "" {
			continue
		}
		if _, err := time.Parse("2006-01-02", date); err != nil {
			return "Enter valid dates."
		}
	}
	if in.StartDate != "" && in.DueDate != "" && in.DueDate < in.StartDate {
		return "The due date cannot be before the start date."
	}
	return ""
}

func (a *app) projectRoutes(mux *http.ServeMux) {
	mux.HandleFunc("GET /projects", a.auth(a.projectList))
	mux.HandleFunc("POST /projects", a.auth(a.projectSave))
	mux.HandleFunc("GET /projects/{id}", a.auth(a.projectDetail))
	mux.HandleFunc("POST /projects/{id}", a.auth(a.projectSave))
}

// The lead and the client it converted into share a project list.
const projectRecordIDs = `SELECT id FROM crm_records WHERE id=NULLIF($4,'')::uuid OR origin_lead_id=NULLIF($4,'')::uuid OR id=(SELECT origin_lead_id FROM crm_records WHERE id=NULLIF($4,'')::uuid)`

const projectSelect = `SELECT to_jsonb(p)||jsonb_build_object(
 'record_name',coalesce(r.name,''),'record_kind',coalesce(r.kind,''),
 'task_count',g.task_count,'done_count',g.done_count,'overdue_count',g.overdue_count,
 'percent_done',g.percent_done)
 FROM projects p LEFT JOIN crm_records r ON r.id=p.record_id JOIN project_progress g ON g.id=p.id`

func (a *app) projectList(w http.ResponseWriter, r *http.Request) {
	q := r.URL.Query()
	status, search, scope := q.Get("status"), strings.TrimSpace(q.Get("q")), q.Get("scope")
	record := q.Get("record_id")
	if (status != "" && !projectStatuses[status]) || len(search) > 200 ||
		(scope != "" && scope != "internal" && scope != "client") ||
		(record != "" && !uuid.MatchString(record)) {
		fail(w, 400, "Invalid project filters")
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
	where := ` WHERE ($1='' OR p.status=$1)
 AND ($2='' OR (p.name ILIKE $2 OR p.project_no ILIKE $2 OR p.description ILIKE $2 OR r.name ILIKE $2))
 AND ($3='' OR ($3='internal' AND p.record_id IS NULL) OR ($3='client' AND p.record_id IS NOT NULL))
 AND ($4='' OR p.record_id IN (` + projectRecordIDs + `))
 AND (NOT $5 OR (p.due_date<CURRENT_DATE AND p.status NOT IN ('done','cancelled')))`
	args := []any{status, "%" + search + "%", scope, record, q.Get("overdue") == "true"}
	var total int
	if err := a.db.QueryRow(r.Context(),
		"SELECT count(*) FROM projects p LEFT JOIN crm_records r ON r.id=p.record_id"+where, args...).Scan(&total); err != nil {
		crmError(w, err)
		return
	}
	rows, err := a.db.Query(r.Context(), projectSelect+where+
		` ORDER BY p.status, p.due_date NULLS LAST, p.created_at DESC, p.id LIMIT 25 OFFSET $6`,
		append(args, (page-1)*25)...)
	if err != nil {
		crmError(w, err)
		return
	}
	defer rows.Close()
	projects := []json.RawMessage{}
	for rows.Next() {
		var raw json.RawMessage
		if err = rows.Scan(&raw); err != nil {
			crmError(w, err)
			return
		}
		projects = append(projects, raw)
	}
	if err = rows.Err(); err != nil {
		crmError(w, err)
		return
	}
	var summary json.RawMessage
	if err = a.db.QueryRow(r.Context(), `SELECT jsonb_build_object(
		'total',count(*),
		'active',count(*) FILTER (WHERE status='active'),
		'planned',count(*) FILTER (WHERE status='planned'),
		'on_hold',count(*) FILTER (WHERE status='on_hold'),
		'done',count(*) FILTER (WHERE status='done'),
		'internal',count(*) FILTER (WHERE record_id IS NULL),
		'overdue',count(*) FILTER (WHERE due_date<CURRENT_DATE AND status NOT IN ('done','cancelled'))
	) FROM projects`).Scan(&summary); err != nil {
		crmError(w, err)
		return
	}
	respond(w, 200, map[string]any{"projects": projects, "total": total, "page": page, "summary": summary})
}

func (a *app) projectDetail(w http.ResponseWriter, r *http.Request) {
	id := r.PathValue("id")
	if !uuid.MatchString(id) {
		fail(w, 400, "Invalid project ID")
		return
	}
	var project json.RawMessage
	if err := a.db.QueryRow(r.Context(), projectSelect+` WHERE p.id=$1`, id).Scan(&project); err != nil {
		crmError(w, err)
		return
	}
	rows, err := a.db.Query(r.Context(), taskSelect+
		` WHERE t.project_id=$1 ORDER BY t.status='done', t.due_date NULLS LAST, t.created_at, t.id`, id)
	if err != nil {
		crmError(w, err)
		return
	}
	defer rows.Close()
	tasks := []json.RawMessage{}
	for rows.Next() {
		var raw json.RawMessage
		if err = rows.Scan(&raw); err != nil {
			crmError(w, err)
			return
		}
		tasks = append(tasks, raw)
	}
	if err = rows.Err(); err != nil {
		crmError(w, err)
		return
	}
	respond(w, 200, map[string]any{"project": project, "tasks": tasks})
}

func (a *app) projectSave(w http.ResponseWriter, r *http.Request) {
	id := r.PathValue("id")
	if id != "" && !uuid.MatchString(id) {
		fail(w, 400, "Invalid project ID")
		return
	}
	var in projectInput
	if decode(w, r, &in) != nil {
		fail(w, 400, "Invalid project")
		return
	}
	if message := in.validate(); message != "" {
		fail(w, 400, message)
		return
	}
	tx, err := a.db.Begin(r.Context())
	if err != nil {
		crmError(w, err)
		return
	}
	defer tx.Rollback(r.Context())
	code := 201
	if id != "" {
		var version int
		if err = tx.QueryRow(r.Context(), "SELECT version FROM projects WHERE id=$1 FOR UPDATE", id).Scan(&version); err != nil {
			crmError(w, err)
			return
		}
		if in.Version != version {
			fail(w, 409, "This project changed. Reload it before saving.")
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
		err = tx.QueryRow(r.Context(), `INSERT INTO projects(name,description,record_id,status,start_date,due_date,created_by,updated_by)
			VALUES($1,$2,NULLIF($3,'')::uuid,$4,NULLIF($5,'')::date,NULLIF($6,'')::date,$7,$7) RETURNING id::text`,
			in.Name, in.Description, in.RecordID, in.Status, in.StartDate, in.DueDate, actor(r)).Scan(&id)
	} else {
		_, err = tx.Exec(r.Context(), `UPDATE projects SET name=$2,description=$3,record_id=NULLIF($4,'')::uuid,
			status=$5,start_date=NULLIF($6,'')::date,due_date=NULLIF($7,'')::date,
			version=version+1,updated_by=$8,updated_at=now() WHERE id=$1`,
			id, in.Name, in.Description, in.RecordID, in.Status, in.StartDate, in.DueDate, actor(r))
	}
	if err != nil {
		crmError(w, err)
		return
	}
	if in.RecordID != "" {
		verb := "Updated project: "
		if code == 201 {
			verb = "Created project: "
		}
		if _, err = tx.Exec(r.Context(), `INSERT INTO crm_activities(record_id,kind,body,link,actor) VALUES($1,'note',$2,$3,$4)`,
			in.RecordID, verb+in.Name, "/dashboard/projects/"+id, actor(r)); err != nil {
			crmError(w, err)
			return
		}
	}
	if err = tx.Commit(r.Context()); err != nil {
		crmError(w, err)
		return
	}
	respond(w, code, map[string]string{"id": id})
}
