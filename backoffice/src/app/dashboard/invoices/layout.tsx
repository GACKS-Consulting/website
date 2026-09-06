import { DashboardAuthGuard } from "@/components/dashboard-auth-guard";
export default function InvoicesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <DashboardAuthGuard retryHref="/dashboard/invoices">
      {children}
    </DashboardAuthGuard>
  );
}
