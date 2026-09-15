package main

import (
	"context"
	"crypto/tls"
	"encoding/base64"
	"errors"
	"fmt"
	"net"
	"net/mail"
	"net/smtp"
	"os"
	"strings"
	"time"
)

// SMTP submission requires TLS (STARTTLS on 587, implicit TLS on 465).
// A missing configuration is an error, never a simulated successful delivery.
func sendUserInvite(ctx context.Context, to, name, link string) error {
	host, from := os.Getenv("SMTP_HOST"), os.Getenv("SMTP_FROM")
	if host == "" || from == "" {
		return errors.New("SMTP_HOST and SMTP_FROM are required")
	}
	sender, err := mail.ParseAddress(from)
	if err != nil || strings.ContainsAny(from, "\r\n") {
		return errors.New("invalid SMTP_FROM")
	}
	if !validEmail(to) {
		return errors.New("invalid recipient")
	}
	port := os.Getenv("SMTP_PORT")
	if port == "" {
		port = "587"
	}
	dialer := &net.Dialer{Timeout: 5 * time.Second}
	config := &tls.Config{ServerName: host, MinVersion: tls.VersionTLS12}
	var conn net.Conn
	if port == "465" {
		conn, err = (&tls.Dialer{NetDialer: dialer, Config: config}).DialContext(ctx, "tcp", net.JoinHostPort(host, port))
	} else {
		conn, err = dialer.DialContext(ctx, "tcp", net.JoinHostPort(host, port))
	}
	if err != nil {
		return err
	}
	defer conn.Close()
	deadline := time.Now().Add(8 * time.Second)
	if d, ok := ctx.Deadline(); ok && d.Before(deadline) {
		deadline = d
	}
	_ = conn.SetDeadline(deadline)
	stop := context.AfterFunc(ctx, func() { _ = conn.Close() })
	defer stop()
	client, err := smtp.NewClient(conn, host)
	if err != nil {
		return err
	}
	defer client.Close()
	if port != "465" {
		if err = client.StartTLS(config); err != nil {
			return err
		}
	}
	if username := os.Getenv("SMTP_USERNAME"); username != "" {
		if err = client.Auth(smtp.PlainAuth("", username, os.Getenv("SMTP_PASSWORD"), host)); err != nil {
			return err
		}
	}
	if err = client.Mail(sender.Address); err != nil {
		return err
	}
	if err = client.Rcpt(to); err != nil {
		return err
	}
	writer, err := client.Data()
	if err != nil {
		return err
	}
	body := fmt.Sprintf("Hello %s,\n\nYou have been invited to the GACKS Consulting backoffice.\n\nChoose your password using this secure link:\n%s\n\nThis link expires in 72 hours and can only be used once. If you did not expect this invitation, you can ignore this email.\n\nGACKS Consulting", name, link)
	encoded := base64.StdEncoding.EncodeToString([]byte(body))
	var lines strings.Builder
	for len(encoded) > 76 {
		lines.WriteString(encoded[:76] + "\r\n")
		encoded = encoded[76:]
	}
	lines.WriteString(encoded + "\r\n")
	_, err = fmt.Fprintf(writer, "From: %s\r\nTo: %s\r\nSubject: Set your GACKS Consulting password\r\nDate: %s\r\nMIME-Version: 1.0\r\nContent-Type: text/plain; charset=UTF-8\r\nContent-Transfer-Encoding: base64\r\n\r\n%s", sender.String(), (&mail.Address{Address: to}).String(), time.Now().Format(time.RFC1123Z), lines.String())
	if err != nil {
		_ = writer.Close()
		return err
	}
	// Successful DATA acceptance is the delivery handoff; QUIT failure cannot undo it.
	if err = writer.Close(); err != nil {
		return err
	}
	_ = client.Quit()
	return nil
}
