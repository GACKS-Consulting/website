# GACKS backoffice

Shared notes are available under **Work → Notes** and in each lead/client profile.
Choose a note type and link a contact or create an internal company note.
See [NOTES.md](NOTES.md).

Team tasks are available under **Work → Tasks**, with list/kanban views and user
assignment. Leads and clients open as full profiles with task and related-document
tabs. See [TASKS.md](TASKS.md).

The CRM is available under **CRM → Leads / Clients**. See [CRM.md](CRM.md) for the WhatsApp enquiry → call/proposal → client/failed workflow.

Quotations and invoices are available under **Billing → Quotations / Invoices**. See [BILLING.md](BILLING.md) for the editor, live PDF preview and quotation → invoice conversion.

Separate Next.js admin app (`backoffice`, port 3001), Go API (`backend`, port 8080), and PostgreSQL. Follows jove-travel's separate admin/API architecture and first-party event ingestion pattern. Scoped to website intelligence; it does not copy the travel CRM. Uses database-backed opaque sessions rather than jove's JWT/refresh-token pair.

## Run locally

This workspace now has a configured local `gacks` database at `127.0.0.1:55432`, stored in `.local/pgdata`, with connection settings saved in the ignored environment files. The sample login is `backdoor` / `backdoor`. From `backend`, use `go run .` (including the dot). From `backoffice`, use `npm run dev`.

If PostgreSQL is stopped, run this from the repository root in PowerShell:

```powershell
& 'C:/Program Files/PostgreSQL/18/bin/pg_ctl.exe' -D .local/pgdata -l .local/postgres.log -o '-p 55432 -h 127.0.0.1' start
```

For a fresh setup on another machine:

1. Create an empty PostgreSQL database named `gacks`.
2. Copy `backend/.env.example` to `backend/.env`. Set `DATABASE_URL`, `ADMIN_EMAIL`, a unique `ADMIN_PASSWORD` (12–72 bytes), and a random `ANALYTICS_INGEST_KEY` of at least 32 characters. The API creates its tables and first admin on startup. Changing the bootstrap password later does not reset an existing account.
3. In `backend`: `go run .`
4. Copy `backoffice/.env.example` to `backoffice/.env.local`. In `backoffice`: `npm ci`, then `npm run dev`.
5. Add the analytics variables from `web/.env.example` to `web/.env.local`, using the same ingestion key. In `web`: `npm run dev`.
6. Open http://localhost:3001 and sign in with the admin credentials you configured. Visit http://localhost:3000 to start collecting activity.

The supplied AstroVista theme was installed with `yarn dlx shadcn@latest add https://tweakcn.com/r/themes/cmlk6zefr000004lbe9jygsqc --yes`. The downloaded registry is saved as `backoffice/theme.json`. Theme tokens apply only to the backoffice. Dark mode is the default, including login. Explicit appearance choices persist in a cookie and are applied on the server to avoid a light flash.

The navigation uses the official shadcn sidebar (Radix), installed with `shadcn@latest add sidebar`. It supports desktop icon collapse and a mobile drawer. All website reports are grouped under Analytics at `/dashboard/analytics`; `/dashboard` redirects there. Generated CSS-variable utility syntax was adapted for Tailwind 4.

All backoffice UI uses shadcn components: buttons, inputs, labels, selects, cards, tables, charts (Recharts through the shadcn chart container and tooltip), progress, badges, avatars, breadcrumbs, dialogs, alerts, scroll areas, skeletons, and empty states. Layout uses Tailwind utilities; the former custom workspace stylesheet has been removed. Keep this convention for future work (see `backoffice/AGENTS.md`).

## Users and email invitations

Open **Administration → Users** (`/dashboard/users`). Existing accounts remain
administrators after the backend starts with the updated schema.

- Add a full name, email, and role. **Email a setup invitation** sends a single-use
  password link that expires in 72 hours. **Set a password now** creates an account
  immediately without sending an email. New passwords must be 12–72 bytes.
- Administrators manage users; members can use CRM, billing, and analytics.
- Edit names and roles, disable/re-enable accounts, and send another password
  invitation. Login emails are fixed. You cannot disable or demote yourself.
- Disabling an account revokes sessions and outstanding invitations. Changing
  roles revokes sessions. Completing password setup also revokes prior sessions.
- Latest login records successful sign-ins from this release onward; older logins
  cannot be reconstructed and display **Never** until the next sign-in.
- The table shows pending setup, sent/failed/expired/accepted invitations, and
  disabled accounts. A failed email does not delete the new account: fix SMTP and
  choose **Send invite**. Resends are limited to one successful send per minute.

Configure these variables on the **backend** service (not the website):

```env
BACKOFFICE_ORIGIN=https://backoffice.gacksconsulting.com
SMTP_HOST=<your SMTP provider hostname>
SMTP_PORT=587
SMTP_USERNAME=<your SMTP username>
SMTP_PASSWORD=<your SMTP password>
SMTP_FROM=GACKS Consulting <info@gacksconsulting.com>
COOKIE_SECURE=true
```

Use a sender verified with your email provider. SMTP requires STARTTLS on port
587, or implicit TLS on port 465. The variable names match Jove's SMTP settings;
credentials are not copied automatically. For local use keep
`BACKOFFICE_ORIGIN=http://localhost:3001` and `COOKIE_SECURE=false`. A localhost
invitation only opens on the computer running the backoffice.

Restart `go run .` to apply the additive database migration and SMTP settings.
Restart/redeploy the backoffice to pick up the new pages. In Dokploy redeploy
both backend and backoffice. Keep `BACKOFFICE_ORIGIN` identical in both services.
The public website does not need changes for user management.

Integration tests use `USERS_TEST_DATABASE_URL` and create/drop an isolated test
schema. Run `go test ./...` in `backend`; no real email is sent by the tests.

## Reports and collection

- Overview: unique visitors, page views, average active seconds per session, clicks, daily audience, sources, countries, devices.
- Visitors: latest 100 anonymous browser IDs within the selected period, search, and latest 500 journey events for each visitor across all time.
- Pages & sections: page views and section impressions. A section counts once per page mount after at least 15% is visible for one second.
- Interactions: button/link click labels and the page they came from.
- Periods: 7, 30 or 90 calendar days, including today, using UTC day boundaries. Ranked panels show the first eight results; the API returns up to 50.

The tracker batches every ten seconds and flushes on navigation/exit. Event UUIDs deduplicate delivery retries. Visitor IDs persist in local storage; session IDs use session storage and rotate after 30 minutes without recorded activity. Time counts only while visible and within 60 seconds of user activity. Browser timer throttling, blockers and network loss can cause undercounting. A visible tab is an engagement estimate, not proof of attention.

Referrals use only the external hostname or `utm_source`. No raw IPs, form values, emails, query strings or session replay are stored. Tracking respects DNT and Global Privacy Control. Anonymous IDs identify browsers, not named people or unique humans. Source/country/device counts can overlap if a visitor uses multiple values in the period. There is no historical import from existing Google Analytics; first-party reports begin when this collector is deployed.

Add `data-analytics-section="Services"` for stable section names, `data-analytics-label="Book a consultation"` for stable action names, or `data-analytics-ignore` on a subtree to exclude its clicks and sections. Avoid personal data in labels. Existing Google Analytics remains independent.

## Deployment

- Deploy the Go API with a persistent PostgreSQL database and the admin as a separate Next.js service (`npm run build`, `npm start`). Go build: `go build -o gacks-api .`.
- Set `BACKOFFICE_ORIGIN` to the exact HTTPS admin origin in both backend and backoffice; set `COOKIE_SECURE=true` in the backend. Login cookies are HttpOnly, SameSite Strict, expire after 12 hours, and logout revokes the stored session. All reporting endpoints verify the session. Passwords are bcrypt hashed. Login is limited to 20 attempts/minute per API process.
- Set the public website's `ANALYTICS_SITE_ORIGIN` to its exact canonical HTTPS origin. `ANALYTICS_BACKEND_URL` and `BACKEND_URL` point to the internal API. Keep the Go API private to the two Next.js servers and apply ingress request limits at the reverse proxy.
- Country is `Unknown` by default. Set `ANALYTICS_COUNTRY_HEADER=cf-ipcountry` or `x-vercel-ip-country` only if your trusted hosting proxy overwrites it and direct origin access is blocked. City lookup is not implemented. The browser timezone is not used as a substitute for location.
- Back up PostgreSQL. Apply a retention schedule suited to your needs, for example `DELETE FROM events WHERE created_at < now() - interval '180 days';` and `DELETE FROM sessions WHERE expires_at < now();` as a daily database task.
- There is no public signup or password reset email flow. To provision or reset an account, set `ADMIN_LOGIN` and `ADMIN_PASSWORD`, then run `go run ./cmd/create-admin` from `backend`. This stores a bcrypt hash and revokes that account's existing sessions.

## Verification

`cd backend; go test ./...` exercises event validation and unauthenticated/origin/ingestion access gates. `cd backoffice; npm run build` builds and type-checks the admin. `cd web; npx tsc --noEmit` checks the website integration.
