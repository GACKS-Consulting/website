# GACKS billing

Open **Billing → Quotations** or **Billing → Invoices** in the backoffice. Both bill an existing CRM lead or client — there is no standalone contact entry, so add the lead or client first under **CRM**.

## Workflow

1. From a quotation or invoice list, **New quotation** / **New invoice** opens a two-pane editor: the form on the left, a live PDF preview on the right that updates automatically (~450ms after you stop typing) as you edit contact, dates, line items, discount and notes. **Download PDF** produces the exact same document.
2. Line items are free-text: description, quantity and unit price. There is no product/service catalog and no VAT — GACKS is not VAT-registered. A single discount percentage applies to the whole document.
3. Quotations move **Draft → Sent → Accepted / Declined**. Invoices move **Draft → Sent → Paid / Void**. Status changes and creation are logged to the linked CRM record's activity history (the existing `proposal`/`stage`/`converted` activity kinds), so a quotation being sent or an invoice being paid shows up right in that lead or client's timeline.
4. Once a quotation is **Accepted**, **Convert to invoice** creates a linked invoice with the same line items. Conversion is idempotent — converting an already-converted quotation returns the existing invoice rather than creating a duplicate. An invoice created this way keeps a reference back to its source quotation number.
5. Invoices can also be created directly (not from a quotation) for a client who doesn't need a formal quote first.

## Documents and numbering

`backend/schema.sql` creates `quotations`, `quotation_items`, `invoices` and `invoice_items` on API startup. Document numbers (`QUO-000001`, `INV-000001`, …) come from a shared `gacks_friendly_id()` Postgres helper backed by per-document sequences. Money is stored in minor units with the same currency list as the CRM (MUR/USD/EUR/GBP/AED). Edits check an integer `version` to prevent overwriting someone else's changes, and saving a document replaces its line items wholesale in one transaction (there is nothing to preserve across an edit — descriptions are free text, not references into a catalog that could drift).

Contact details (name, company, phone, email) are always read live from the linked CRM record, not frozen on the document, so correcting a typo in a client's phone number is reflected on quotations/invoices immediately.

## PDF

PDFs are generated entirely client-side with `jsPDF` (`backoffice/src/lib/document-pdf.ts`) — there is no server-side rendering. The editor keeps a small in-memory draft built from the current form state, regenerates the PDF blob after a debounce, and swaps it into a double-buffered `<iframe>` pair to avoid any flash. The GACKS logo is rasterized at runtime from `/gacks-logo.svg` so the PDF always matches the real logo file. The letterhead uses brand blue/yellow and Helvetica (jsPDF's built-in fonts only — Figtree/Instrument Serif are not embedded).

## Verification

`cd backend && go test ./...` covers quotation/invoice validation, auth/origin gates, and (with `CRM_TEST_DATABASE_URL` set) a database workflow test covering create → status changes → idempotent conversion. `cd backoffice && npm run build` builds and type-checks the admin.
