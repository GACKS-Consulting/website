import { DashboardAuthGuard } from "@/components/dashboard-auth-guard";
import { DashboardOverviewPage } from "@/components/dashboard/overview";
export default function Page() {
  return (
    <DashboardAuthGuard retryHref="/dashboard">
      <DashboardOverviewPage />
    </DashboardAuthGuard>
  );
}
