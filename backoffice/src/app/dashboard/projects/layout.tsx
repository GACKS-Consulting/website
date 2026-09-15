import { DashboardAuthGuard } from "@/components/dashboard-auth-guard";
export default function ProjectsLayout({ children }: { children: React.ReactNode }) {
  return <DashboardAuthGuard retryHref="/dashboard/projects">{children}</DashboardAuthGuard>;
}
