import { DashboardAuthGuard } from "@/components/dashboard-auth-guard";
export default function CRMLayout({ children }: { children: React.ReactNode }) {
  return (
    <DashboardAuthGuard retryHref="/dashboard/crm/leads">
      {children}
    </DashboardAuthGuard>
  );
}
