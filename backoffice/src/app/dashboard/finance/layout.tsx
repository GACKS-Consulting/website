import { DashboardAuthGuard } from "@/components/dashboard-auth-guard";
export default function FinanceLayout({ children }: { children: React.ReactNode }) {
  return <DashboardAuthGuard retryHref="/dashboard/finance">{children}</DashboardAuthGuard>;
}
