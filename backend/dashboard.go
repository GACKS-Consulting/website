package main

import (
	"encoding/json"
	"net/http"
)

func (a *app) dashboard(w http.ResponseWriter, r *http.Request) {
	// Use one statement so the overview is read from one database snapshot.
	var data json.RawMessage
	err := a.db.QueryRow(r.Context(), `SELECT jsonb_build_object(
 'crm',(SELECT jsonb_build_object('open_leads',count(*) FILTER(WHERE kind='lead' AND stage NOT IN ('won','lost')),'clients',count(*) FILTER(WHERE kind='client'),'followups_due',count(*) FILTER(WHERE next_follow_up<=CURRENT_DATE AND (kind='client' OR stage NOT IN ('won','lost')))) FROM crm_records),
 'tasks',(SELECT jsonb_build_object('open',count(*) FILTER(WHERE status IN ('pending','in_progress')),'overdue',count(*) FILTER(WHERE status IN ('pending','in_progress') AND due_date<CURRENT_DATE),'done',count(*) FILTER(WHERE status='done')) FROM tasks),
 'billing',(SELECT jsonb_build_object('draft_invoices',count(*) FILTER(WHERE i.status='draft'),'overdue_invoices',count(*) FILTER(WHERE i.status IN ('sent','partially_paid') AND i.due_date<CURRENT_DATE),'legacy_paid',count(*) FILTER(WHERE b.legacy_paid)) FROM invoices i JOIN invoice_balances b ON b.id=i.id),
 'currencies',coalesce((SELECT jsonb_agg(s ORDER BY currency) FROM (
 SELECT c.currency,
 coalesce((SELECT sum(b.balance_minor) FROM invoices i JOIN invoice_balances b ON b.id=i.id WHERE i.currency=c.currency AND i.status IN ('sent','partially_paid')),0) AS outstanding_minor,
 m.month_in_minor, m.month_out_minor, m.month_in_minor-m.month_out_minor AS month_net_minor,
 coalesce((SELECT sum(b.balance_minor) FROM invoices i JOIN invoice_balances b ON b.id=i.id WHERE i.currency=c.currency AND i.status IN ('sent','partially_paid') AND i.due_date<CURRENT_DATE),0) AS overdue_minor
 FROM (SELECT currency FROM invoices UNION SELECT currency FROM payments UNION SELECT currency FROM finance_entries) c
 -- Money in and out this month, counting invoice payments and manual entries alike.
 LEFT JOIN LATERAL (SELECT
  coalesce((SELECT sum(p.amount_minor) FROM payments p WHERE p.currency=c.currency AND p.kind='payment' AND p.received_date>=date_trunc('month',CURRENT_DATE)::date),0)
  +coalesce((SELECT sum(f.amount_minor) FROM finance_entries f WHERE f.currency=c.currency AND f.direction='in' AND f.deleted_at IS NULL AND f.entry_date>=date_trunc('month',CURRENT_DATE)::date),0) AS month_in_minor,
  coalesce((SELECT sum(p.amount_minor) FROM payments p WHERE p.currency=c.currency AND p.kind='refund' AND p.received_date>=date_trunc('month',CURRENT_DATE)::date),0)
  +coalesce((SELECT sum(f.amount_minor) FROM finance_entries f WHERE f.currency=c.currency AND f.direction='out' AND f.deleted_at IS NULL AND f.entry_date>=date_trunc('month',CURRENT_DATE)::date),0) AS month_out_minor
 ) m ON true) s),'[]'::jsonb),
 'website',(SELECT jsonb_build_object('page_views',count(*) FILTER(WHERE kind='page_view'),'visitors',count(DISTINCT visitor_id)) FROM events WHERE created_at>=now()-interval '30 days'),
 'followups',coalesce((SELECT jsonb_agg(s) FROM (SELECT id,kind,name,next_follow_up FROM crm_records WHERE next_follow_up<=CURRENT_DATE AND (kind='client' OR stage NOT IN ('won','lost')) ORDER BY next_follow_up,id LIMIT 6) s),'[]'::jsonb),
 'my_tasks',coalesce((SELECT jsonb_agg(s) FROM (SELECT t.id,t.title,t.status,t.due_date FROM tasks t WHERE t.status IN ('pending','in_progress') AND EXISTS(SELECT 1 FROM task_assignees ta JOIN admins a ON a.id=ta.user_id WHERE ta.task_id=t.id AND a.email=$1) ORDER BY t.due_date NULLS LAST,t.created_at LIMIT 6) s),'[]'::jsonb),
 'recent_payments',coalesce((SELECT jsonb_agg(s) FROM (SELECT p.id,p.invoice_id,p.payment_no,p.kind,p.amount_minor,p.currency,p.received_date,i.invoice_no,r.name AS record_name FROM payments p JOIN invoices i ON i.id=p.invoice_id JOIN crm_records r ON r.id=i.record_id ORDER BY p.created_at DESC,p.id LIMIT 6) s),'[]'::jsonb)
 )`, actor(r)).Scan(&data)
	if err != nil {
		crmError(w, err)
		return
	}
	respond(w, 200, data)
}
