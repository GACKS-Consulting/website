import { DashboardAuthGuard } from "@/components/dashboard-auth-guard";
import { UsersWorkspace } from "@/components/users/workspace";

export default function UsersPage() {
  return <DashboardAuthGuard retryHref="/dashboard/users"><UsersWorkspace /></DashboardAuthGuard>;
}
