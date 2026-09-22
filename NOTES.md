# Notes

Open **Work → Notes** to search all shared notes. Open a lead or client and select
**Notes** to work with that contact's notes. Both views use the same records.

## Create and organise

- Choose **New note**, add a title and formatted body, then select a note type:
  **General**, **Meeting**, **Call**, **Decision**, or **Internal**. The editor
  supports headings, paragraphs, emphasis, bulleted and numbered lists, nested
  indentation, and undo/redo.
- **Related to → Lead or client** links the note to a CRM record. Creating from a
  profile selects that contact automatically.
- **Related to → Internal company note** stores a company note without a contact
  link. This setting is independent of the note type: a company meeting can be a
  Meeting note, for example.
- Search title, content, and contact name. Filter by type, contact/company scope,
  or archived notes. Results show 25 notes per page.
- Open a note in the document reading view to see its full formatted content and
  author/editor timestamps. Select **Edit note** to update it. Existing plain-text
  notes remain readable and can be formatted the next time they are edited. A concurrent edit gets a conflict message; use
  **Discard edits and reload** before continuing.
- **Archive note** hides it from the active directory. Use **Archived** and
  **Restore note** to bring it back. Notes are not permanently deleted.

All authenticated backoffice users can read and edit these team notes. Company
notes are internal to the backoffice, not private to their author. Notes are not
emailed or published on the public website.

Lead conversion preserves linked notes: the original lead and converted client
both show the relationship's notes. Create/edit/archive/restore actions appear in
the contact's activity history. Existing CRM brief fields and activity notes stay
where they are; they are not automatically copied into this module.

## Run and verify

Restart the Go backend with `go run .` to apply the additive notes-table migration.
Restart/redeploy the backoffice to load the new page and profile tab. No new
environment variables are needed.

Run `go test ./...` in `backend` and `npm run build` in `backoffice`.
`NOTES_TEST_DATABASE_URL` enables integration tests in an isolated temporary
PostgreSQL schema. Tests exercise contact/company notes, conversion, filters,
pagination, permissions, archive/restore, and concurrent edits.
