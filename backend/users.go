package main

import (
	"context"
	"crypto/rand"
	"encoding/hex"
	"errors"
	"log"
	"net/http"
	"net/mail"
	"strings"
	"time"

	"github.com/jackc/pgx/v5"
	"github.com/jackc/pgx/v5/pgconn"
	"golang.org/x/crypto/bcrypt"
)

type userRow struct {
	ID            string     `json:"id"`
	Email         string     `json:"email"`
	Name          string     `json:"full_name"`
	Role          string     `json:"role"`
	Disabled      bool       `json:"disabled"`
	CreatedAt     time.Time  `json:"created_at"`
	LastLogin     *time.Time `json:"last_login_at"`
	InviteSent    *time.Time `json:"invite_sent_at"`
	InviteExpires *time.Time `json:"invite_expires_at"`
	InviteStatus  string     `json:"invite_status"`
	Pending       bool       `json:"pending"`
}

const userColumns = `id::text,email,full_name,role,disabled,created_at,last_login_at,invite_sent_at,invite_expires_at,invite_status,(password_hash='')`

func scanUser(row pgx.Row) (u userRow, err error) {
	err = row.Scan(&u.ID, &u.Email, &u.Name, &u.Role, &u.Disabled, &u.CreatedAt, &u.LastLogin, &u.InviteSent, &u.InviteExpires, &u.InviteStatus, &u.Pending)
	return
}

type userInput struct {
	Name     string `json:"full_name"`
	Email    string `json:"email"`
	Role     string `json:"role"`
	Password string `json:"password"`
	Disabled bool   `json:"disabled"`
}

func validEmail(value string) bool {
	parsed, err := mail.ParseAddress(value)
	return err == nil && parsed.Address == value && len(value) <= 254 && !strings.ContainsAny(value, "\r\n")
}
func (in *userInput) validate(create bool) string {
	in.Name = strings.TrimSpace(in.Name)
	in.Email = strings.ToLower(strings.TrimSpace(in.Email))
	if in.Name == "" || len(in.Name) > 120 {
		return "Enter a name of up to 120 characters."
	}
	if create && !validEmail(in.Email) {
		return "Enter a valid email address."
	}
	if in.Role != "admin" && in.Role != "member" {
		return "Choose Administrator or Member."
	}
	if in.Password != "" && (len(in.Password) < 12 || len(in.Password) > 72) {
		return "Use a password of 12–72 bytes."
	}
	if !create && in.Password != "" {
		return "Use a password invitation to change an existing password."
	}
	return ""
}
func (a *app) adminOnly(message string, next http.HandlerFunc) http.HandlerFunc {
	return a.auth(func(w http.ResponseWriter, r *http.Request) {
		var role string
		if err := a.db.QueryRow(r.Context(), "SELECT role FROM admins WHERE email=$1 AND NOT disabled", r.Context().Value(authContextKey{})).Scan(&role); err != nil {
			fail(w, 503, "Could not verify access")
			return
		}
		if role != "admin" {
			fail(w, 403, message)
			return
		}
		next(w, r)
	})
}
func (a *app) usersAdmin(next http.HandlerFunc) http.HandlerFunc {
	return a.adminOnly("Only administrators can manage users.", next)
}
func (a *app) userRoutes(mux *http.ServeMux) {
	mux.HandleFunc("GET /users", a.usersAdmin(a.listUsers))
	mux.HandleFunc("POST /users", a.usersAdmin(a.createUser))
	mux.HandleFunc("POST /users/{id}", a.usersAdmin(a.updateUser))
	mux.HandleFunc("POST /users/{id}/invite", a.usersAdmin(a.inviteUser))
	mux.HandleFunc("POST /auth/set-password", a.setPassword)
}
func (a *app) listUsers(w http.ResponseWriter, r *http.Request) {
	rows, err := a.db.Query(r.Context(), "SELECT "+userColumns+" FROM admins ORDER BY created_at DESC,email")
	if err != nil {
		fail(w, 503, "Could not load users")
		return
	}
	defer rows.Close()
	users := []userRow{}
	for rows.Next() {
		u, err := scanUser(rows)
		if err != nil {
			fail(w, 503, "Could not load users")
			return
		}
		users = append(users, u)
	}
	if rows.Err() != nil {
		fail(w, 503, "Could not load users")
		return
	}
	respond(w, 200, map[string]any{"users": users, "current_email": r.Context().Value(authContextKey{})})
}
func userFailure(w http.ResponseWriter, err error) {
	var pe *pgconn.PgError
	if errors.As(err, &pe) && pe.Code == "23505" {
		fail(w, 409, "An account with that email already exists.")
		return
	}
	if errors.Is(err, pgx.ErrNoRows) {
		fail(w, 404, "User not found.")
		return
	}
	fail(w, 503, "Could not save the user. Please try again.")
}
func (a *app) createUser(w http.ResponseWriter, r *http.Request) {
	var in userInput
	if decode(w, r, &in) != nil {
		fail(w, 400, "Invalid user details")
		return
	}
	if msg := in.validate(true); msg != "" {
		fail(w, 400, msg)
		return
	}
	hash := ""
	if in.Password != "" {
		b, err := bcrypt.GenerateFromPassword([]byte(in.Password), 12)
		if err != nil {
			fail(w, 500, "Could not set password")
			return
		}
		hash = string(b)
	}
	u, err := scanUser(a.db.QueryRow(r.Context(), `INSERT INTO admins(email,password_hash,full_name,role) VALUES($1,$2,$3,$4) RETURNING `+userColumns, in.Email, hash, in.Name, in.Role))
	if err != nil {
		userFailure(w, err)
		return
	}
	message := "User created."
	if hash == "" {
		if err = a.deliverInvite(r.Context(), u.ID); err != nil {
			message = "User created, but the invitation was not sent. Check the backend SMTP settings and use Send invite."
		} else {
			message = "User created. Invitation sent."
		}
	}
	respond(w, 201, map[string]any{"id": u.ID, "message": message})
}
func (a *app) updateUser(w http.ResponseWriter, r *http.Request) {
	if !uuid.MatchString(r.PathValue("id")) {
		fail(w, 404, "User not found")
		return
	}
	var in userInput
	if decode(w, r, &in) != nil {
		fail(w, 400, "Invalid user details")
		return
	}
	if msg := in.validate(false); msg != "" {
		fail(w, 400, msg)
		return
	}
	tx, err := a.db.Begin(r.Context())
	if err != nil {
		userFailure(w, err)
		return
	}
	defer tx.Rollback(r.Context())
	u, err := scanUser(tx.QueryRow(r.Context(), "SELECT "+userColumns+" FROM admins WHERE id=$1 FOR UPDATE", r.PathValue("id")))
	if err != nil {
		userFailure(w, err)
		return
	}
	if u.Email == r.Context().Value(authContextKey{}) && (in.Disabled || in.Role != "admin") {
		fail(w, 400, "You cannot disable or demote your own account.")
		return
	}
	// Email is the existing session identity and cannot be changed through this form.
	if in.Email != u.Email {
		fail(w, 400, "The login email cannot be changed.")
		return
	}
	_, err = tx.Exec(r.Context(), `UPDATE admins SET full_name=$2,role=$3,disabled=$4,
 invite_token_hash=CASE WHEN $4 THEN NULL ELSE invite_token_hash END,
 invite_expires_at=CASE WHEN $4 THEN NULL ELSE invite_expires_at END WHERE id=$1`, u.ID, in.Name, in.Role, in.Disabled)
	if err == nil && (in.Disabled || in.Role != u.Role) {
		_, err = tx.Exec(r.Context(), "DELETE FROM sessions WHERE email=$1", u.Email)
	}
	if err == nil {
		err = tx.Commit(r.Context())
	}
	if err != nil {
		userFailure(w, err)
		return
	}
	respond(w, 200, map[string]string{"message": "User updated."})
}
func (a *app) inviteUser(w http.ResponseWriter, r *http.Request) {
	if !uuid.MatchString(r.PathValue("id")) {
		fail(w, 404, "User not found")
		return
	}
	err := a.deliverInvite(r.Context(), r.PathValue("id"))
	if errors.Is(err, pgx.ErrNoRows) {
		fail(w, 404, "Active user not found.")
		return
	}
	if errors.Is(err, errInviteRecent) {
		fail(w, 429, "Wait one minute before sending another invitation.")
		return
	}
	if err != nil {
		fail(w, 502, "Invitation was not sent. Check the backend SMTP settings and try again.")
		return
	}
	respond(w, 200, map[string]string{"message": "Invitation sent. The link expires in 72 hours."})
}

var errInviteRecent = errors.New("invite recently sent")

func (a *app) deliverInvite(ctx context.Context, id string) error {
	ctx, cancel := context.WithTimeout(ctx, 10*time.Second)
	defer cancel()
	tx, err := a.db.Begin(ctx)
	if err != nil {
		return err
	}
	defer tx.Rollback(context.Background())
	u, err := scanUser(tx.QueryRow(ctx, "SELECT "+userColumns+" FROM admins WHERE id=$1 AND NOT disabled FOR UPDATE", id))
	if err != nil {
		return err
	}
	if !validEmail(u.Email) {
		return errors.New("account has no deliverable email")
	}
	if u.InviteSent != nil && time.Since(*u.InviteSent) < time.Minute {
		return errInviteRecent
	}
	raw := make([]byte, 32)
	if _, err = rand.Read(raw); err != nil {
		return err
	}
	token := hex.EncodeToString(raw)
	send := a.sendInvite
	if send == nil {
		send = sendUserInvite
	}
	// Serialize resends with acceptance; keep the previous token if delivery fails.
	err = send(ctx, u.Email, u.Name, strings.TrimRight(a.origin, "/")+"/set-password#token="+token)
	if err != nil {
		log.Printf("user invitation delivery failed: %T", err)
		if _, dbErr := tx.Exec(ctx, "UPDATE admins SET invite_status='failed' WHERE id=$1", id); dbErr == nil {
			_ = tx.Commit(ctx)
		}
		return err
	}
	_, err = tx.Exec(ctx, `UPDATE admins SET invite_token_hash=$2,invite_sent_at=now(),invite_expires_at=now()+interval '72 hours',invite_status='sent' WHERE id=$1`, id, digest(token))
	if err != nil {
		return err
	}
	return tx.Commit(ctx)
}
func (a *app) setPassword(w http.ResponseWriter, r *http.Request) {
	var in struct {
		Token    string `json:"token"`
		Password string `json:"password"`
	}
	if decode(w, r, &in) != nil || len(in.Password) < 12 || len(in.Password) > 72 {
		fail(w, 400, "Use a password of 12–72 bytes.")
		return
	}
	raw, err := hex.DecodeString(in.Token)
	if err != nil || len(raw) != 32 {
		fail(w, 400, "This invitation is invalid or expired. Ask an administrator for a new one.")
		return
	}
	tx, err := a.db.Begin(r.Context())
	if err != nil {
		userFailure(w, err)
		return
	}
	defer tx.Rollback(r.Context())
	var email string
	err = tx.QueryRow(r.Context(), `SELECT email FROM admins WHERE invite_token_hash=$1 AND invite_expires_at>now() AND NOT disabled FOR UPDATE`, digest(in.Token)).Scan(&email)
	if errors.Is(err, pgx.ErrNoRows) {
		fail(w, 400, "This invitation is invalid or expired. Ask an administrator for a new one.")
		return
	}
	if err != nil {
		userFailure(w, err)
		return
	}
	hash, err := bcrypt.GenerateFromPassword([]byte(in.Password), 12)
	if err != nil {
		fail(w, 500, "Could not set password")
		return
	}
	_, err = tx.Exec(r.Context(), `UPDATE admins SET password_hash=$2,invite_token_hash=NULL,invite_expires_at=NULL,invite_status='accepted' WHERE email=$1`, email, string(hash))
	if err == nil {
		_, err = tx.Exec(r.Context(), "DELETE FROM sessions WHERE email=$1", email)
	}
	if err == nil {
		err = tx.Commit(r.Context())
	}
	if err != nil {
		userFailure(w, err)
		return
	}
	respond(w, 200, map[string]string{"message": "Password set. You can now sign in."})
}
