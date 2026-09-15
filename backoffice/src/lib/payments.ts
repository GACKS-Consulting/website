import { taskAPI } from "./tasks";
import type { InvoiceList } from "./documents";

export const paymentAPI = taskAPI;
export const paymentMethods = [
  { value: "bank_transfer", label: "Bank transfer" },
  { value: "cash", label: "Cash" },
  { value: "cheque", label: "Cheque" },
];
export function paymentMethodLabel(method: string) {
  return paymentMethods.find((item) => item.value === method)?.label || method;
}
export type Payment = {
  id: string; payment_no: string; invoice_id: string; invoice_no: string; record_name: string;
  kind: "payment" | "refund"; amount_minor: number; currency: string; method: string;
  received_date: string; reference: string; notes: string; created_by: string; created_at: string;
};
export type PaymentInvoice = {
  id: string; invoice_no: string; record_name: string; currency: string; status: string;
  total_minor: number; paid_minor: number; balance_minor: number; payment_count: number; legacy_paid: boolean;
};
export type InvoicePayments = { invoice: PaymentInvoice; payments: Payment[] };
export type PaymentList = { payments: Payment[]; total: number; page: number };
export type PaymentInput = {
  invoice_id: string;
  kind: "payment" | "refund";
  amount_minor: number;
  method: string;
  received_date: string;
  reference: string;
  notes: string;
};

export function listPayments(
  params: { q?: string; kind?: string; page?: number },
  signal?: AbortSignal,
) {
  const query = new URLSearchParams({
    q: params.q || "",
    page: String(params.page || 1),
  });
  if (params.kind) query.set("kind", params.kind);
  return paymentAPI<PaymentList>(`payments?${query}`, undefined, signal);
}
export function listInvoicePayments(invoiceID: string, signal?: AbortSignal) {
  return paymentAPI<InvoicePayments>(`invoices/${invoiceID}/payments`, undefined, signal);
}
/** Invoices that can still take a payment, newest due date first. */
export function listAwaitingInvoices(
  params: { q?: string; page?: number },
  signal?: AbortSignal,
) {
  const query = new URLSearchParams({
    q: params.q || "",
    page: String(params.page || 1),
    due: "false",
    awaiting: "true",
  });
  return paymentAPI<InvoiceList>(`invoices?${query}`, undefined, signal);
}
/** The request ID makes a retried submission land as one payment, not two. */
export function createPayment(input: PaymentInput) {
  return paymentAPI<{ id: string }>("payments", {
    ...input,
    request_id: crypto.randomUUID(),
  });
}

export function parseAmount(value: string) {
  if (!/^\d+(\.\d{1,2})?$/.test(value)) throw Error("Use a positive amount with up to two decimal places.");
  const [whole, fraction = ""] = value.split(".");
  const amount = Number(whole) * 100 + Number(fraction.padEnd(2,"0"));
  if (!Number.isSafeInteger(amount) || amount <= 0 || amount > 999999999999) throw Error("Enter a positive amount within the supported range.");
  return amount;
}
/** Minor units back to the plain decimal the amount field expects. */
export function amountValue(minor: number) {
  return (minor / 100).toFixed(2);
}
