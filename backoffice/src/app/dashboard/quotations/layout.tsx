import { DashboardAuthGuard } from "@/components/dashboard-auth-guard";
export default function QuotationsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <DashboardAuthGuard retryHref="/dashboard/quotations">
      {children}
    </DashboardAuthGuard>
  );
}
