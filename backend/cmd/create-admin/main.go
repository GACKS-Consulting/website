// create-admin provisions a normal account; it does not bypass authentication.
package main

import (
	"context"
	"log"
	"os"
	"strings"
	"time"

	"github.com/jackc/pgx/v5/pgxpool"
	"github.com/joho/godotenv"
	"golang.org/x/crypto/bcrypt"
)

func main() {
	_ = godotenv.Load()
	login := strings.ToLower(strings.TrimSpace(os.Getenv("ADMIN_LOGIN")))
	password := os.Getenv("ADMIN_PASSWORD")
	if login == "" || password == "" || len(password) > 72 {
		log.Fatal("Set ADMIN_LOGIN and ADMIN_PASSWORD (1–72 bytes)")
	}
	ctx, cancel := context.WithTimeout(context.Background(), 15*time.Second)
	defer cancel()
	db, err := pgxpool.New(ctx, os.Getenv("DATABASE_URL"))
	if err != nil {
		log.Fatal(err)
	}
	defer db.Close()
	hash, err := bcrypt.GenerateFromPassword([]byte(password), 12)
	if err != nil {
		log.Fatal(err)
	}
	tx, err := db.Begin(ctx)
	if err != nil {
		log.Fatal(err)
	}
	defer tx.Rollback(ctx)
	_, err = tx.Exec(ctx, `INSERT INTO admins(email,password_hash) VALUES($1,$2) ON CONFLICT(email) DO UPDATE SET password_hash=excluded.password_hash, invite_token_hash=NULL, invite_expires_at=NULL`, login, string(hash))
	if err != nil {
		log.Fatal(err)
	}
	if _, err = tx.Exec(ctx, "DELETE FROM sessions WHERE email=$1", login); err != nil {
		log.Fatal(err)
	}
	if err = tx.Commit(ctx); err != nil {
		log.Fatal(err)
	}
	log.Printf("Account %q saved; previous sessions revoked.", login)
}
