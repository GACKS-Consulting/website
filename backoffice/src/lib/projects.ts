import { taskAPI, type Task } from "./tasks";

export const projectAPI = taskAPI;

export const projectStatuses = [
  { value: "planned", label: "Planned", dot: "bg-slate-400" },
  { value: "active", label: "Active", dot: "bg-blue-500" },
  { value: "on_hold", label: "On hold", dot: "bg-amber-400" },
  { value: "done", label: "Delivered", dot: "bg-emerald-500" },
  { value: "cancelled", label: "Cancelled", dot: "bg-muted-foreground" },
] as const;
export type ProjectStatus = (typeof projectStatuses)[number]["value"];
export function projectStatusLabel(status: string) {
  return projectStatuses.find((item) => item.value === status)?.label || status;
}
export function projectStatusDot(status: string) {
  return (
    projectStatuses.find((item) => item.value === status)?.dot ||
    "bg-muted-foreground"
  );
}

export type Project = {
  id: string;
  project_no: string;
  name: string;
  description: string;
  /** Empty means an internal project. */
  record_id: string | null;
  record_name: string;
  record_kind: "lead" | "client" | "";
  status: ProjectStatus;
  start_date: string | null;
  due_date: string | null;
  version: number;
  /** Derived from the project's tasks, so progress cannot drift from the work. */
  task_count: number;
  done_count: number;
  overdue_count: number;
  percent_done: number;
  created_by: string;
  updated_by: string;
  created_at: string;
  updated_at: string;
};
export type ProjectSummary = {
  total: number;
  active: number;
  planned: number;
  on_hold: number;
  done: number;
  internal: number;
  overdue: number;
};
export type ProjectList = {
  projects: Project[];
  total: number;
  page: number;
  summary: ProjectSummary;
};
export type ProjectDetail = { project: Project; tasks: Task[] };
export type ProjectInput = {
  name: string;
  description: string;
  record_id: string;
  status: ProjectStatus;
  start_date: string;
  due_date: string;
  version: number;
};

export function projectInput(project: Project): ProjectInput {
  return {
    name: project.name,
    description: project.description,
    record_id: project.record_id || "",
    status: project.status,
    start_date: project.start_date?.slice(0, 10) || "",
    due_date: project.due_date?.slice(0, 10) || "",
    version: project.version,
  };
}

export function listProjects(
  params: {
    status?: string;
    scope?: string;
    q?: string;
    record_id?: string;
    overdue?: boolean;
    page?: number;
  },
  signal?: AbortSignal,
) {
  const query = new URLSearchParams({
    q: params.q || "",
    page: String(params.page || 1),
    overdue: String(!!params.overdue),
  });
  if (params.status) query.set("status", params.status);
  if (params.scope) query.set("scope", params.scope);
  if (params.record_id) query.set("record_id", params.record_id);
  return projectAPI<ProjectList>(`projects?${query}`, undefined, signal);
}
export function getProject(id: string, signal?: AbortSignal) {
  return projectAPI<ProjectDetail>(`projects/${id}`, undefined, signal);
}
export function saveProject(id: string | undefined, input: ProjectInput) {
  return projectAPI<{ id: string }>(id ? `projects/${id}` : "projects", input);
}

export function isProjectOverdue(project: Project) {
  if (!project.due_date || ["done", "cancelled"].includes(project.status))
    return false;
  return project.due_date.slice(0, 10) < new Date().toISOString().slice(0, 10);
}
