import { crmAPI, type CRMRecord } from "./crm";

export type DocumentKind = "quotation" | "invoice";
export type DocumentItem = {
  id?: string;
  description: string;
  quantity: number;
  unit_price_minor: number;
  sort_order?: number;
};
export type QuotationRecord = {
  id: string;
  quotation_no: string;
  record_id: string;
  record_name: string;
  record_company: string;
  record_phone?: string;
  record_email?: string;
  status: string;
  currency: string;
  issue_date: string;
  valid_until: string | null;
  discount_percent: number;
  notes: string;
  version: number;
  subtotal_minor?: number;
  total_minor?: number;
  converted_invoice_id?: string | null;
  created_at: string;
  updated_at: string;
};
export type InvoiceRecord = {
  paid_minor: number;
  balance_minor: number;
  payment_count: number;
  legacy_paid: boolean;
  id: string;
  invoice_no: string;
  record_id: string;
  record_name: string;
  record_company: string;
  record_phone?: string;
  record_email?: string;
  quotation_id: string | null;
  quotation_no?: string | null;
  status: string;
  currency: string;
  issue_date: string;
  due_date: string | null;
  discount_percent: number;
  notes: string;
  version: number;
  subtotal_minor?: number;
  total_minor?: number;
  created_at: string;
  updated_at: string;
};
export type QuotationDetail = { quotation: QuotationRecord; items: DocumentItem[] };
export type InvoiceDetail = { invoice: InvoiceRecord; items: DocumentItem[] };
export type QuotationList = {
  records: QuotationRecord[];
  total: number;
  page: number;
  page_size: number;
  summary: { total: number; draft: number; sent: number; accepted: number; declined: number };
};
export type InvoiceList = {
  records: InvoiceRecord[];
  total: number;
  page: number;
  page_size: number;
  summary: { total: number; draft: number; sent: number; paid: number; void: number; due: number };
};

export const quotationStages = [
  { value: "draft", label: "Draft", dot: "bg-slate-400" },
  { value: "sent", label: "Sent", dot: "bg-blue-400" },
  { value: "accepted", label: "Accepted", dot: "bg-emerald-500" },
  { value: "declined", label: "Declined", dot: "bg-rose-500" },
] as const;
export const invoiceStages = [
  { value: "draft", label: "Draft", dot: "bg-slate-400" },
  { value: "sent", label: "Sent", dot: "bg-blue-400" },
  { value: "partially_paid", label: "Partially paid", dot: "bg-amber-400" },
  { value: "paid", label: "Paid", dot: "bg-emerald-500" },
  { value: "void", label: "Void", dot: "bg-rose-500" },
] as const;
export function documentStages(kind: DocumentKind) {
  return kind === "quotation" ? quotationStages : invoiceStages;
}
export function documentStageLabel(kind: DocumentKind, status: string) {
  return documentStages(kind).find((item) => item.value === status)?.label || status;
}
export function documentStageDot(kind: DocumentKind, status: string) {
  return documentStages(kind).find((item) => item.value === status)?.dot || "bg-muted-foreground";
}

async function documentAPI<T>(
  base: "quotations" | "invoices",
  path: string,
  body?: unknown,
  signal?: AbortSignal,
): Promise<T> {
  const response = await fetch(`/api/${base}${path}`, {
    method: body === undefined ? "GET" : "POST",
    headers:
      body === undefined ? undefined : { "Content-Type": "application/json" },
    body: body === undefined ? undefined : JSON.stringify(body),
    signal,
  });
  if (response.status === 401) {
    window.location.assign("/login");
    throw Error("Please sign in again");
  }
  const data = await response.json();
  if (!response.ok)
    throw Error(data.error || "Unable to save. Please try again.");
  return data;
}
export function quotationAPI<T>(path: string, body?: unknown, signal?: AbortSignal) {
  return documentAPI<T>("quotations", path, body, signal);
}
export function invoiceAPI<T>(path: string, body?: unknown, signal?: AbortSignal) {
  return documentAPI<T>("invoices", path, body, signal);
}

export type ContactOption = Pick<
  CRMRecord,
  "id" | "kind" | "name" | "company" | "phone" | "email"
>;
export async function searchContacts(
  query: string,
  signal?: AbortSignal,
): Promise<ContactOption[]> {
  const params = new URLSearchParams({ q: query, page: "1", due: "false" });
  const [leads, clients] = await Promise.all(
    (["lead", "client"] as const).map((kind) => {
      const p = new URLSearchParams(params);
      p.set("kind", kind);
      return crmAPI<{ records: CRMRecord[] }>(`?${p}`, undefined, signal).then(
        (result) => result.records,
      );
    }),
  );
  return [...leads, ...clients]
    .sort((a, b) => a.name.localeCompare(b.name))
    .map(({ id, kind, name, company, phone, email }) => ({
      id,
      kind,
      name,
      company,
      phone,
      email,
    }));
}

export function computeTotals(items: DocumentItem[], discountPercent: number) {
  const subtotalMinor = items.reduce(
    (sum, item) => sum + Math.round(item.quantity * item.unit_price_minor),
    0,
  );
  const totalMinor = Math.round(subtotalMinor * (1 - discountPercent / 100));
  return { subtotalMinor, totalMinor };
}
