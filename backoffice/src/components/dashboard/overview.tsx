"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  CalendarClock,
  CheckCircle2,
  Eye,
  FileText,
  ListChecks,
  RefreshCw,
  UserRoundPlus,
  WalletCards,
} from "lucide-react";
import { AppSidebar } from "@/components/app-sidebar";
import { SidebarProvider, SidebarInset, SidebarTrigger } from "@/components/ui/sidebar";
import {
  Breadcrumb,
  BreadcrumbList,
  BreadcrumbItem,
  BreadcrumbPage,
} from "@/components/ui/breadcrumb";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { displayDate, formatMoney } from "@/lib/crm";
import { recordHref } from "@/lib/tasks";
import { getOverview, type DashboardOverview } from "@/lib/dashboard";

const todayISO = () => new Date().toISOString().slice(0, 10);

export function DashboardOverviewPage() {
  const [data, setData] = useState<DashboardOverview | null>(null);
  const [error, setError] = useState("");
  const [version, setVersion] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    setError("");
    getOverview(controller.signal)
      .then(setData)
      .catch((err) => {
        if (!controller.signal.aborted) setError(err.message);
      });
    return () => controller.abort();
  }, [version]);

  const metrics = [
    {
      label: "Open leads",
      value: data?.crm.open_leads,
      icon: UserRoundPlus,
      href: "/dashboard/crm/leads",
    },
    {
      label: "Follow-ups due",
      value: data?.crm.followups_due,
      icon: CalendarClock,
      href: "/dashboard/crm/leads",
      alert: !!data && data.crm.followups_due > 0,
    },
    {
      label: "Open tasks",
      value: data?.tasks.open,
      icon: ListChecks,
      href: "/dashboard/tasks",
      note: data?.tasks.overdue ? `${data.tasks.overdue} overdue` : undefined,
    },
    {
      label: "Overdue invoices",
      value: data?.billing.overdue_invoices,
      icon: FileText,
      href: "/dashboard/invoices",
      alert: !!data && data.billing.overdue_invoices > 0,
    },
  ];

  return (
    <SidebarProvider>
      <AppSidebar onError={setError} />
      <SidebarInset className="min-w-0">
        <header className="flex h-16 items-center gap-4 border-b bg-card px-4 sm:px-8">
          <SidebarTrigger />
          <Breadcrumb>
            <BreadcrumbList>
              <BreadcrumbItem>
                <BreadcrumbPage>Overview</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>
        </header>
        <main className="mx-auto w-full max-w-[1600px] space-y-6 p-4 sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="space-y-2">
              <p className="text-[10px] font-semibold tracking-[0.2em] text-primary">
                DASHBOARD
              </p>
              <h1 className="text-3xl font-semibold tracking-tight">Overview</h1>
              <p className="text-sm text-muted-foreground">
                Where the business stands today — pipeline, work, money and traffic.
              </p>
            </div>
            <Button
              variant="outline"
              size="icon"
              aria-label="Refresh the overview"
              onClick={() => setVersion((value) => value + 1)}
            >
              <RefreshCw className={data ? "" : "animate-spin"} />
            </Button>
          </div>

          {error && (
            <Alert variant="destructive">
              <AlertDescription className="flex items-center justify-between gap-3">
                {error}
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setVersion((value) => value + 1)}
                >
                  Retry
                </Button>
              </AlertDescription>
            </Alert>
          )}

          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {metrics.map(({ label, value, icon: Icon, href, note, alert }) => (
              <Link key={label} href={href} className="rounded-xl">
                <Card className="h-full transition-colors hover:border-primary/40">
                  <CardHeader className="flex-row items-center justify-between space-y-0 pb-3">
                    <CardDescription>{label}</CardDescription>
                    <Icon
                      className={`size-4 ${alert ? "text-destructive" : "text-primary"}`}
                    />
                  </CardHeader>
                  <CardContent>
                    {value === undefined ? (
                      <Skeleton className="h-8 w-16" />
                    ) : (
                      <p className="text-3xl font-semibold tabular-nums">{value}</p>
                    )}
                    {note && (
                      <p className="mt-1 text-xs text-destructive">{note}</p>
                    )}
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Money</CardTitle>
              <CardDescription>
                Invoices outstanding, plus money in and out this month. Kept separate by
                currency — a combined figure would be meaningless.
              </CardDescription>
            </CardHeader>
            <CardContent>
              {!data ? (
                <Skeleton className="h-24 w-full" />
              ) : data.currencies.length === 0 ? (
                <p className="py-6 text-center text-sm text-muted-foreground">
                  No invoices or payments yet.
                </p>
              ) : (
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Currency</TableHead>
                      <TableHead className="text-right">Outstanding</TableHead>
                      <TableHead className="text-right">Overdue</TableHead>
                      <TableHead className="text-right">In this month</TableHead>
                      <TableHead className="text-right">Out this month</TableHead>
                      <TableHead className="text-right">Net</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {data.currencies.map((row) => (
                      <TableRow key={row.currency}>
                        <TableCell className="font-medium">{row.currency}</TableCell>
                        <TableCell className="whitespace-nowrap text-right tabular-nums">
                          {formatMoney(row.outstanding_minor, row.currency)}
                        </TableCell>
                        <TableCell
                          className={`whitespace-nowrap text-right tabular-nums ${
                            row.overdue_minor > 0 ? "font-semibold text-destructive" : ""
                          }`}
                        >
                          {formatMoney(row.overdue_minor, row.currency)}
                        </TableCell>
                        <TableCell className="whitespace-nowrap text-right tabular-nums text-emerald-600">
                          {formatMoney(row.month_in_minor, row.currency)}
                        </TableCell>
                        <TableCell className="whitespace-nowrap text-right tabular-nums text-amber-600">
                          {formatMoney(row.month_out_minor, row.currency)}
                        </TableCell>
                        <TableCell
                          className={`whitespace-nowrap text-right font-semibold tabular-nums ${
                            row.month_net_minor < 0 ? "text-destructive" : ""
                          }`}
                        >
                          {row.month_net_minor < 0 ? "−" : ""}
                          {formatMoney(Math.abs(row.month_net_minor), row.currency)}
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              )}
            </CardContent>
          </Card>

          <div className="grid gap-6 lg:grid-cols-2">
            <Card>
              <CardHeader className="flex-row items-start justify-between space-y-0">
                <div className="space-y-1.5">
                  <CardTitle>Follow-ups due</CardTitle>
                  <CardDescription>Leads and clients waiting on you.</CardDescription>
                </div>
                <Button asChild variant="ghost" size="sm">
                  <Link href="/dashboard/crm/leads">
                    All leads
                    <ArrowRight />
                  </Link>
                </Button>
              </CardHeader>
              <CardContent className="space-y-2">
                {!data ? (
                  <Skeleton className="h-32 w-full" />
                ) : data.followups.length === 0 ? (
                  <p className="py-6 text-center text-sm text-muted-foreground">
                    Nothing is overdue. Good place to be.
                  </p>
                ) : (
                  data.followups.map((row) => (
                    <Link
                      key={row.id}
                      href={recordHref(row.kind, row.id)}
                      className="flex items-center justify-between gap-3 rounded-lg border p-3 transition-colors hover:bg-muted/50"
                    >
                      <span className="min-w-0">
                        <span className="block truncate font-medium">{row.name}</span>
                        <span className="text-xs capitalize text-muted-foreground">
                          {row.kind}
                        </span>
                      </span>
                      <Badge variant="outline" className="whitespace-nowrap">
                        <CalendarClock className="mr-1 size-3" />
                        {displayDate(row.next_follow_up)}
                      </Badge>
                    </Link>
                  ))
                )}
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex-row items-start justify-between space-y-0">
                <div className="space-y-1.5">
                  <CardTitle>My tasks</CardTitle>
                  <CardDescription>Open work assigned to you.</CardDescription>
                </div>
                <Button asChild variant="ghost" size="sm">
                  <Link href="/dashboard/tasks">
                    All tasks
                    <ArrowRight />
                  </Link>
                </Button>
              </CardHeader>
              <CardContent className="space-y-2">
                {!data ? (
                  <Skeleton className="h-32 w-full" />
                ) : data.my_tasks.length === 0 ? (
                  <p className="py-6 text-center text-sm text-muted-foreground">
                    Nothing assigned to you right now.
                  </p>
                ) : (
                  data.my_tasks.map((task) => {
                    const overdue =
                      !!task.due_date && task.due_date.slice(0, 10) < todayISO();
                    return (
                      <Link
                        key={task.id}
                        href={`/dashboard/tasks?task=${task.id}`}
                        className="flex items-center justify-between gap-3 rounded-lg border p-3 transition-colors hover:bg-muted/50"
                      >
                        <span className="min-w-0 truncate font-medium">{task.title}</span>
                        {task.due_date && (
                          <Badge
                            variant={overdue ? "destructive" : "outline"}
                            className="whitespace-nowrap"
                          >
                            <CalendarClock className="mr-1 size-3" />
                            {displayDate(task.due_date)}
                          </Badge>
                        )}
                      </Link>
                    );
                  })
                )}
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader className="flex-row items-start justify-between space-y-0">
              <div className="space-y-1.5">
                <CardTitle>Recent payments</CardTitle>
                <CardDescription>The latest money in and out.</CardDescription>
              </div>
              <Button asChild variant="ghost" size="sm">
                <Link href="/dashboard/finance">
                  Finance
                  <ArrowRight />
                </Link>
              </Button>
            </CardHeader>
            <CardContent>
              {!data ? (
                <Skeleton className="h-32 w-full" />
              ) : data.recent_payments.length === 0 ? (
                <p className="py-6 text-center text-sm text-muted-foreground">
                  No payments logged yet.
                </p>
              ) : (
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Transaction</TableHead>
                      <TableHead>Date</TableHead>
                      <TableHead>Invoice</TableHead>
                      <TableHead>Bill to</TableHead>
                      <TableHead className="text-right">Amount</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {data.recent_payments.map((payment) => {
                      const refund = payment.kind === "refund";
                      return (
                        <TableRow key={payment.id}>
                          <TableCell className="font-medium">
                            {payment.payment_no}
                          </TableCell>
                          <TableCell className="whitespace-nowrap">
                            {displayDate(payment.received_date)}
                          </TableCell>
                          <TableCell>
                            <Link
                              className="text-primary hover:underline"
                              href={`/dashboard/invoices/${payment.invoice_id}/payments`}
                            >
                              {payment.invoice_no}
                            </Link>
                          </TableCell>
                          <TableCell>{payment.record_name}</TableCell>
                          <TableCell
                            className={`whitespace-nowrap text-right font-semibold ${
                              refund ? "text-amber-600" : "text-emerald-600"
                            }`}
                          >
                            {refund ? "−" : "+"}
                            {formatMoney(payment.amount_minor, payment.currency)}
                          </TableCell>
                        </TableRow>
                      );
                    })}
                  </TableBody>
                </Table>
              )}
            </CardContent>
          </Card>

          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            <SmallStat
              label="Page views · 30 days"
              value={data?.website.page_views}
              icon={Eye}
            />
            <SmallStat
              label="Visitors · 30 days"
              value={data?.website.visitors}
              icon={Eye}
            />
            <SmallStat
              label="Draft invoices"
              value={data?.billing.draft_invoices}
              icon={FileText}
            />
            <SmallStat
              label="Tasks completed"
              value={data?.tasks.done}
              icon={CheckCircle2}
            />
          </div>

          {!!data?.billing.legacy_paid && (
            <Alert>
              <AlertDescription>
                {data.billing.legacy_paid} invoice
                {data.billing.legacy_paid === 1 ? " was" : "s were"} marked paid before
                payment logging existed, so {data.billing.legacy_paid === 1 ? "it has" : "they have"}{" "}
                no transaction history.{" "}
                <Link className="text-primary hover:underline" href="/dashboard/invoices">
                  Review invoices
                </Link>
                .
              </AlertDescription>
            </Alert>
          )}
        </main>
      </SidebarInset>
    </SidebarProvider>
  );
}

function SmallStat({
  label,
  value,
  icon: Icon,
}: {
  label: string;
  value: number | undefined;
  icon: typeof WalletCards;
}) {
  return (
    <Card>
      <CardHeader className="flex-row items-center justify-between space-y-0 pb-3">
        <CardDescription>{label}</CardDescription>
        <Icon className="size-4 text-muted-foreground" />
      </CardHeader>
      <CardContent>
        {value === undefined ? (
          <Skeleton className="h-7 w-14" />
        ) : (
          <p className="text-2xl font-semibold tabular-nums">{value}</p>
        )}
      </CardContent>
    </Card>
  );
}
