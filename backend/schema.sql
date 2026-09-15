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
