import { jsPDF } from "jspdf";
import { formatMoney, displayDate } from "./crm";
import { computeTotals, type DocumentItem, type DocumentKind } from "./documents";

const BRAND_BLUE = "#1B46F4";
const BRAND_YELLOW = "#FACC15";
const INK = "#0A090B";
const MUTED = "#5E6366";
const BORDER = "#CFD3D4";
const LIGHT_BLUE = "#EAF0FE";

const PAGE_WIDTH = 210;
const PAGE_HEIGHT = 297;
const MARGIN = 16;
const HEADER_HEIGHT = 28;
const FOOTER_TOP = PAGE_HEIGHT - 34;

let logoDataUrlPromise: Promise<string> | null = null;
function getLogoDataUrl(): Promise<string> {
  if (!logoDataUrlPromise) {
    logoDataUrlPromise = new Promise((resolve, reject) => {
      const img = new Image();
      img.onload = () => {
        const size = 144;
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

function drawHeader(doc: jsPDF, logo: string | null, kind: DocumentKind, docNo: string) {
  doc.setFillColor(BRAND_BLUE);
  doc.rect(0, 0, PAGE_WIDTH, HEADER_HEIGHT, "F");
  if (logo) doc.addImage(logo, "PNG", MARGIN, 6, 15, 15);
  doc.setTextColor("#FFFFFF");
  doc.setFont("helvetica", "bold");
  doc.setFontSize(13);
  doc.text("GACKS CONSULTING", MARGIN + 19, 15.5);
  doc.setTextColor(BRAND_YELLOW);
  doc.setFontSize(15);
  doc.text(kind === "quotation" ? "QUOTATION" : "INVOICE", PAGE_WIDTH - MARGIN, 13, {
    align: "right",
  });
  doc.setFontSize(9);
  doc.text(docNo, PAGE_WIDTH - MARGIN, 19, { align: "right" });
}
function drawFooter(doc: jsPDF, kind: DocumentKind, docNo: string) {
  doc.setDrawColor(BRAND_YELLOW);
  doc.setLineWidth(0.8);
  doc.line(MARGIN, FOOTER_TOP, PAGE_WIDTH - MARGIN, FOOTER_TOP);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(8);
  doc.setTextColor(MUTED);
  const terms =
    "Payment terms: Payment due within 14 days of invoice date. Late payments may incur a 2% monthly surcharge.";
  doc.text(doc.splitTextToSize(terms, PAGE_WIDTH - MARGIN * 2), MARGIN, FOOTER_TOP + 5);
  if (kind === "invoice") {
    doc.text("Bank details to follow — contact info@gacksconsulting.com", MARGIN, FOOTER_TOP + 14);
  }
  doc.setFontSize(7.5);
  doc.text(
    `GACKS Consulting · Mauritius · info@gacksconsulting.com · +230 5 801 8214 · ${docNo}`,
    MARGIN,
    PAGE_HEIGHT - 8,
  );
}

export async function buildDocumentPdf(input: DocumentPdfInput): Promise<Blob> {
  const doc = new jsPDF({ unit: "mm", format: "a4" });
  let logo: string | null = null;
  try {
    logo = await getLogoDataUrl();
  } catch {
    logo = null;
  }
  drawHeader(doc, logo, input.kind, input.docNo);

  let y = HEADER_HEIGHT + 12;
  const colWidth = (PAGE_WIDTH - MARGIN * 2) / 4;
  const cols = [MARGIN, MARGIN + colWidth, MARGIN + colWidth * 2, MARGIN + colWidth * 3];
  const labels = ["BILL TO", "ISSUE DATE", input.secondaryDateLabel.toUpperCase(), "DOCUMENT NO"];
  const values = [
    input.billTo.name,
    displayDate(input.issueDate),
    displayDate(input.secondaryDate),
    input.docNo,
  ];
  doc.setFont("helvetica", "bold");
  doc.setFontSize(7.5);
  doc.setTextColor(BRAND_BLUE);
  labels.forEach((label, i) => doc.text(label, cols[i], y));
  doc.setFont("helvetica", "normal");
  doc.setFontSize(10);
  doc.setTextColor(INK);
  values.forEach((value, i) => doc.text(value || "—", cols[i], y + 6));
  y += 6;
  if (input.billTo.company) {
    y += 5;
    doc.setFontSize(9);
    doc.setTextColor(MUTED);
    doc.text(input.billTo.company, cols[0], y);
  }
  const contactLine = [input.billTo.phone, input.billTo.email].filter(Boolean).join("  ·  ");
  if (contactLine) {
    y += 5;
    doc.setFontSize(9);
    doc.setTextColor(MUTED);
    doc.text(contactLine, cols[0], y);
  }
  y += 10;

  const tableCols = [
    { label: "DESCRIPTION", x: MARGIN, width: 88 },
    { label: "QTY", x: MARGIN + 98, width: 14, align: "right" as const },
    { label: "UNIT PRICE", x: MARGIN + 139, width: 30, align: "right" as const },
    { label: "TOTAL", x: PAGE_WIDTH - MARGIN, width: 33, align: "right" as const },
  ];
  function drawTableHeader() {
    doc.setFillColor(LIGHT_BLUE);
    doc.rect(MARGIN, y - 5, PAGE_WIDTH - MARGIN * 2, 7, "F");
    doc.setFont("helvetica", "bold");
    doc.setFontSize(8);
    doc.setTextColor(INK);
    tableCols.forEach((col) =>
      doc.text(col.label, col.x, y, col.align ? { align: col.align } : undefined),
    );
    y += 8;
  }
  drawTableHeader();
  doc.setFont("helvetica", "normal");
  doc.setFontSize(9);
  for (const item of input.items) {
    const lines = doc.splitTextToSize(item.description, 86);
    const rowHeight = Math.max(7, lines.length * 4.5 + 2);
    if (y + rowHeight > FOOTER_TOP - 30) {
      doc.addPage();
      drawHeader(doc, logo, input.kind, input.docNo);
      y = HEADER_HEIGHT + 12;
      drawTableHeader();
    }
    doc.setTextColor(INK);
    doc.text(lines, tableCols[0].x, y);
    doc.text(String(item.quantity), tableCols[1].x, y, { align: "right" });
    doc.text(formatMoney(item.unit_price_minor, input.currency), tableCols[2].x, y, {
      align: "right",
    });
    doc.text(
      formatMoney(Math.round(item.quantity * item.unit_price_minor), input.currency),
      tableCols[3].x,
      y,
      { align: "right" },
    );
    y += rowHeight;
    doc.setDrawColor(BORDER);
    doc.setLineWidth(0.2);
    doc.line(MARGIN, y - 3, PAGE_WIDTH - MARGIN, y - 3);
  }

  const { subtotalMinor, totalMinor } = computeTotals(input.items, input.discountPercent);
  if (y + 30 > FOOTER_TOP) {
    doc.addPage();
    drawHeader(doc, logo, input.kind, input.docNo);
    y = HEADER_HEIGHT + 12;
  }
  y += 6;
  const totalsX = PAGE_WIDTH - MARGIN;
  doc.setFont("helvetica", "normal");
  doc.setFontSize(9.5);
  doc.setTextColor(MUTED);
  doc.text("Subtotal", totalsX - 70, y);
  doc.setTextColor(INK);
  doc.text(formatMoney(subtotalMinor, input.currency), totalsX, y, { align: "right" });
  if (input.discountPercent > 0) {
    y += 6;
    doc.setTextColor(MUTED);
    doc.text(`Discount (${input.discountPercent}%)`, totalsX - 70, y);
    doc.setTextColor(INK);
    doc.text(
      `-${formatMoney(subtotalMinor - totalMinor, input.currency)}`,
      totalsX,
      y,
      { align: "right" },
    );
  }
  y += 4;
  doc.setDrawColor(BRAND_BLUE);
  doc.setLineWidth(0.6);
  doc.line(totalsX - 70, y, totalsX, y);
  y += 7;
  doc.setFont("helvetica", "bold");
  doc.setFontSize(12);
  doc.setTextColor(BRAND_BLUE);
  doc.text("Total", totalsX - 70, y);
  doc.text(formatMoney(totalMinor, input.currency), totalsX, y, { align: "right" });

  if (input.notes) {
    y += 12;
    if (y > FOOTER_TOP - 20) {
      doc.addPage();
      drawHeader(doc, logo, input.kind, input.docNo);
      y = HEADER_HEIGHT + 16;
    }
    doc.setFont("helvetica", "bold");
    doc.setFontSize(8);
    doc.setTextColor(BRAND_BLUE);
    doc.text("NOTES", MARGIN, y);
    y += 5;
    doc.setFont("helvetica", "normal");
    doc.setFontSize(9);
    doc.setTextColor(INK);
    doc.text(doc.splitTextToSize(input.notes, PAGE_WIDTH - MARGIN * 2), MARGIN, y);
  }

  const pages = doc.getNumberOfPages();
  for (let page = 1; page <= pages; page++) {
    doc.setPage(page);
    drawFooter(doc, input.kind, input.docNo);
  }
  return doc.output("blob");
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
