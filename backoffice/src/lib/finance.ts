import { taskAPI } from "./tasks";

export const financeAPI = taskAPI;

export const incomeCategories = [
  { value: "sale", label: "Sale" },
  { value: "capital", label: "Capital injection" },
  { value: "interest", label: "Interest" },
  { value: "grant", label: "Grant" },
  { value: "other", label: "Other income" },
];
export const expenseCategories = [
  { value: "software", label: "Software" },
  { value: "hosting", label: "Hosting & domains" },
  { value: "hardware", label: "Hardware" },
  { value: "marketing", label: "Marketing" },
  { value: "travel", label: "Travel" },
  { value: "office", label: "Office" },
  { value: "salaries", label: "Salaries" },
  { value: "contractors", label: "Contractors" },
  { value: "taxes", label: "Taxes" },
  { value: "bank_fees", label: "Bank fees" },
  { value: "other", label: "Other expense" },
];
export const financeMethods = [
  { value: "bank_transfer", label: "Bank transfer" },
  { value: "cash", label: "Cash" },
  { value: "card", label: "Card" },
  { value: "cheque", label: "Cheque" },
  { value: "other", label: "Other" },
];
export const financeCurrencies = ["MUR", "USD", "EUR", "GBP", "AED"];

export function categoriesFor(direction: FinanceDirection) {
  return direction === "in" ? incomeCategories : expenseCategories;
}
export function categoryLabel(category: string) {
  if (category === "invoice_payment") return "Invoice payment";
  if (category === "invoice_refund") return "Invoice refund";
  return (
    [...incomeCategories, ...expenseCategories].find((item) => item.value === category)
      ?.label || category
  );
}
export function methodLabel(method: string) {
  return financeMethods.find((item) => item.value === method)?.label || method;
}

export type FinanceDirection = "in" | "out";
export type FinanceEntry = {
  id: string;
  /** "payment" rows come from the invoice ledger and cannot be edited here. */
  source: "payment" | "manual";
  entry_no: string;
  direction: FinanceDirection;
  category: string;
  description: string;
  amount_minor: number;
  currency: string;
  method: string;
  entry_date: string;
  reference: string;
  notes: string;
  record_name: string;
  invoice_id: string | null;
  invoice_no: string | null;
  pot_id: string | null;
  pot_name: string | null;
  record_id: string | null;
  /** 0 for invoice payments, which are not editable here. */
  version: number;
  created_by: string;
  created_at: string;
};
export type FinanceSummary = {
  currency: string;
  in_minor: number;
  out_minor: number;
  net_minor: number;
};
export type FinanceList = {
  entries: FinanceEntry[];
  total: number;
  page: number;
  summary: FinanceSummary[];
};
export type FinanceInput = {
  direction: FinanceDirection;
  category: string;
  description: string;
  amount_minor: number;
  currency: string;
  method: string;
  entry_date: string;
  record_id: string;
  pot_id: string;
  reference: string;
  notes: string;
  version?: number;
};

export function listFinance(
  params: {
    direction?: string;
    q?: string;
    from?: string;
    to?: string;
    currency?: string;
    pot?: string;
    page?: number;
  },
  signal?: AbortSignal,
) {
  const query = new URLSearchParams({
    q: params.q || "",
    from: params.from || "",
    to: params.to || "",
    page: String(params.page || 1),
  });
  if (params.direction) query.set("direction", params.direction);
  if (params.currency) query.set("currency", params.currency);
  if (params.pot) query.set("pot", params.pot);
  return financeAPI<FinanceList>(`finance?${query}`, undefined, signal);
}
/** The request ID makes a retried submission land as one entry, not two. */
export function createFinanceEntry(input: FinanceInput) {
  return financeAPI<{ id: string; entry_no: string }>("finance", {
    ...input,
    request_id: crypto.randomUUID(),
  });
}
export function updateFinanceEntry(id: string, input: FinanceInput) {
  return financeAPI<{ id: string }>(`finance/${id}`, input);
}
export function deleteFinanceEntry(id: string) {
  return financeAPI<{ id: string }>(`finance/${id}/delete`, {});
}

/** Calendar ranges for the period filter, as the API's YYYY-MM-DD strings. */
export function periodRange(period: string) {
  const now = new Date();
  const iso = (date: Date) =>
    new Date(date.getTime() - date.getTimezoneOffset() * 60_000)
      .toISOString()
      .slice(0, 10);
  const today = iso(now);
  if (period === "month")
    return { from: iso(new Date(now.getFullYear(), now.getMonth(), 1)), to: today };
  if (period === "quarter")
    return {
      from: iso(new Date(now.getFullYear(), Math.floor(now.getMonth() / 3) * 3, 1)),
      to: today,
    };
  if (period === "year")
    return { from: iso(new Date(now.getFullYear(), 0, 1)), to: today };
  return { from: "", to: "" };
}
