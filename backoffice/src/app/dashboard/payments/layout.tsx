import { DashboardAuthGuard } from "@/components/dashboard-auth-guard";
export default function PaymentsLayout({ children }: { children: React.ReactNode }) {
  return (
    <DashboardAuthGuard retryHref="/dashboard/payments">{children}</DashboardAuthGuard>
  );
}
