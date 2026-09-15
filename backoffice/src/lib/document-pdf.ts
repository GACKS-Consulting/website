import { jsPDF } from "jspdf";
import { formatMoney, displayDate } from "./crm";
import {
  computeTotals,
  quotationAPI,
  invoiceAPI,
  type DocumentItem,
  type DocumentKind,
  type QuotationDetail,
  type InvoiceDetail,
} from "./documents";

const BRAND_BLUE = "#1B46F4";
const BRAND_YELLOW = "#FACC15";
const INK = "#0A090B";
const INK_SOFT = "#2B2F32";
const MUTED = "#5E6366";
const LINE = "#DDE2E5";
const PAPER_TINT = "#F4F4F1";
const WHITE = "#FFFFFF";

const PAGE_WIDTH = 210;
const PAGE_HEIGHT = 297;
const MARGIN = 18;
const CONTENT_WIDTH = PAGE_WIDTH - MARGIN * 2;
const RIGHT = PAGE_WIDTH - MARGIN;
const FOOTER_TOP = PAGE_HEIGHT - 36;

let logoDataUrlPromise: Promise<string> | null = null;
function getLogoDataUrl(): Promise<string> {
  if (!logoDataUrlPromise) {
    logoDataUrlPromise = new Promise((resolve, reject) => {
      const img = new Image();
      img.onload = () => {
        const size = 256;
        const canvas = document.createElement("canvas");
        canvas.width = size;
        canvas.height = size;
        const ctx = canvas.getContext("2d");
        if (!ctx) {
          reject(new Error("Canvas unavailable"));
          return;
        }
        ctx.drawImage(img, 0, 0, size, size);
        resolve(canvas.toDataURL("image/png"));
      };
      img.onerror = () => reject(new Error("Could not load logo"));
      img.src = "/gacks-logo.svg";
    });
  }
  return logoDataUrlPromise;
}

/** Row amounts drop the currency code — the column headers carry it. */
function formatAmount(minor: number) {
  return new Intl.NumberFormat("en", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(minor / 100);
}

export type DocumentPdfInput = {
  kind: DocumentKind;
  docNo: string;
  issueDate: string;
  secondaryDateLabel: string;
  secondaryDate: string | null;
  billTo: { name: string; company: string; phone: string; email: string };
  items: DocumentItem[];
  discountPercent: number;
  currency: string;
  notes: string;
};

/** Small uppercase letter-spaced label — the brand's "eyebrow". */
function eyebrow(
  doc: jsPDF,
  text: string,
  x: number,
  y: number,
  color = MUTED,
  align?: "right",
) {
  doc.setFont("helvetica", "bold");
  doc.setFontSize(7);
  doc.setTextColor(color);
  doc.text(text.toUpperCase(), x, y, { charSpace: 0.45, align });
}

/** Blue + yellow accent marks sitting on a full-width hairline. */
function accentRule(doc: jsPDF, y: number) {
  doc.setDrawColor(LINE);
  doc.setLineWidth(0.3);
  doc.line(MARGIN, y, RIGHT, y);
  doc.setFillColor(BRAND_BLUE);
  doc.rect(MARGIN, y - 0.6, 22, 1.2, "F");
  doc.setFillColor(BRAND_YELLOW);
  doc.rect(MARGIN + 23.5, y - 0.6, 6, 1.2, "F");
}

/** Page 1 masthead: logo on white, wordmark left, document title right. */
function drawMasthead(doc: jsPDF, logo: string | null, kind: DocumentKind, docNo: string) {
  if (logo) doc.addImage(logo, "PNG", MARGIN, 16, 13, 13);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(14);
  doc.setTextColor(INK);
  doc.text("GACKS", MARGIN + 17, 23);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(8);
  doc.setTextColor(MUTED);
  doc.text("Software consulting  ·  Mauritius", MARGIN + 17, 28);

  doc.setFont("helvetica", "bold");
  doc.setFontSize(22);
  doc.setTextColor(INK);
  doc.text(kind === "quotation" ? "Quotation" : "Invoice", RIGHT, 24, { align: "right" });
  eyebrow(doc, docNo, RIGHT, 29.5, BRAND_BLUE, "right");

  accentRule(doc, 38);
}

/** Compact running header for pages 2+. */
function drawRunningHeader(doc: jsPDF, logo: string | null, kind: DocumentKind, docNo: string) {
  if (logo) doc.addImage(logo, "PNG", MARGIN, 14, 8, 8);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(10);
  doc.setTextColor(INK);
  doc.text("GACKS", MARGIN + 11, 20);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(8.5);
  doc.setTextColor(MUTED);
  doc.text(
    `${kind === "quotation" ? "Quotation" : "Invoice"}  ·  ${docNo}`,
    RIGHT,
    20,
    { align: "right" },
  );
  accentRule(doc, 26);
}

function drawFooter(
  doc: jsPDF,
  kind: DocumentKind,
  docNo: string,
  currency: string,
  hasValidUntil: boolean,
  page: number,
  pages: number,
) {
  doc.setDrawColor(LINE);
  doc.setLineWidth(0.3);
  doc.line(MARGIN, FOOTER_TOP, RIGHT, FOOTER_TOP);

  doc.setFont("helvetica", "normal");
  doc.setFontSize(8);
  doc.setTextColor(MUTED);
  const terms =
    kind === "quotation"
      ? `${hasValidUntil ? "This quotation is valid until the date shown above. " : ""}Prices are in ${currency} and exclude third-party subscriptions unless stated.`
      : "Payment is due within 14 days of the invoice date. Late payments may incur a 2% monthly surcharge.";
  const termLines = doc.splitTextToSize(terms, CONTENT_WIDTH);
  doc.text(termLines, MARGIN, FOOTER_TOP + 6);
  if (kind === "invoice") {
    doc.text(
      "Bank details to follow — contact info@gacksconsulting.com",
      MARGIN,
      FOOTER_TOP + 7 + termLines.length * 4,
    );
  }

  const baseline = PAGE_HEIGHT - 10;
  doc.setFontSize(7.5);
  doc.setFont("helvetica", "bold");
  doc.setTextColor(INK);
  doc.text("GACKS Consulting", MARGIN, baseline);
  const offset = doc.getTextWidth("GACKS Consulting");
  doc.setFont("helvetica", "normal");
  doc.setTextColor(MUTED);
  doc.text(
    "  ·  Mauritius  ·  info@gacksconsulting.com  ·  +230 5 801 8214",
    MARGIN + offset,
    baseline,
  );
  doc.text(`${docNo}  ·  Page ${page} of ${pages}`, RIGHT, baseline, { align: "right" });
}

export async function buildDocumentPdf(input: DocumentPdfInput): Promise<Blob> {
  const doc = new jsPDF({ unit: "mm", format: "a4" });
  let logo: string | null = null;
  try {
    logo = await getLogoDataUrl();
  } catch {
    logo = null;
  }
  drawMasthead(doc, logo, input.kind, input.docNo);

  // ---- Bill to (left) + dates (right) --------------------------------------
  const metaTop = 50;
  eyebrow(doc, "Bill to", MARGIN, metaTop);
  let leftY = metaTop + 7;
  doc.setFont("helvetica", "bold");
  doc.setFontSize(11);
  doc.setTextColor(INK);
  doc.text(input.billTo.name || "—", MARGIN, leftY);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(9);
  doc.setTextColor(MUTED);
  if (input.billTo.company) {
    leftY += 5;
    doc.text(input.billTo.company, MARGIN, leftY);
  }
  const contactLine = [input.billTo.phone, input.billTo.email]
    .filter(Boolean)
    .join("  ·  ");
  if (contactLine) {
    leftY += 4.5;
    doc.text(contactLine, MARGIN, leftY);
  }

  const dateCols = [
    { label: "Issue date", value: displayDate(input.issueDate) || "—" },
    { label: input.secondaryDateLabel, value: displayDate(input.secondaryDate) || "—" },
  ];
  const colGap = 46;
  dateCols.forEach((col, i) => {
    const x = RIGHT - colGap * (dateCols.length - 1 - i);
    eyebrow(doc, col.label, x, metaTop, MUTED, "right");
    doc.setFont("helvetica", "normal");
    doc.setFontSize(10);
    doc.setTextColor(INK);
    doc.text(col.value, x, metaTop + 7, { align: "right" });
  });

  // ---- Line items -----------------------------------------------------------
  let y = Math.max(leftY, metaTop + 7) + 16;
  const descWidth = 82;
  const tableCols = [
    { label: "Description", x: MARGIN + 3, align: undefined },
    { label: "Qty", x: MARGIN + 100, align: "right" as const },
    { label: `Unit price (${input.currency})`, x: MARGIN + 137, align: "right" as const },
    { label: `Total (${input.currency})`, x: RIGHT - 3, align: "right" as const },
  ];
  function drawTableHeader() {
    doc.setFillColor(PAPER_TINT);
    doc.rect(MARGIN, y - 5.5, CONTENT_WIDTH, 8, "F");
    tableCols.forEach((col) => eyebrow(doc, col.label, col.x, y, INK_SOFT, col.align));
    y += 9;
  }
  drawTableHeader();

  for (const item of input.items) {
    // Set the row font before measuring — drawTableHeader leaves the eyebrow font active.
    doc.setFont("helvetica", "normal");
    doc.setFontSize(9.5);
    const lines = doc.splitTextToSize(item.description, descWidth);
    const rowHeight = Math.max(8, lines.length * 4.6 + 3.4);
    if (y + rowHeight > FOOTER_TOP - 34) {
      doc.addPage();
      drawRunningHeader(doc, logo, input.kind, input.docNo);
      y = 42;
      drawTableHeader();
      doc.setFont("helvetica", "normal");
      doc.setFontSize(9.5);
    }
    doc.setTextColor(INK);
    doc.text(lines, tableCols[0].x, y);
    doc.setTextColor(INK_SOFT);
    doc.text(String(item.quantity), tableCols[1].x, y, { align: "right" });
    doc.text(formatAmount(item.unit_price_minor), tableCols[2].x, y, { align: "right" });
    doc.setTextColor(INK);
    doc.text(
      formatAmount(Math.round(item.quantity * item.unit_price_minor)),
      tableCols[3].x,
      y,
      { align: "right" },
    );
    y += rowHeight;
    doc.setDrawColor(LINE);
    doc.setLineWidth(0.25);
    doc.line(MARGIN, y - 3.4, RIGHT, y - 3.4);
  }

  // ---- Totals ---------------------------------------------------------------
  const { subtotalMinor, totalMinor } = computeTotals(input.items, input.discountPercent);
  const totalsWidth = 82;
  const totalsLeft = RIGHT - totalsWidth;
  const totalsHeight = input.discountPercent > 0 ? 32 : 26;
  if (y + totalsHeight > FOOTER_TOP - 4) {
    doc.addPage();
    drawRunningHeader(doc, logo, input.kind, input.docNo);
    y = 42;
  }
  y += 5;
  doc.setFont("helvetica", "normal");
  doc.setFontSize(9.5);
  doc.setTextColor(MUTED);
  doc.text("Subtotal", totalsLeft, y);
  doc.setTextColor(INK);
  doc.text(formatMoney(subtotalMinor, input.currency), RIGHT, y, { align: "right" });
  if (input.discountPercent > 0) {
    y += 6;
    doc.setTextColor(MUTED);
    doc.text(`Discount (${input.discountPercent}%)`, totalsLeft, y);
    doc.setTextColor(INK);
    doc.text(`-${formatMoney(subtotalMinor - totalMinor, input.currency)}`, RIGHT, y, {
      align: "right",
    });
  }

  // Blue total band — the brand's CTA banner, shrunk to a line item.
  y += 6;
  doc.setFillColor(BRAND_BLUE);
  doc.roundedRect(totalsLeft, y, totalsWidth, 13, 1.8, 1.8, "F");
  doc.setFont("helvetica", "bold");
  doc.setFontSize(10);
  doc.setTextColor(WHITE);
  doc.text(input.kind === "quotation" ? "Total" : "Amount due", totalsLeft + 5, y + 8.4);
  doc.setFontSize(12);
  doc.text(formatMoney(totalMinor, input.currency), RIGHT - 5, y + 8.6, { align: "right" });
  y += 13;

  // ---- Notes ----------------------------------------------------------------
  if (input.notes) {
    y += 14;
    const noteLines = doc.splitTextToSize(input.notes, CONTENT_WIDTH - 12);
    const noteHeight = noteLines.length * 4.6 + 14;
    if (y + noteHeight > FOOTER_TOP - 4) {
      doc.addPage();
      drawRunningHeader(doc, logo, input.kind, input.docNo);
      y = 46;
    }
    doc.setFillColor(PAPER_TINT);
    doc.rect(MARGIN, y - 6, CONTENT_WIDTH, noteHeight, "F");
    doc.setFillColor(BRAND_BLUE);
    doc.rect(MARGIN, y - 6, 1.2, noteHeight, "F");
    eyebrow(doc, "Notes", MARGIN + 6, y);
    doc.setFont("helvetica", "normal");
    doc.setFontSize(9);
    doc.setTextColor(INK_SOFT);
    doc.text(noteLines, MARGIN + 6, y + 6);
  }

  const pages = doc.getNumberOfPages();
  for (let page = 1; page <= pages; page++) {
    doc.setPage(page);
    drawFooter(
      doc,
      input.kind,
      input.docNo,
      input.currency,
      Boolean(input.secondaryDate),
      page,
      pages,
    );
  }
  return doc.output("blob");
}

/** Load a saved document and render it, for previewing straight from a list. */
export async function buildDocumentPdfById(kind: DocumentKind, id: string) {
  const api = kind === "quotation" ? quotationAPI : invoiceAPI;
  const detail = await api<QuotationDetail | InvoiceDetail>(`/${id}`);
  const isQuotation = kind === "quotation";
  const record = isQuotation
    ? (detail as QuotationDetail).quotation
    : (detail as InvoiceDetail).invoice;
  const docNo = isQuotation
    ? (detail as QuotationDetail).quotation.quotation_no
    : (detail as InvoiceDetail).invoice.invoice_no;
  const blob = await buildDocumentPdf({
    kind,
    docNo,
    issueDate: record.issue_date,
    secondaryDateLabel: isQuotation ? "Valid until" : "Due date",
    secondaryDate: isQuotation
      ? (detail as QuotationDetail).quotation.valid_until
      : (detail as InvoiceDetail).invoice.due_date,
    billTo: {
      name: record.record_name,
      company: record.record_company,
      phone: record.record_phone || "",
      email: record.record_email || "",
    },
    items: detail.items,
    discountPercent: record.discount_percent,
    currency: record.currency,
    notes: record.notes,
  });
  return { blob, docNo };
}

export function downloadDocumentPdf(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
}
