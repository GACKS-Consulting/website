export const stages = [
  { value: "new", label: "New enquiry", dot: "bg-slate-400" },
  { value: "contacted", label: "Contacted", dot: "bg-blue-400" },
  { value: "call", label: "Call", dot: "bg-amber-400" },
  { value: "proposal", label: "Proposal", dot: "bg-violet-400" },
  { value: "won", label: "Won / client", dot: "bg-emerald-500" },
  { value: "lost", label: "Failed", dot: "bg-rose-500" },
] as const;
export function stageDot(stage: string) {
  return stages.find((item) => item.value === stage)?.dot || "bg-muted-foreground";
}
export type CRMKind = "lead" | "client";
export type CRMRecord = {
  id: string;
  kind: CRMKind;
  name: string;
  company: string;
  phone: string;
  email: string;
  source: string;
  campaign: string;
  interest: string;
  value_minor: number;
  currency: string;
  stage: string;
  lost_reason: string;
  next_follow_up: string | null;
  notes: string;
  version: number;
  origin_lead_id: string | null;
  client_id?: string | null;
  created_at: string;
  updated_at: string;
};
export type CRMActivity = {
  id: string;
  record_id: string;
  kind: string;
  body: string;
  link: string;
  actor: string;
  created_at: string;
};
export type CRMDetail = { record: CRMRecord; activities: CRMActivity[] };
export type CRMList = {
  records: CRMRecord[];
  total: number;
  page: number;
  page_size: number;
  summary: {
    total: number;
    open: number;
    won: number;
    lost: number;
    due: number;
  };
};
export function stageLabel(stage: string) {
  return stages.find((item) => item.value === stage)?.label || stage;
}
export function formatMoney(minor: number, currency: string) {
  return new Intl.NumberFormat("en", {
    style: "currency",
    currency,
    maximumFractionDigits: 2,
  }).format(minor / 100);
}
export function money(record: CRMRecord) {
  return formatMoney(record.value_minor, record.currency);
}
export function displayDate(date: string | null) {
  return date
    ? new Date(date.slice(0, 10) + "T12:00:00").toLocaleDateString()
    : "Not set";
}
export async function crmAPI<T>(
  path: string,
  body?: unknown,
  signal?: AbortSignal,
): Promise<T> {
  const response = await fetch(`/api/crm/records${path}`, {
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
