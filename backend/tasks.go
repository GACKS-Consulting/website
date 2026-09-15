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

var taskStatuses = map[string]bool{"pending": true, "in_progress": true, "done": true, "cancelled": true}
var taskPriorities = map[string]bool{"low": true, "normal": true, "high": true, "urgent": true}

type taskInput struct {
	Title       string   `json:"title"`
	Description string   `json:"description"`
	RecordID    string   `json:"record_id"`
	ProjectID   string   `json:"project_id"`
	Status      string   `json:"status"`
	Priority    string   `json:"priority"`
	DueDate     string   `json:"due_date"`
	AssigneeIDs []string `json:"assignee_ids"`
	Version     int      `json:"version"`
}

func (in *taskInput) validate() string {
	in.Title = strings.TrimSpace(in.Title)
	if in.Title == "" || len(in.Title) > 200 {
		return "Enter a task title of up to 200 characters."
	}
	if len(in.Description) > 5000 {
		return "Description must be at most 5,000 characters."
	}
	if !taskStatuses[in.Status] || !taskPriorities[in.Priority] {
		return "Choose a valid status and priority."
	}
	if in.RecordID != "" && !uuid.MatchString(in.RecordID) {
		return "Choose a valid lead or client."
	}
	if in.ProjectID != "" && !uuid.MatchString(in.ProjectID) {
		return "Choose a valid project."
	}
	if in.DueDate != "" {
		if _, err := time.Parse("2006-01-02", in.DueDate); err != nil {
			return "Enter a valid due date."
		}
	}
	if len(in.AssigneeIDs) > 20 {
		return "Assign at most 20 people."
	}
	seen := map[string]bool{}
	for _, id := range in.AssigneeIDs {
		if !uuid.MatchString(id) || seen[id] {
			return "Choose valid, distinct assignees."
		}
		seen[id] = true
	}
	return ""
}

const taskSelect = `SELECT to_jsonb(t)||jsonb_build_object(
 'record_name',coalesce(r.name,''),'record_kind',coalesce(r.kind,''),
 'project_name',coalesce((SELECT name FROM projects WHERE id=t.project_id),''),
 'assignees',coalesce((SELECT jsonb_agg(jsonb_build_object('id',a.id,'name',coalesce(nullif(a.full_name,''),a.email),'disabled',a.disabled) ORDER BY a.email)
 FROM task_assignees ta JOIN admins a ON a.id=ta.user_id WHERE ta.task_id=t.id),'[]'::jsonb)) FROM tasks t LEFT JOIN crm_records r ON r.id=t.record_id`

// Keep the original lead and converted client connected without copying records.
const relatedRecordIDs = `SELECT id FROM crm_records WHERE id=NULLIF($1,'')::uuid OR origin_lead_id=NULLIF($1,'')::uuid OR id=(SELECT origin_lead_id FROM crm_records WHERE id=NULLIF($1,'')::uuid)`

func (a *app) taskRoutes(mux *http.ServeMux) {
	mux.HandleFunc("GET /tasks", a.auth(a.taskList))
	mux.HandleFunc("POST /tasks", a.auth(a.taskSave))
	mux.HandleFunc("GET /tasks/{id}", a.auth(a.taskDetail))
	mux.HandleFunc("POST /tasks/{id}", a.auth(a.taskSave))
	mux.HandleFunc("GET /task-assignees", a.auth(a.taskAssignees))
	mux.HandleFunc("GET /crm/records/{id}/related", a.auth(a.crmRelated))
}
func (a *app) taskAssignees(w http.ResponseWriter, r *http.Request) {
	rows, err := a.db.Query(r.Context(), `SELECT jsonb_build_object('id',id,'name',coalesce(nullif(full_name,''),email),'email',email,'disabled',disabled) FROM admins WHERE NOT disabled ORDER BY lower(coalesce(nullif(full_name,''),email))`)
	if err != nil {
		crmError(w, err)
		return
	}
	defer rows.Close()
	data := []json.RawMessage{}
	for rows.Next() {
		var raw json.RawMessage
		if err = rows.Scan(&raw); err != nil {
			crmError(w, err)
			return
		}
		data = append(data, raw)
	}
	if rows.Err() != nil {
		crmError(w, rows.Err())
		return
	}
	var current string
	if err = a.db.QueryRow(r.Context(), "SELECT id::text FROM admins WHERE email=$1", actor(r)).Scan(&current); err != nil {
		crmError(w, err)
		return
	}
	respond(w, 200, map[string]any{"users": data, "current_user_id": current})
}
func (a *app) taskList(w http.ResponseWriter, r *http.Request) {
	q := r.URL.Query()
	record, status, priority, assignee, search := q.Get("record_id"), q.Get("status"), q.Get("priority"), q.Get("assignee"), strings.TrimSpace(q.Get("q"))
	project := q.Get("project_id")
	if (record != "" && !uuid.MatchString(record)) || (project != "" && !uuid.MatchString(project)) || (status != "" && !taskStatuses[status]) || (priority != "" && !taskPriorities[priority]) || (assignee != "" && assignee != "unassigned" && !uuid.MatchString(assignee)) || len(search) > 200 {
		fail(w, 400, "Invalid task filters")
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
	where := ` WHERE ($1='' OR t.record_id IN (` + relatedRecordIDs + `)) AND ($2='' OR t.status=$2) AND ($3='' OR t.priority=$3)
 AND ($4='' OR ($4='unassigned' AND NOT EXISTS(SELECT 1 FROM task_assignees WHERE task_id=t.id)) OR EXISTS(SELECT 1 FROM task_assignees WHERE task_id=t.id AND user_id::text=$4))
 AND (t.title ILIKE $5 OR t.description ILIKE $5 OR r.name ILIKE $5)
 AND (NOT $6 OR (t.due_date<CURRENT_DATE AND t.status NOT IN ('done','cancelled')))
 AND ($7='' OR t.project_id::text=$7)`
	args := []any{record, status, priority, assignee, "%" + search + "%", q.Get("overdue") == "true", project}
	var total int
	if err := a.db.QueryRow(r.Context(), "SELECT count(*) FROM tasks t LEFT JOIN crm_records r ON r.id=t.record_id"+where, args...).Scan(&total); err != nil {
		crmError(w, err)
		return
	}
	rows, err := a.db.Query(r.Context(), taskSelect+where+" ORDER BY t.created_at DESC,t.id LIMIT 50 OFFSET $8", append(args, (page-1)*50)...)
	if err != nil {
		crmError(w, err)
		return
	}
	defer rows.Close()
	data := []json.RawMessage{}
	for rows.Next() {
		var raw json.RawMessage
		if err = rows.Scan(&raw); err != nil {
			crmError(w, err)
			return
		}
		data = append(data, raw)
	}
	if rows.Err() != nil {
		crmError(w, rows.Err())
		return
	}
	respond(w, 200, map[string]any{"tasks": data, "total": total, "page": page, "page_size": 50})
}
func (a *app) taskDetail(w http.ResponseWriter, r *http.Request) {
	if !uuid.MatchString(r.PathValue("id")) {
		fail(w, 400, "Invalid task ID")
		return
	}
	var raw json.RawMessage
	err := a.db.QueryRow(r.Context(), taskSelect+" WHERE t.id=$1", r.PathValue("id")).Scan(&raw)
	if err != nil {
		crmError(w, err)
		return
	}
	respond(w, 200, raw)
}
func (a *app) taskSave(w http.ResponseWriter, r *http.Request) {
	id := r.PathValue("id")
	if id != "" && !uuid.MatchString(id) {
		fail(w, 400, "Invalid task ID")
		return
	}
	var in taskInput
	if decode(w, r, &in) != nil {
		fail(w, 400, "Invalid task")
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
	oldRecord := ""
	code := 201
	if id != "" {
		var version int
		if err = tx.QueryRow(r.Context(), "SELECT version,coalesce(record_id::text,'') FROM tasks WHERE id=$1 FOR UPDATE", id).Scan(&version, &oldRecord); err != nil {
			crmError(w, err)
			return
		}
		if in.Version != version {
			fail(w, 409, "This task changed. Reload it before saving.")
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
	for _, userID := range in.AssigneeIDs {
		var allowed bool
		err = tx.QueryRow(r.Context(), `SELECT (NOT disabled) OR EXISTS(SELECT 1 FROM task_assignees WHERE task_id=NULLIF($2,'')::uuid AND user_id=a.id) FROM admins a WHERE id=$1 FOR SHARE`, userID, id).Scan(&allowed)
		if errors.Is(err, pgx.ErrNoRows) || (err == nil && !allowed) {
			fail(w, 400, "New assignees must be enabled users.")
			return
		}
		if err != nil {
			crmError(w, err)
			return
		}
	}
	if id == "" {
		err = tx.QueryRow(r.Context(), `INSERT INTO tasks(title,description,record_id,project_id,status,priority,due_date,created_by,updated_by) VALUES($1,$2,NULLIF($3,'')::uuid,NULLIF($4,'')::uuid,$5,$6,NULLIF($7,'')::date,$8,$8) RETURNING id::text`, in.Title, in.Description, in.RecordID, in.ProjectID, in.Status, in.Priority, in.DueDate, actor(r)).Scan(&id)
	} else {
		_, err = tx.Exec(r.Context(), `UPDATE tasks SET title=$2,description=$3,record_id=NULLIF($4,'')::uuid,project_id=NULLIF($5,'')::uuid,status=$6,priority=$7,due_date=NULLIF($8,'')::date,version=version+1,updated_by=$9,updated_at=now() WHERE id=$1`, id, in.Title, in.Description, in.RecordID, in.ProjectID, in.Status, in.Priority, in.DueDate, actor(r))
	}
	if err != nil {
		crmError(w, err)
		return
	}
	if _, err = tx.Exec(r.Context(), "DELETE FROM task_assignees WHERE task_id=$1", id); err != nil {
		crmError(w, err)
		return
	}
	for _, userID := range in.AssigneeIDs {
		if _, err = tx.Exec(r.Context(), "INSERT INTO task_assignees(task_id,user_id) VALUES($1,$2)", id, userID); err != nil {
			crmError(w, err)
			return
		}
	}
	records := map[string]bool{in.RecordID: true, oldRecord: true}
	verb := "Updated task: "
	if code == 201 {
		verb = "Created task: "
	}
	for record := range records {
		if record != "" {
			_, err = tx.Exec(r.Context(), `INSERT INTO crm_activities(record_id,kind,body,link,actor) VALUES($1,'note',$2,$3,$4)`, record, verb+in.Title+" ("+strings.ReplaceAll(in.Status, "_", " ")+")", "/dashboard/tasks?task="+id, actor(r))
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
func (a *app) crmRelated(w http.ResponseWriter, r *http.Request) {
	id := r.PathValue("id")
	if !uuid.MatchString(id) {
		fail(w, 400, "Invalid record ID")
		return
	}
	var exists bool
	if err := a.db.QueryRow(r.Context(), "SELECT EXISTS(SELECT 1 FROM crm_records WHERE id=$1)", id).Scan(&exists); err != nil {
		crmError(w, err)
		return
	}
	if !exists {
		fail(w, 404, "Record not found")
		return
	}
	// Both directions include the original lead's and converted client's documents.
	rows, err := a.db.Query(r.Context(), `WITH family AS (`+relatedRecordIDs+`), documents AS (
 SELECT id,quotation_no AS number,'quotation' AS kind,status,issue_date,created_at FROM quotations WHERE record_id IN (SELECT id FROM family)
 UNION ALL SELECT id,invoice_no,'invoice',status,issue_date,created_at FROM invoices WHERE record_id IN (SELECT id FROM family)
 ) SELECT row_to_json(d) FROM documents d ORDER BY created_at DESC,id`, id)
	if err != nil {
		crmError(w, err)
		return
	}
	defer rows.Close()
	documents := []json.RawMessage{}
	for rows.Next() {
		var raw json.RawMessage
		if err = rows.Scan(&raw); err != nil {
			crmError(w, err)
			return
		}
		documents = append(documents, raw)
	}
	if rows.Err() != nil {
		crmError(w, rows.Err())
		return
	}
	respond(w, 200, map[string]any{"documents": documents})
}
