import { DashboardAuthGuard } from "@/components/dashboard-auth-guard";
import { TasksWorkspace } from "@/components/tasks/workspace";
export default async function TasksPage({ searchParams }: { searchParams: Promise<{ task?: string }> }) {
  const { task } = await searchParams;
  return <DashboardAuthGuard retryHref="/dashboard/tasks"><TasksWorkspace initialTaskId={typeof task === "string" ? task : ""} /></DashboardAuthGuard>;
}
