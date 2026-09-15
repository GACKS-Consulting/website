CREATE TABLE IF NOT EXISTS admins (email text PRIMARY KEY, password_hash text NOT NULL);
CREATE TABLE IF NOT EXISTS sessions (token_hash text PRIMARY KEY, email text NOT NULL REFERENCES admins(email), expires_at timestamptz NOT NULL);
-- Additive migration: preserve existing logins and grant them administrator access.
ALTER TABLE admins ADD COLUMN IF NOT EXISTS id uuid NOT NULL DEFAULT gen_random_uuid();
CREATE UNIQUE INDEX IF NOT EXISTS admins_id ON admins(id);
ALTER TABLE admins ADD COLUMN IF NOT EXISTS full_name text NOT NULL DEFAULT '';
ALTER TABLE admins ADD COLUMN IF NOT EXISTS role text NOT NULL DEFAULT 'admin' CHECK (role IN ('admin','member'));
ALTER TABLE admins ADD COLUMN IF NOT EXISTS disabled boolean NOT NULL DEFAULT false;
ALTER TABLE admins ADD COLUMN IF NOT EXISTS created_at timestamptz NOT NULL DEFAULT now();
ALTER TABLE admins ADD COLUMN IF NOT EXISTS last_login_at timestamptz;
ALTER TABLE admins ADD COLUMN IF NOT EXISTS invite_sent_at timestamptz;
ALTER TABLE admins ADD COLUMN IF NOT EXISTS invite_expires_at timestamptz;
ALTER TABLE admins ADD COLUMN IF NOT EXISTS invite_token_hash text;
ALTER TABLE admins ADD COLUMN IF NOT EXISTS invite_status text NOT NULL DEFAULT 'none';
CREATE UNIQUE INDEX IF NOT EXISTS admins_invite_token ON admins(invite_token_hash) WHERE invite_token_hash IS NOT NULL;
CREATE TABLE IF NOT EXISTS events (
 id uuid PRIMARY KEY, visitor_id uuid NOT NULL, session_id uuid NOT NULL,
 kind text NOT NULL CHECK(kind IN ('page_view','engagement','click','section_view')),
 path text NOT NULL, label text NOT NULL DEFAULT '', seconds double precision NOT NULL DEFAULT 0,
 source text NOT NULL DEFAULT '', country text NOT NULL DEFAULT '', device text NOT NULL DEFAULT '',
 created_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS events_created ON events(created_at);
CREATE INDEX IF NOT EXISTS events_visitor ON events(visitor_id, created_at);

CREATE TABLE IF NOT EXISTS crm_records (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
 kind text NOT NULL CHECK (kind IN ('lead','client')),
 name text NOT NULL, company text NOT NULL DEFAULT '', phone text NOT NULL DEFAULT '', email text NOT NULL DEFAULT '',
 source text NOT NULL DEFAULT 'WhatsApp', campaign text NOT NULL DEFAULT '', interest text NOT NULL DEFAULT '',
 value_minor bigint NOT NULL DEFAULT 0 CHECK (value_minor BETWEEN 0 AND 999999999999), currency text NOT NULL DEFAULT 'MUR',
 stage text NOT NULL DEFAULT 'new' CHECK (stage IN ('new','contacted','call','proposal','won','lost')),
 lost_reason text NOT NULL DEFAULT '', next_follow_up date, notes text NOT NULL DEFAULT '',
 origin_lead_id uuid UNIQUE REFERENCES crm_records(id), version integer NOT NULL DEFAULT 1,
 created_at timestamptz NOT NULL DEFAULT now(), updated_at timestamptz NOT NULL DEFAULT now(),
 CHECK (kind='lead' OR stage='won'), CHECK (stage<>'lost' OR length(trim(lost_reason))>0),
 CHECK (kind='client' OR origin_lead_id IS NULL)
);
CREATE INDEX IF NOT EXISTS crm_records_kind_updated ON crm_records(kind, updated_at DESC);
CREATE INDEX IF NOT EXISTS crm_records_follow_up ON crm_records(next_follow_up) WHERE stage NOT IN ('won','lost');
CREATE TABLE IF NOT EXISTS crm_activities (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(), record_id uuid NOT NULL REFERENCES crm_records(id),
 kind text NOT NULL CHECK (kind IN ('created','updated','stage','converted','note','whatsapp','call','proposal')),
 body text NOT NULL, link text NOT NULL DEFAULT '', actor text NOT NULL,
 created_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS crm_activities_record ON crm_activities(record_id, created_at DESC);

CREATE TABLE IF NOT EXISTS notes (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
 title text NOT NULL, body text NOT NULL,
 note_type text NOT NULL DEFAULT 'general' CHECK(note_type IN ('general','meeting','call','decision','internal')),
 record_id uuid REFERENCES crm_records(id),
 archived boolean NOT NULL DEFAULT false, version integer NOT NULL DEFAULT 1,
 created_by text NOT NULL REFERENCES admins(email), updated_by text NOT NULL REFERENCES admins(email),
 created_at timestamptz NOT NULL DEFAULT now(), updated_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS notes_record ON notes(record_id,updated_at DESC);
CREATE INDEX IF NOT EXISTS notes_type_archive ON notes(note_type,archived,updated_at DESC);

CREATE TABLE IF NOT EXISTS tasks (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
 title text NOT NULL, description text NOT NULL DEFAULT '',
 record_id uuid REFERENCES crm_records(id),
 status text NOT NULL DEFAULT 'pending' CHECK(status IN ('pending','in_progress','done','cancelled')),
 priority text NOT NULL DEFAULT 'normal' CHECK(priority IN ('low','normal','high','urgent')),
 due_date date, version integer NOT NULL DEFAULT 1,
 created_by text NOT NULL REFERENCES admins(email), updated_by text NOT NULL REFERENCES admins(email),
 created_at timestamptz NOT NULL DEFAULT now(), updated_at timestamptz NOT NULL DEFAULT now()
);
CREATE TABLE IF NOT EXISTS task_assignees (
 task_id uuid NOT NULL REFERENCES tasks(id) ON DELETE CASCADE,
 user_id uuid NOT NULL REFERENCES admins(id), PRIMARY KEY(task_id,user_id)
);
CREATE INDEX IF NOT EXISTS tasks_record ON tasks(record_id);
CREATE INDEX IF NOT EXISTS tasks_status_due ON tasks(status,due_date);
CREATE INDEX IF NOT EXISTS task_assignees_user ON task_assignees(user_id,task_id);

CREATE SEQUENCE IF NOT EXISTS quotations_no_seq;
CREATE SEQUENCE IF NOT EXISTS invoices_no_seq;
CREATE OR REPLACE FUNCTION gacks_friendly_id(prefix text, seq regclass) RETURNS text
LANGUAGE sql AS $$ SELECT prefix || '-' || lpad(nextval(seq)::text, 6, '0') $$;

CREATE TABLE IF NOT EXISTS quotations (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
 quotation_no text NOT NULL UNIQUE DEFAULT gacks_friendly_id('QUO','quotations_no_seq'),
 record_id uuid NOT NULL REFERENCES crm_records(id),
 status text NOT NULL DEFAULT 'draft' CHECK (status IN ('draft','sent','accepted','declined')),
 currency text NOT NULL DEFAULT 'MUR' CHECK (currency IN ('MUR','USD','EUR','GBP','AED')),
 issue_date date NOT NULL DEFAULT CURRENT_DATE, valid_until date,
 discount_percent numeric(5,2) NOT NULL DEFAULT 0 CHECK (discount_percent BETWEEN 0 AND 100),
 notes text NOT NULL DEFAULT '', version integer NOT NULL DEFAULT 1,
 created_at timestamptz NOT NULL DEFAULT now(), updated_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS quotations_record ON quotations(record_id, updated_at DESC);
CREATE INDEX IF NOT EXISTS quotations_updated ON quotations(updated_at DESC);

CREATE TABLE IF NOT EXISTS quotation_items (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
 quotation_id uuid NOT NULL REFERENCES quotations(id) ON DELETE CASCADE,
 description text NOT NULL, quantity numeric(10,2) NOT NULL DEFAULT 1 CHECK (quantity > 0),
 unit_price_minor bigint NOT NULL DEFAULT 0 CHECK (unit_price_minor BETWEEN 0 AND 999999999999),
 sort_order integer NOT NULL DEFAULT 0
);
CREATE INDEX IF NOT EXISTS quotation_items_quotation ON quotation_items(quotation_id, sort_order);

CREATE TABLE IF NOT EXISTS invoices (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
 invoice_no text NOT NULL UNIQUE DEFAULT gacks_friendly_id('INV','invoices_no_seq'),
 record_id uuid NOT NULL REFERENCES crm_records(id),
 quotation_id uuid UNIQUE REFERENCES quotations(id),
 status text NOT NULL DEFAULT 'draft' CHECK (status IN ('draft','sent','paid','void')),
 currency text NOT NULL DEFAULT 'MUR' CHECK (currency IN ('MUR','USD','EUR','GBP','AED')),
 issue_date date NOT NULL DEFAULT CURRENT_DATE, due_date date,
 discount_percent numeric(5,2) NOT NULL DEFAULT 0 CHECK (discount_percent BETWEEN 0 AND 100),
 notes text NOT NULL DEFAULT '', version integer NOT NULL DEFAULT 1,
 created_at timestamptz NOT NULL DEFAULT now(), updated_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS invoices_record ON invoices(record_id, updated_at DESC);
CREATE INDEX IF NOT EXISTS invoices_updated ON invoices(updated_at DESC);
CREATE INDEX IF NOT EXISTS invoices_due ON invoices(due_date) WHERE status NOT IN ('paid','void');

CREATE TABLE IF NOT EXISTS invoice_items (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
 invoice_id uuid NOT NULL REFERENCES invoices(id) ON DELETE CASCADE,
 description text NOT NULL, quantity numeric(10,2) NOT NULL DEFAULT 1 CHECK (quantity > 0),
 unit_price_minor bigint NOT NULL DEFAULT 0 CHECK (unit_price_minor BETWEEN 0 AND 999999999999),
 sort_order integer NOT NULL DEFAULT 0
);
CREATE INDEX IF NOT EXISTS invoice_items_invoice ON invoice_items(invoice_id, sort_order);

ALTER TABLE invoices DROP CONSTRAINT IF EXISTS invoices_status_check;
ALTER TABLE invoices ADD CONSTRAINT invoices_status_check CHECK(status IN ('draft','sent','partially_paid','paid','void'));
CREATE SEQUENCE IF NOT EXISTS payments_no_seq;
CREATE TABLE IF NOT EXISTS payments (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
 payment_no text NOT NULL UNIQUE DEFAULT gacks_friendly_id('PAY','payments_no_seq'),
 request_id uuid NOT NULL UNIQUE,
 invoice_id uuid NOT NULL REFERENCES invoices(id),
 kind text NOT NULL CHECK(kind IN ('payment','refund')),
 amount_minor bigint NOT NULL CHECK(amount_minor>0 AND amount_minor<=999999999999),
 currency text NOT NULL, method text NOT NULL CHECK(method IN ('cash','bank_transfer','cheque')),
 received_date date NOT NULL, reference text NOT NULL DEFAULT '', notes text NOT NULL DEFAULT '',
 created_by text NOT NULL REFERENCES admins(email), created_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS payments_invoice ON payments(invoice_id,received_date DESC);
CREATE OR REPLACE VIEW invoice_balances AS
 SELECT i.id,round(coalesce(x.subtotal,0)*(1-i.discount_percent/100)) AS total_minor,
 coalesce(p.net,0) AS paid_minor,coalesce(p.count,0) AS payment_count,
 (i.status='paid' AND coalesce(p.count,0)=0) AS legacy_paid,
 CASE WHEN i.status IN ('void','paid') THEN 0 ELSE greatest(0,round(coalesce(x.subtotal,0)*(1-i.discount_percent/100))-coalesce(p.net,0)) END AS balance_minor
 FROM invoices i
 LEFT JOIN LATERAL (SELECT sum(quantity*unit_price_minor) AS subtotal FROM invoice_items WHERE invoice_id=i.id) x ON true
 LEFT JOIN LATERAL (SELECT sum(CASE WHEN kind='payment' THEN amount_minor ELSE -amount_minor END) AS net,count(*) AS count FROM payments WHERE invoice_id=i.id) p ON true;

CREATE SEQUENCE IF NOT EXISTS finance_no_seq;
CREATE TABLE IF NOT EXISTS finance_entries (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
 entry_no text NOT NULL UNIQUE DEFAULT gacks_friendly_id('FIN','finance_no_seq'),
 request_id uuid NOT NULL UNIQUE,
 direction text NOT NULL CHECK(direction IN ('in','out')),
 category text NOT NULL,
 description text NOT NULL DEFAULT '',
 amount_minor bigint NOT NULL CHECK(amount_minor>0 AND amount_minor<=999999999999),
 currency text NOT NULL,
 method text NOT NULL CHECK(method IN ('cash','bank_transfer','cheque','card','other')),
 entry_date date NOT NULL,
 record_id uuid REFERENCES crm_records(id),
 reference text NOT NULL DEFAULT '', notes text NOT NULL DEFAULT '',
 created_by text NOT NULL REFERENCES admins(email),
 created_at timestamptz NOT NULL DEFAULT now(),
 -- Money records are never hard-deleted; a removal stays auditable.
 deleted_at timestamptz, deleted_by text REFERENCES admins(email)
);
CREATE INDEX IF NOT EXISTS finance_entries_date ON finance_entries(entry_date DESC, created_at DESC, id);
CREATE INDEX IF NOT EXISTS finance_entries_record ON finance_entries(record_id);

CREATE SEQUENCE IF NOT EXISTS budget_no_seq;
CREATE TABLE IF NOT EXISTS budget_pots (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
 pot_no text NOT NULL UNIQUE DEFAULT gacks_friendly_id('POT','budget_no_seq'),
 name text NOT NULL, description text NOT NULL DEFAULT '',
 allocated_minor bigint NOT NULL CHECK(allocated_minor>0 AND allocated_minor<=999999999999),
 currency text NOT NULL,
 status text NOT NULL DEFAULT 'open' CHECK(status IN ('open','closed')),
 version integer NOT NULL DEFAULT 1,
 created_by text NOT NULL REFERENCES admins(email),
 created_at timestamptz NOT NULL DEFAULT now(),
 updated_at timestamptz NOT NULL DEFAULT now(),
 closed_at timestamptz, closed_by text REFERENCES admins(email)
);
CREATE INDEX IF NOT EXISTS budget_pots_status ON budget_pots(status, created_at DESC);
-- A pot earmarks money for a purpose; spending is tagged to it from the ledger.
ALTER TABLE finance_entries ADD COLUMN IF NOT EXISTS pot_id uuid REFERENCES budget_pots(id);
CREATE INDEX IF NOT EXISTS finance_entries_pot ON finance_entries(pot_id) WHERE pot_id IS NOT NULL;
-- Money out draws a pot down; money tagged back in (a supplier refund) restores it.
CREATE OR REPLACE VIEW budget_pot_totals AS
 SELECT p.id,
 coalesce(sum(CASE WHEN f.direction='out' THEN f.amount_minor ELSE -f.amount_minor END),0) AS spent_minor,
 count(f.id) AS entry_count
 FROM budget_pots p
 LEFT JOIN finance_entries f ON f.pot_id=p.id AND f.deleted_at IS NULL
 GROUP BY p.id;

CREATE SEQUENCE IF NOT EXISTS projects_no_seq;
CREATE TABLE IF NOT EXISTS projects (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
 project_no text NOT NULL UNIQUE DEFAULT gacks_friendly_id('PRJ','projects_no_seq'),
 name text NOT NULL, description text NOT NULL DEFAULT '',
 -- No linked record means an internal project.
 record_id uuid REFERENCES crm_records(id),
 status text NOT NULL DEFAULT 'planned' CHECK(status IN ('planned','active','on_hold','done','cancelled')),
 start_date date, due_date date,
 version integer NOT NULL DEFAULT 1,
 created_by text NOT NULL REFERENCES admins(email), updated_by text NOT NULL REFERENCES admins(email),
 created_at timestamptz NOT NULL DEFAULT now(), updated_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS projects_status ON projects(status, due_date);
CREATE INDEX IF NOT EXISTS projects_record ON projects(record_id);
-- Progress comes from the tasks a project contains, so both share one table.
ALTER TABLE tasks ADD COLUMN IF NOT EXISTS project_id uuid REFERENCES projects(id);
CREATE INDEX IF NOT EXISTS tasks_project ON tasks(project_id) WHERE project_id IS NOT NULL;
CREATE OR REPLACE VIEW project_progress AS
 SELECT p.id,
 count(t.id) FILTER (WHERE t.status<>'cancelled') AS task_count,
 count(t.id) FILTER (WHERE t.status='done') AS done_count,
 count(t.id) FILTER (WHERE t.status NOT IN ('done','cancelled') AND t.due_date<CURRENT_DATE) AS overdue_count,
 CASE WHEN count(t.id) FILTER (WHERE t.status<>'cancelled')=0 THEN 0
  ELSE round(100.0*count(t.id) FILTER (WHERE t.status='done')
   /count(t.id) FILTER (WHERE t.status<>'cancelled')) END AS percent_done
 FROM projects p LEFT JOIN tasks t ON t.project_id=p.id
 GROUP BY p.id;

-- Manual finance entries are editable, with the usual optimistic concurrency.
ALTER TABLE finance_entries ADD COLUMN IF NOT EXISTS version integer NOT NULL DEFAULT 1;
ALTER TABLE finance_entries ADD COLUMN IF NOT EXISTS updated_at timestamptz NOT NULL DEFAULT now();
ALTER TABLE finance_entries ADD COLUMN IF NOT EXISTS updated_by text REFERENCES admins(email);
