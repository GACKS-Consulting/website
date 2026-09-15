import { taskAPI } from "./tasks";

export const budgetAPI = taskAPI;

export type BudgetPot = {
  id: string;
  pot_no: string;
  name: string;
  description: string;
  allocated_minor: number;
  spent_minor: number;
  remaining_minor: number;
  entry_count: number;
  currency: string;
  status: "open" | "closed";
  version: number;
  created_by: string;
  created_at: string;
  closed_at: string | null;
};
export type BudgetPotEntry = {
  id: string;
  entry_no: string;
  direction: "in" | "out";
  category: string;
  description: string;
  amount_minor: number;
  currency: string;
  method: string;
  entry_date: string;
  reference: string;
  created_by: string;
};
export type BudgetSummary = {
  currency: string;
  allocated_minor: number;
  spent_minor: number;
  remaining_minor: number;
};
export type BudgetList = {
  pots: BudgetPot[];
  total: number;
  page: number;
  summary: BudgetSummary[];
};
export type BudgetDetail = { pot: BudgetPot; entries: BudgetPotEntry[] };
export type BudgetInput = {
  name: string;
  description: string;
  allocated_minor: number;
  currency: string;
  status: "open" | "closed";
  version: number;
};

export function listBudgets(
  params: { status?: string; q?: string; currency?: string; page?: number },
  signal?: AbortSignal,
) {
  const query = new URLSearchParams({
    q: params.q || "",
    page: String(params.page || 1),
  });
  if (params.status) query.set("status", params.status);
  if (params.currency) query.set("currency", params.currency);
  return budgetAPI<BudgetList>(`budgets?${query}`, undefined, signal);
}
export function getBudget(id: string, signal?: AbortSignal) {
  return budgetAPI<BudgetDetail>(`budgets/${id}`, undefined, signal);
}
export function createBudget(input: BudgetInput) {
  return budgetAPI<{ id: string }>("budgets", input);
}
export function updateBudget(id: string, input: BudgetInput) {
  return budgetAPI<{ id: string }>(`budgets/${id}`, input);
}

/** How far a pot has been drawn down, clamped for the progress bar. */
export function potProgress(pot: BudgetPot) {
  if (pot.allocated_minor <= 0) return 0;
  return Math.min(100, Math.max(0, (pot.spent_minor / pot.allocated_minor) * 100));
}
export function potTone(pot: BudgetPot) {
  if (pot.remaining_minor < 0) return "over";
  if (potProgress(pot) >= 85) return "tight";
  return "ok";
}
