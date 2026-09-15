# GACKS CRM

Open **CRM → Leads** or **CRM → Clients** in the backoffice. Both use the existing login, PostgreSQL database, and shadcn components.

## Your workflow

1. Someone enquires on WhatsApp: **Add lead** with their name, phone/email, service, source and ad campaign.
2. Set a **next follow-up** date and estimated value (MUR by default).
3. Open the lead and choose **Edit lead** to move through **New enquiry → Contacted → Call → Proposal**. Stages can be skipped to match the actual conversation.
4. In **Activity & history**, log notes, WhatsApp conversations, call outcomes and proposals. An optional link can point to the proposal document. These are manual records; no messages are sent and no WhatsApp inbox integration is configured.
5. When agreed, choose **Convert to client**. The lead stays in the pipeline as **Won / client**, and a linked client appears in **Clients**. Its contact details, opportunity, brief and previous lead activity remain available. The old lead follow-up is cleared; schedule the client's next follow-up separately.
6. If it does not work out, edit the stage to **Failed** and record the reason. To revisit it later, change the stage back to an open stage.

Existing clients can also be added directly. Won leads preserve the original opportunity; update their linked client instead.

## Finding work

- Search by name, company, phone, email or campaign.
- Filter leads by stage, or use **Follow-ups due** (today and overdue, based on the database's UTC date).
- Lists show 25 records per page. Summary cards count all leads/clients in the corresponding section, independent of the current search/filter.
- Profiles show the latest 500 activity entries, newest first. Client history also includes the originating lead's entries.
- Source and campaign are entered manually; there is no automatic attribution link to website analytics yet.

## Storage and validation

`backend/schema.sql` creates `crm_records` and `crm_activities` on API startup. Records store money in minor units, and edits check an integer version to prevent overwriting someone else's changes. Conversion runs in one database transaction with a locked lead and a unique originating-lead reference, so repeated/concurrent conversions return the same client. All CRM endpoints require a valid session and all writes require the configured backoffice origin.

Run `go test ./...` from `backend`. To also run database integration tests, set `CRM_TEST_DATABASE_URL` to a dedicated PostgreSQL test database. The test covers validation, auth/origin checks, stale edits, proposal history, duplicate conversion and failed/reopened leads. Browser verification covers creating, editing and converting a lead, history retention, filters and mobile layouts.
## Lead and client profiles

Click a contact's name to open its full profile at
`/dashboard/crm/leads/<id>` or `/dashboard/crm/clients/<id>`.
Old `?record=<id>` links redirect to the profile.

- **Overview & activity**: contact details, notes, follow-up, editing, conversion,
  and the conversation/activity history.
- **Tasks**: create and edit work for that contact, assign one or more users,
  choose priority and due date, and use list or kanban view.
- **Related records**: open linked quotations and invoices. After lead conversion,
  both profiles include documents and tasks from the original lead and client.

Tasks are also available in **Work → Tasks**. See [TASKS.md](TASKS.md).
