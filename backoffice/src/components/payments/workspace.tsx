"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  RefreshCw,
  Search,
  WalletCards,
} from "lucide-react";
import { AppSidebar } from "@/components/app-sidebar";
import { SidebarProvider, SidebarInset, SidebarTrigger } from "@/components/ui/sidebar";
import {
  Breadcrumb,
  BreadcrumbList,
  BreadcrumbItem,
  BreadcrumbPage,
  BreadcrumbSeparator,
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
import { Input } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { displayDate, formatMoney } from "@/lib/crm";
import { documentStageDot, documentStageLabel, type InvoiceRecord } from "@/lib/documents";
import {
  listAwaitingInvoices,
  listPayments,
  paymentMethodLabel,
  type Payment,
} from "@/lib/payments";

/** Totals per currency — mixing MUR and USD into one figure would be a lie. */
function byCurrency(entries: { currency: string; minor: number }[]) {
  const totals = new Map<string, number>();
  for (const entry of entries) {
    totals.set(entry.currency, (totals.get(entry.currency) || 0) + entry.minor);
  }
  return [...totals.entries()].sort(([a], [b]) => a.localeCompare(b));
}
function MoneyList({ totals }: { totals: [string, number][] }) {
  if (!totals.length) return <p className="text-2xl font-semibold tabular-nums">—</p>;
  return (
    <div className="space-y-0.5">
      {totals.map(([currency, minor]) => (
        <p key={currency} className="text-2xl font-semibold tabular-nums">
          {formatMoney(minor, currency)}
        </p>
      ))}
    </div>
  );
}

export function PaymentsWorkspace() {
  const [invoices, setInvoices] = useState<InvoiceRecord[] | null>(null);
  const [invoiceTotal, setInvoiceTotal] = useState(0);
  const [payments, setPayments] = useState<Payment[] | null>(null);
  const [paymentTotal, setPaymentTotal] = useState(0);
  const [error, setError] = useState("");
  const [tab, setTab] = useState("awaiting");
  const [search, setSearch] = useState("");
  const [kind, setKind] = useState("all");
  const [page, setPage] = useState(1);
  const [ledgerPage, setLedgerPage] = useState(1);
  const [version, setVersion] = useState(0);
  const loading = tab === "awaiting" ? !invoices : !payments;

  useEffect(() => {
    const controller = new AbortController();
    setError("");
    const timer = setTimeout(() => {
      if (tab === "awaiting") {
        listAwaitingInvoices({ q: search, page }, controller.signal)
          .then((result) => {
            setInvoices(result.records);
            setInvoiceTotal(result.total);
          })
          .catch((err) => {
            if (!controller.signal.aborted) setError(err.message);
          });
      } else {
        listPayments(
          { q: search, kind: kind === "all" ? "" : kind, page: ledgerPage },
          controller.signal,
        )
          .then((result) => {
            setPayments(result.payments);
            setPaymentTotal(result.total);
          })
          .catch((err) => {
            if (!controller.signal.aborted) setError(err.message);
          });
      }
    }, 200);
    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [tab, search, kind, page, ledgerPage, version]);

  const outstanding = byCurrency(
    (invoices || []).map((invoice) => ({
      currency: invoice.currency,
      minor: invoice.balance_minor,
    })),
  );
  const collected = byCurrency(
    (invoices || []).map((invoice) => ({
      currency: invoice.currency,
      minor: invoice.paid_minor,
    })),
  );

  return (
    <SidebarProvider>
      <AppSidebar onError={setError} />
      <SidebarInset className="min-w-0">
        <header className="flex h-16 items-center gap-4 border-b bg-card px-4 sm:px-8">
          <SidebarTrigger />
          <Breadcrumb>
            <BreadcrumbList>
              <BreadcrumbItem>Billing</BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbPage>Payments</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>
        </header>
        <main className="mx-auto w-full max-w-[1600px] space-y-6 p-4 sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="space-y-2">
              <p className="text-[10px] font-semibold tracking-[0.2em] text-primary">
                BILLING
              </p>
              <h1 className="text-3xl font-semibold tracking-tight">Payments</h1>
              <p className="text-sm text-muted-foreground">
                Open an invoice to log a payment or a refund against it.
              </p>
            </div>
            <Button
              variant="outline"
              size="icon"
              aria-label="Refresh payments"
              onClick={() => setVersion((value) => value + 1)}
            >
              <RefreshCw className={loading ? "animate-spin" : ""} />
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

          <div className="grid gap-4 sm:grid-cols-3">
            <Card>
              <CardHeader className="flex-row items-center justify-between space-y-0 pb-3">
                <CardDescription>Awaiting payment</CardDescription>
                <WalletCards className="size-4 text-amber-600" />
              </CardHeader>
              <CardContent>
                {invoices ? (
                  <p className="text-2xl font-semibold tabular-nums">{invoiceTotal}</p>
                ) : (
                  <Skeleton className="h-8 w-16" />
                )}
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="flex-row items-center justify-between space-y-0 pb-3">
                <CardDescription>Outstanding on this page</CardDescription>
                <WalletCards className="size-4 text-primary" />
              </CardHeader>
              <CardContent>
                {invoices ? <MoneyList totals={outstanding} /> : <Skeleton className="h-8 w-28" />}
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="flex-row items-center justify-between space-y-0 pb-3">
                <CardDescription>Already collected on this page</CardDescription>
                <CheckCircle2 className="size-4 text-emerald-600" />
              </CardHeader>
              <CardContent>
                {invoices ? <MoneyList totals={collected} /> : <Skeleton className="h-8 w-28" />}
              </CardContent>
            </Card>
          </div>

          <Card className="min-w-0">
            <CardHeader className="gap-4">
              <Tabs
                value={tab}
                onValueChange={(value) => {
                  setTab(value);
                  setSearch("");
                }}
              >
                <TabsList>
                  <TabsTrigger value="awaiting">Awaiting payment</TabsTrigger>
                  <TabsTrigger value="ledger">All transactions</TabsTrigger>
                </TabsList>
                <TabsContent value="awaiting" />
                <TabsContent value="ledger" />
              </Tabs>
              <div className="flex flex-wrap items-center gap-2">
                <div className="relative w-full sm:max-w-xs">
                  <Search className="pointer-events-none absolute left-3 top-2.5 size-4 text-muted-foreground" />
                  <Input
                    className="pl-9"
                    aria-label="Search payments"
                    placeholder={
                      tab === "awaiting"
                        ? "Invoice no, name or company…"
                        : "Payment no, invoice, name or reference…"
                    }
                    value={search}
                    onChange={(event) => {
                      setSearch(event.target.value);
                      setPage(1);
                      setLedgerPage(1);
                    }}
                  />
                </div>
                {tab === "ledger" && (
                  <Select
                    value={kind}
                    onValueChange={(value) => {
                      setKind(value);
                      setLedgerPage(1);
                    }}
                  >
                    <SelectTrigger aria-label="Filter by type" className="w-40">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All types</SelectItem>
                      <SelectItem value="payment">Payments</SelectItem>
                      <SelectItem value="refund">Refunds</SelectItem>
                    </SelectContent>
                  </Select>
                )}
              </div>
            </CardHeader>
            <CardContent>
              {loading ? (
                <div className="space-y-3" role="status" aria-label="Loading payments">
                  {[1, 2, 3].map((i) => (
                    <Skeleton key={i} className="h-14 w-full" />
                  ))}
                </div>
              ) : tab === "awaiting" ? (
                <>
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Invoice</TableHead>
                        <TableHead>Bill to</TableHead>
                        <TableHead>Due date</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead className="text-right">Total</TableHead>
                        <TableHead className="min-w-44">Paid</TableHead>
                        <TableHead className="text-right">Balance</TableHead>
                        <TableHead className="w-0" />
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {(invoices || []).map((invoice) => (
                        <TableRow key={invoice.id}>
                          <TableCell className="font-medium">
                            {invoice.invoice_no}
                          </TableCell>
                          <TableCell>
                            {invoice.record_name}
                            {invoice.record_company && (
                              <p className="text-xs text-muted-foreground">
                                {invoice.record_company}
                              </p>
                            )}
                          </TableCell>
                          <TableCell className="whitespace-nowrap">
                            {displayDate(invoice.due_date)}
                          </TableCell>
                          <TableCell>
                            <Badge variant="secondary" className="whitespace-nowrap">
                              <span
                                aria-hidden="true"
                                className={`mr-1.5 size-2 shrink-0 rounded-full ${documentStageDot("invoice", invoice.status)}`}
                              />
                              {documentStageLabel("invoice", invoice.status)}
                            </Badge>
                          </TableCell>
                          <TableCell className="whitespace-nowrap text-right">
                            {formatMoney(invoice.total_minor || 0, invoice.currency)}
                          </TableCell>
                          <TableCell>
                            <PaidCell invoice={invoice} />
                          </TableCell>
                          <TableCell className="whitespace-nowrap text-right font-semibold">
                            {formatMoney(invoice.balance_minor, invoice.currency)}
                          </TableCell>
                          <TableCell className="text-right">
                            <Button asChild size="sm">
                              <Link href={`/dashboard/invoices/${invoice.id}/payments`}>
                                Log
                                <ArrowRight />
                              </Link>
                            </Button>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                  {!invoices?.length && (
                    <p className="py-10 text-center text-sm text-muted-foreground">
                      {search
                        ? "No matching invoices are awaiting payment."
                        : "Nothing is awaiting payment. Send an invoice to start collecting."}
                    </p>
                  )}
                  <Pager
                    page={page}
                    total={invoiceTotal}
                    shown={invoices?.length || 0}
                    onPage={setPage}
                  />
                </>
              ) : (
                <>
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Transaction</TableHead>
                        <TableHead>Date</TableHead>
                        <TableHead>Invoice</TableHead>
                        <TableHead>Bill to</TableHead>
                        <TableHead>Type</TableHead>
                        <TableHead>Method</TableHead>
                        <TableHead>Reference</TableHead>
                        <TableHead className="text-right">Amount</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {(payments || []).map((payment) => {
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
                            <TableCell>
                              <Badge variant={refund ? "outline" : "secondary"}>
                                {refund ? "Refund" : "Payment"}
                              </Badge>
                            </TableCell>
                            <TableCell className="whitespace-nowrap">
                              {paymentMethodLabel(payment.method)}
                            </TableCell>
                            <TableCell>{payment.reference || "—"}</TableCell>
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
                  {!payments?.length && (
                    <p className="py-10 text-center text-sm text-muted-foreground">
                      {search || kind !== "all"
                        ? "No matching transactions."
                        : "No payments logged yet."}
                    </p>
                  )}
                  <Pager
                    page={ledgerPage}
                    total={paymentTotal}
                    shown={payments?.length || 0}
                    onPage={setLedgerPage}
                  />
                </>
              )}
            </CardContent>
          </Card>
        </main>
      </SidebarInset>
    </SidebarProvider>
  );
}

function PaidCell({ invoice }: { invoice: InvoiceRecord }) {
  const total = invoice.total_minor || 0;
  const progress = total > 0 ? Math.min(100, Math.max(0, (invoice.paid_minor / total) * 100)) : 0;
  return (
    <div className="min-w-36 space-y-1">
      <Progress value={progress} />
      <div className="flex justify-between text-[11px] text-muted-foreground">
        <span>{formatMoney(invoice.paid_minor, invoice.currency)} paid</span>
        <span>{Math.round(progress)}%</span>
      </div>
    </div>
  );
}

function Pager({
  page,
  total,
  shown,
  onPage,
}: {
  page: number;
  total: number;
  shown: number;
  onPage: (page: number) => void;
}) {
  return (
    <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
      <p className="text-xs text-muted-foreground">
        {total} records · Page {page} of {Math.max(1, Math.ceil(total / 25))}
      </p>
      <div className="flex gap-2">
        <Button
          size="sm"
          variant="outline"
          disabled={page <= 1}
          onClick={() => onPage(page - 1)}
        >
          Previous
        </Button>
        <Button
          size="sm"
          variant="outline"
          disabled={page * 25 >= total || shown === 0}
          onClick={() => onPage(page + 1)}
        >
          Next
        </Button>
      </div>
    </div>
  );
}
