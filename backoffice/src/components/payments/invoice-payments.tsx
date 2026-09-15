"use client";
import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Banknote,
  Building2,
  CheckCircle2,
  FileText,
  ReceiptText,
  RotateCcw,
  WalletCards,
} from "lucide-react";
import { AppSidebar } from "@/components/app-sidebar";
import { SidebarProvider, SidebarInset, SidebarTrigger } from "@/components/ui/sidebar";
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
import { Label } from "@/components/ui/label";
import { Progress } from "@/components/ui/progress";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Textarea } from "@/components/ui/textarea";
import { displayDate, formatMoney } from "@/lib/crm";
import { documentStageLabel } from "@/lib/documents";
import {
  amountValue,
  createPayment,
  listInvoicePayments,
  parseAmount,
  paymentMethodLabel,
  paymentMethods,
  type InvoicePayments,
} from "@/lib/payments";

const methodIcons: Record<string, typeof Banknote> = {
  cash: Banknote,
  bank_transfer: Building2,
  cheque: ReceiptText,
};
const today = () => {
  const now = new Date();
  return new Date(now.getTime() - now.getTimezoneOffset() * 60_000)
    .toISOString()
    .slice(0, 10);
};

export function InvoicePaymentsWorkspace({ id }: { id: string }) {
  const [data, setData] = useState<InvoicePayments | null>(null);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [kind, setKind] = useState<"payment" | "refund">("payment");
  const [amount, setAmount] = useState("");
  const [method, setMethod] = useState("bank_transfer");
  const [receivedDate, setReceivedDate] = useState(today);
  const [reference, setReference] = useState("");
  const [notes, setNotes] = useState("");
  const [saving, setSaving] = useState(false);

  const load = useCallback(
    (signal?: AbortSignal) =>
      listInvoicePayments(id, signal)
        .then((result) => setData(result))
        .catch((err) => {
          if (!signal?.aborted) setError(err instanceof Error ? err.message : "Could not load payments");
        }),
    [id],
  );
  useEffect(() => {
    const controller = new AbortController();
    load(controller.signal);
    return () => controller.abort();
  }, [load]);

  const invoice = data?.invoice;
  const payments = data?.payments || [];
  const received = payments
    .filter((payment) => payment.kind === "payment")
    .reduce((sum, payment) => sum + payment.amount_minor, 0);
  const refunded = payments
    .filter((payment) => payment.kind === "refund")
    .reduce((sum, payment) => sum + payment.amount_minor, 0);
  const isRefund = kind === "refund";
  // The backend enforces these too; matching them here keeps the form honest.
  const canPay =
    !!invoice &&
    ["sent", "partially_paid"].includes(invoice.status) &&
    invoice.balance_minor > 0;
  const canRefund = !!invoice && invoice.paid_minor > 0;
  const limit = invoice ? (isRefund ? invoice.paid_minor : invoice.balance_minor) : 0;
  const progress =
    invoice && invoice.total_minor > 0
      ? Math.min(100, Math.max(0, (invoice.paid_minor / invoice.total_minor) * 100))
      : 0;

  async function submit() {
    if (!invoice) return;
    setError("");
    setNotice("");
    let amountMinor: number;
    try {
      amountMinor = parseAmount(amount);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Enter a valid amount");
      return;
    }
    if (amountMinor > limit) {
      setError(
        isRefund
          ? "A refund cannot exceed the net payments received."
          : "A payment cannot exceed the remaining balance.",
      );
      return;
    }
    setSaving(true);
    try {
      await createPayment({
        invoice_id: invoice.id,
        kind,
        amount_minor: amountMinor,
        method,
        received_date: receivedDate,
        reference,
        notes,
      });
      setAmount("");
      setReference("");
      setNotes("");
      setNotice(
        `${isRefund ? "Refund" : "Payment"} of ${formatMoney(amountMinor, invoice.currency)} logged.`,
      );
      await load();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not log the payment");
    } finally {
      setSaving(false);
    }
  }

  return (
    <SidebarProvider>
      <AppSidebar onError={setError} />
      <SidebarInset className="min-w-0">
        <header className="flex h-16 items-center gap-3 border-b bg-card px-4 sm:px-8">
          <SidebarTrigger />
          <Link href="/dashboard/payments" className="text-muted-foreground hover:text-foreground">
            Payments
          </Link>
          <span className="text-muted-foreground">/</span>
          <span className="truncate">{invoice?.invoice_no || "Invoice"}</span>
        </header>
        <main className="mx-auto w-full max-w-[1200px] space-y-6 p-4 sm:p-8">
          <Button asChild variant="ghost" size="sm">
            <Link href="/dashboard/payments">
              <ArrowLeft />
              Back to payments
            </Link>
          </Button>

          {error && (
            <Alert variant="destructive">
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          )}
          {notice && (
            <Alert>
              <AlertDescription>{notice}</AlertDescription>
            </Alert>
          )}

          {!data && !error ? (
            <Skeleton className="h-96 w-full" />
          ) : (
            invoice && (
              <>
                <div className="flex flex-wrap items-end justify-between gap-4">
                  <div className="space-y-2">
                    <p className="text-[10px] font-semibold tracking-[0.2em] text-primary">
                      PAYMENTS
                    </p>
                    <h1 className="text-3xl font-semibold tracking-tight">
                      {invoice.invoice_no}
                    </h1>
                    <p className="text-sm text-muted-foreground">
                      {invoice.record_name} ·{" "}
                      <Link
                        className="text-primary hover:underline"
                        href={`/dashboard/invoices/${invoice.id}`}
                      >
                        Open the invoice
                      </Link>
                    </p>
                  </div>
                  <Badge
                    variant={invoice.status === "paid" ? "default" : "secondary"}
                    className="whitespace-nowrap"
                  >
                    {documentStageLabel("invoice", invoice.status)}
                  </Badge>
                </div>

                <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                  <Summary
                    label="Invoice total"
                    value={formatMoney(invoice.total_minor, invoice.currency)}
                    icon={FileText}
                  />
                  <Summary
                    label="Payments received"
                    value={formatMoney(received, invoice.currency)}
                    icon={CheckCircle2}
                    tone="text-emerald-600"
                  />
                  <Summary
                    label="Refunds logged"
                    value={formatMoney(refunded, invoice.currency)}
                    icon={RotateCcw}
                    tone="text-amber-600"
                  />
                  <Summary
                    label="Outstanding balance"
                    value={formatMoney(invoice.balance_minor, invoice.currency)}
                    icon={WalletCards}
                    tone={invoice.balance_minor > 0 ? "text-destructive" : "text-emerald-600"}
                  />
                </div>

                <Card>
                  <CardContent className="pt-6">
                    <Progress value={progress} />
                    <div className="mt-2 flex justify-between text-xs text-muted-foreground">
                      <span>
                        {formatMoney(invoice.paid_minor, invoice.currency)} net paid of{" "}
                        {formatMoney(invoice.total_minor, invoice.currency)}
                      </span>
                      <span>{Math.round(progress)}%</span>
                    </div>
                  </CardContent>
                </Card>

                {invoice.legacy_paid && (
                  <Alert>
                    <AlertDescription>
                      This invoice was marked paid before payment logging existed, so it has
                      no transaction history. Log a refund only if money is actually returned.
                    </AlertDescription>
                  </Alert>
                )}

                <Card>
                  <CardHeader className="gap-4">
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div className="space-y-1.5">
                        <CardTitle>{isRefund ? "Log a refund" : "Log a payment"}</CardTitle>
                        <CardDescription>
                          {isRefund
                            ? "Record money returned to the client. Refunds reopen the balance."
                            : "Record a cash, bank transfer or cheque payment against this invoice."}
                        </CardDescription>
                      </div>
                      <div className="inline-flex rounded-lg border p-1">
                        {(["payment", "refund"] as const).map((value) => (
                          <Button
                            key={value}
                            type="button"
                            size="sm"
                            variant={kind === value ? "default" : "ghost"}
                            onClick={() => {
                              setKind(value);
                              setAmount("");
                              setError("");
                            }}
                          >
                            {value === "payment" ? "Payment" : "Refund"}
                          </Button>
                        ))}
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    {(isRefund ? canRefund : canPay) ? (
                      <div className="grid gap-5 lg:grid-cols-3">
                        <div className="space-y-2">
                          <Label htmlFor="payment-date">
                            {isRefund ? "Refund date" : "Payment date"}
                          </Label>
                          <Input
                            id="payment-date"
                            type="date"
                            max={today()}
                            value={receivedDate}
                            onChange={(event) => setReceivedDate(event.target.value)}
                          />
                        </div>
                        <div className="space-y-2">
                          <div className="flex items-center justify-between">
                            <Label htmlFor="payment-amount">
                              Amount ({invoice.currency})
                            </Label>
                            <button
                              type="button"
                              className="text-xs font-medium text-primary hover:underline"
                              onClick={() => setAmount(amountValue(limit))}
                            >
                              {isRefund ? "Refund net paid" : "Pay full balance"}
                            </button>
                          </div>
                          <Input
                            id="payment-amount"
                            inputMode="decimal"
                            placeholder="0.00"
                            value={amount}
                            onChange={(event) => setAmount(event.target.value)}
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="payment-reference">Reference</Label>
                          <Input
                            id="payment-reference"
                            value={reference}
                            onChange={(event) => setReference(event.target.value)}
                            placeholder={
                              method === "cheque"
                                ? "Cheque number"
                                : method === "bank_transfer"
                                  ? "Bank reference"
                                  : "Optional reference"
                            }
                          />
                        </div>
                        <div className="space-y-2 lg:col-span-2">
                          <Label>{isRefund ? "Refund method" : "Payment method"}</Label>
                          <div
                            role="radiogroup"
                            aria-label={isRefund ? "Refund method" : "Payment method"}
                            className="grid grid-cols-3 gap-2"
                          >
                            {paymentMethods.map((item) => {
                              const Icon = methodIcons[item.value] || WalletCards;
                              const active = method === item.value;
                              return (
                                <button
                                  key={item.value}
                                  type="button"
                                  role="radio"
                                  aria-checked={active}
                                  onClick={() => setMethod(item.value)}
                                  className={`flex min-h-20 flex-col items-center justify-center gap-2 rounded-lg border px-2 text-sm font-medium transition-colors ${
                                    active
                                      ? "border-primary bg-primary/5 text-primary ring-1 ring-primary"
                                      : "hover:bg-muted"
                                  }`}
                                >
                                  <Icon className="size-5" />
                                  {item.label}
                                </button>
                              );
                            })}
                          </div>
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="payment-notes">
                            Notes{isRefund ? "" : " (optional)"}
                          </Label>
                          <Textarea
                            id="payment-notes"
                            className="min-h-20"
                            value={notes}
                            onChange={(event) => setNotes(event.target.value)}
                            placeholder={
                              isRefund
                                ? "Why is this amount being refunded?"
                                : "Anything worth remembering about this payment"
                            }
                          />
                        </div>
                        <div className="flex justify-end lg:col-span-3">
                          <Button
                            className="min-w-40"
                            variant={isRefund ? "outline" : "default"}
                            disabled={
                              saving ||
                              !amount ||
                              !receivedDate ||
                              (isRefund && !notes.trim())
                            }
                            onClick={submit}
                          >
                            {saving
                              ? "Recording…"
                              : isRefund
                                ? "Record refund"
                                : "Record payment"}
                          </Button>
                        </div>
                      </div>
                    ) : (
                      <Alert>
                        <AlertDescription>
                          {isRefund
                            ? "There is nothing to refund — no net payments have been received on this invoice."
                            : `This invoice is ${documentStageLabel("invoice", invoice.status).toLowerCase()} and cannot take another payment. Send the invoice first, or check the outstanding balance.`}
                        </AlertDescription>
                      </Alert>
                    )}
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Transactions</CardTitle>
                    <CardDescription>
                      Payments and refunds logged against {invoice.invoice_no}.
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    {payments.length === 0 ? (
                      <p className="py-6 text-center text-sm text-muted-foreground">
                        No transactions yet. Use the form above to log the first one.
                      </p>
                    ) : (
                      <Table>
                        <TableHeader>
                          <TableRow>
                            <TableHead>Transaction</TableHead>
                            <TableHead>Date</TableHead>
                            <TableHead>Type</TableHead>
                            <TableHead>Method</TableHead>
                            <TableHead>Reference</TableHead>
                            <TableHead>Logged by</TableHead>
                            <TableHead className="text-right">Amount</TableHead>
                          </TableRow>
                        </TableHeader>
                        <TableBody>
                          {payments.map((payment) => {
                            const refund = payment.kind === "refund";
                            const Icon = methodIcons[payment.method] || WalletCards;
                            return (
                              <TableRow key={payment.id}>
                                <TableCell className="font-medium">
                                  {payment.payment_no}
                                  {payment.notes && (
                                    <p className="max-w-80 text-xs font-normal text-muted-foreground">
                                      {payment.notes}
                                    </p>
                                  )}
                                </TableCell>
                                <TableCell className="whitespace-nowrap">
                                  {displayDate(payment.received_date)}
                                </TableCell>
                                <TableCell>
                                  <Badge variant={refund ? "outline" : "secondary"}>
                                    {refund ? "Refund" : "Payment"}
                                  </Badge>
                                </TableCell>
                                <TableCell className="whitespace-nowrap">
                                  <span className="inline-flex items-center gap-2">
                                    <Icon className="size-4 text-muted-foreground" />
                                    {paymentMethodLabel(payment.method)}
                                  </span>
                                </TableCell>
                                <TableCell>{payment.reference || "—"}</TableCell>
                                <TableCell className="text-muted-foreground">
                                  {payment.created_by}
                                </TableCell>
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
              </>
            )
          )}
        </main>
      </SidebarInset>
    </SidebarProvider>
  );
}

function Summary({
  label,
  value,
  icon: Icon,
  tone = "text-primary",
}: {
  label: string;
  value: string;
  icon: typeof FileText;
  tone?: string;
}) {
  return (
    <Card>
      <CardHeader className="flex-row items-center justify-between space-y-0 pb-3">
        <CardDescription>{label}</CardDescription>
        <Icon className={`size-4 ${tone}`} />
      </CardHeader>
      <CardContent>
        <p className="text-2xl font-semibold tabular-nums">{value}</p>
      </CardContent>
    </Card>
  );
}
