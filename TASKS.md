# Tasks

Open **Work → Tasks** (`/dashboard/tasks`), or open a lead/client profile and
select **Tasks**. Both show the same stored tasks.

## Using tasks

- Create a task with a title, description, due date, priority, and up to 20
  assignees. Linking a lead or client is optional for general team work.
- Assign any enabled user, including someone still completing their invitation.
  Members can use the assignee picker without access to user administration.
  Disabled users cannot receive new assignments; existing assignments remain
  visible until removed.
- Switch between **List** and **Kanban**. Your preferred view is saved in this
  browser. Kanban columns are **To do**, **In progress**, **Done**, and **Cancelled**.
- Drag a card between columns, or use its status menu (also works on touch devices
  and with a keyboard). Click a task title to edit all its details.
- Filter by text, status, priority, assignee, or overdue work. Your account is
  labelled **(me)** in the assignee filter. Overdue uses the UTC calendar date;
  done and cancelled tasks are excluded.
- Lists and boards load 50 tasks at a time. **Load more** fetches the next page;
  the footer shows how many matching tasks are loaded. Column counts reflect
  loaded cards. Filters apply on the server across all tasks.
- Concurrent changes are protected by a version check. If another person changed
  a task, reload before saving. The editor's **Discard edits and reload** button
  retrieves the latest saved version.
- Task changes appear in the linked contact's activity history. Conversion keeps
  lead/client relationships visible without duplicating tasks.

All signed-in backoffice users can view and update team tasks and related CRM
records. Assignment records responsibility; it does not restrict visibility.
Task assignment does not send notification emails.

## Run / deploy

Restart the backend with `go run .` to create the new tables. Existing records are
preserved. Run the backoffice with `npm run dev`; deploy both backend and
backoffice for production. No new environment variables are required.

## Verification

Run `go test ./...` in `backend`, and `npm run build` in `backoffice`.
Set `TASKS_TEST_DATABASE_URL` to run the PostgreSQL workflow tests. These create
and remove a unique test schema without reading or changing existing records.
Tests cover validation, authentication, multiple assignees, disabled users,
concurrent updates, filters, pagination, lead conversion, and related documents.
