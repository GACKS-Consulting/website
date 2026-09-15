export const taskStatuses = [
  { value: "pending", label: "To do", color: "bg-slate-400" },
  { value: "in_progress", label: "In progress", color: "bg-blue-500" },
  { value: "done", label: "Done", color: "bg-emerald-500" },
  { value: "cancelled", label: "Cancelled", color: "bg-muted-foreground" },
] as const;
export const taskPriorities = ["low", "normal", "high", "urgent"] as const;
export type TaskStatus = typeof taskStatuses[number]["value"];
export type Assignee = { id: string; name: string; disabled?: boolean; email?: string };
export type Task = {
  id: string; title: string; description: string; record_id: string | null;
  record_name: string; record_kind: "lead" | "client" | "";
  project_id: string | null; project_name: string;
  status: TaskStatus; priority: string; due_date: string | null;
  version: number; assignees: Assignee[]; created_by: string; updated_by: string;
  created_at: string; updated_at: string;
};
export type TaskInput = {
  title: string; description: string; record_id: string; project_id: string; status: TaskStatus;
  priority: string; due_date: string; assignee_ids: string[]; version: number;
};
export function taskInput(task: Task): TaskInput {
  return { title: task.title, description: task.description, record_id: task.record_id || "", project_id: task.project_id || "", status: task.status,
    priority: task.priority, due_date: task.due_date?.slice(0,10) || "", assignee_ids: task.assignees.map(a=>a.id), version: task.version };
}
export function recordHref(kind: string, id: string) { return `/dashboard/crm/${kind === "lead" ? "leads" : "clients"}/${id}`; }
export function isOverdue(task: Task) {
  if (!task.due_date || ["done", "cancelled"].includes(task.status)) return false;
  // Match the backend's UTC calendar date when highlighting overdue work.
  const today = new Date().toISOString().slice(0,10);
  return task.due_date.slice(0,10) < today;
}
export async function taskAPI<T>(path: string, body?: unknown, signal?: AbortSignal): Promise<T> {
  const response = await fetch(`/api/${path}`, {
    method: body === undefined ? "GET" : "POST", cache: "no-store", signal,
    headers: body === undefined ? undefined : { "Content-Type": "application/json" },
    body: body === undefined ? undefined : JSON.stringify(body),
  });
  if (response.status === 401) { window.location.assign("/login"); throw Error("Please sign in again."); }
  const data = await response.json().catch(()=>({}));
  if (!response.ok) throw Error(data.error || "The request failed. Please try again.");
  return data;
}
