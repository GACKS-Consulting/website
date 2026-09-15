import { taskAPI } from "./tasks";
import type { TaskStatus } from "./tasks";

export type DashboardCurrency = {
  currency: string;
  outstanding_minor: number;
  overdue_minor: number;
  month_in_minor: number;
  month_out_minor: number;
  month_net_minor: number;
};
export type DashboardOverview = {
  crm: { open_leads: number; clients: number; followups_due: number };
  tasks: { open: number; overdue: number; done: number };
  billing: { draft_invoices: number; overdue_invoices: number; legacy_paid: number };
  currencies: DashboardCurrency[];
  website: { page_views: number; visitors: number };
  followups: { id: string; kind: "lead" | "client"; name: string; next_follow_up: string }[];
  my_tasks: { id: string; title: string; status: TaskStatus; due_date: string | null }[];
  recent_payments: {
    id: string;
    invoice_id: string;
    payment_no: string;
    kind: "payment" | "refund";
    amount_minor: number;
    currency: string;
    received_date: string;
    invoice_no: string;
    record_name: string;
  }[];
};

export function getOverview(signal?: AbortSignal) {
  return taskAPI<DashboardOverview>("dashboard", undefined, signal);
}
