"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import {
  CalendarClock,
  FileSearch,
  FileText,
  Loader2,
  Plus,
  Receipt,
  RefreshCw,
  Search,
  SquarePen,
  WalletCards,
} from "lucide-react";
import { AppSidebar } from "@/components/app-sidebar";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import {
  Breadcrumb,
  BreadcrumbList,
  BreadcrumbItem,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "@/components/ui/card";
import {
  Table,
  TableHeader,
  TableBody,
  TableHead,
  TableRow,
  TableCell,
} from "@/components/ui/table";
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Empty,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
  EmptyDescription,
  EmptyContent,
} from "@/components/ui/empty";
import { displayDate, formatMoney } from "@/lib/crm";
import { buildDocumentPdfById } from "@/lib/document-pdf";
import {
  quotationAPI,
  invoiceAPI,
  documentStages,
  documentStageLabel,
  documentStageDot,
  type DocumentKind,
  type QuotationList,
  type InvoiceList,
  type QuotationRecord,
  type InvoiceRecord,
} from "@/lib/documents";

export function DocumentWorkspace({ kind }: { kind: DocumentKind }) {
  const router = useRouter();
  const title = kind === "quotation" ? "Quotations" : "Invoices";
  const basePath =
    kind === "quotation" ? "/dashboard/quotations" : "/dashboard/invoices";
  const [data, setData] = useState<QuotationList | InvoiceList | null>(null),
    [error, setError] = useState(""),
    [loading, setLoading] = useState(true);
  const [search, setSearch] = useState(""),
    [status, setStatus] = useState("all"),
    [due, setDue] = useState(false),
    [page, setPage] = useState(1),
    [version, setVersion] = useState(0);
  const [pdfBusy, setPdfBusy] = useState<string | null>(null);

  // The tab has to be opened synchronously inside the click, or the pop-up
  // blocker kills it while the document is still being fetched and rendered.
  async function previewPdf(id: string, no: string) {
    const tab = window.open("", "_blank");
    if (!tab) {
      setError("Allow pop-ups for this site to preview the PDF in a new tab.");
      return;
    }
    tab.document.write(
      `<title>${no}</title><body style="margin:0;font:14px system-ui;display:grid;place-items:center;height:100vh;color:#5E6366">Preparing ${no}…</body>`,
    );
    tab.document.close();
    setPdfBusy(id);
    try {
      const { blob } = await buildDocumentPdfById(kind, id);
      tab.location.replace(URL.createObjectURL(blob));
    } catch (err) {
      tab.close();
      setError(err instanceof Error ? err.message : "Could not build the PDF");
    } finally {
      setPdfBusy(null);
    }
  }

  useEffect(() => {
    const controller = new AbortController();
    setLoading(true);
    setError("");
    const timer = setTimeout(() => {
      const params = new URLSearchParams({
        q: search,
        page: String(page),
        due: String(due),
      });
      if (status !== "all") params.set("status", status);
      const api = kind === "quotation" ? quotationAPI<QuotationList> : invoiceAPI<InvoiceList>;
      api(`?${params}`, undefined, controller.signal)
        .then(setData)
        .catch((error) => {
          if (!controller.signal.aborted) setError(error.message);
        })
        .finally(() => {
          if (!controller.signal.aborted) setLoading(false);
        });
    }, 200);
    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [kind, search, status, due, page, version]);

  const summary = data?.summary;
  const metrics =
    kind === "quotation"
      ? [
          { label: "Draft", value: (summary as QuotationList["summary"] | undefined)?.draft, icon: FileText },
          { label: "Sent", value: (summary as QuotationList["summary"] | undefined)?.sent, icon: FileText },
          { label: "Accepted", value: (summary as QuotationList["summary"] | undefined)?.accepted, icon: FileText },
          { label: "Declined", value: (summary as QuotationList["summary"] | undefined)?.declined, icon: FileText },
        ]
      : [
          { label: "Draft", value: (summary as InvoiceList["summary"] | undefined)?.draft, icon: Receipt },
          { label: "Sent", value: (summary as InvoiceList["summary"] | undefined)?.sent, icon: Receipt },
          { label: "Paid", value: (summary as InvoiceList["summary"] | undefined)?.paid, icon: Receipt },
          { label: "Overdue", value: (summary as InvoiceList["summary"] | undefined)?.due, icon: CalendarClock },
        ];

  return (
    <SidebarProvider>
      <AppSidebar onError={setError} />
      <div className="min-w-0 flex-1">
        <header className="flex h-16 items-center gap-4 border-b bg-card px-4 sm:px-8">
          <SidebarTrigger />
          <Breadcrumb>
            <BreadcrumbList>
              <BreadcrumbItem>Billing</BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbPage>{title}</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>
        </header>
        <main className="mx-auto max-w-[1600px] space-y-6 p-4 sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="space-y-2">
              <p className="text-[10px] font-semibold tracking-[0.2em] text-primary">
                BILLING
              </p>
              <h1 className="text-3xl font-semibold tracking-tight">{title}</h1>
              <p className="text-sm text-muted-foreground">
                {kind === "quotation"
                  ? "Send a quotation, then convert it to an invoice once accepted."
                  : "Track what's billed, sent and paid."}
              </p>
            </div>
            <Button onClick={() => router.push(`${basePath}/new`)}>
              <Plus />
              New {kind}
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
            {metrics.map(({ label, value, icon: Icon }) => (
              <Card key={label}>
                <CardHeader className="flex-row items-center justify-between space-y-0 pb-3">
                  <CardDescription>{label}</CardDescription>
                  <Icon className="size-4 text-primary" />
                </CardHeader>
                <CardContent>
                  {value === undefined ? (
                    <Skeleton className="h-8 w-16" />
                  ) : (
                    <p className="text-3xl font-semibold tabular-nums">
                      {value}
                    </p>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
          <Card className="min-w-0">
            <CardHeader className="gap-4">
              <div className="space-y-1.5">
                <CardTitle>{title}</CardTitle>
                <CardDescription>
                  {kind === "quotation"
                    ? "Draft → Sent → Accepted / Declined."
                    : "Draft → Sent → Paid / Void."}
                </CardDescription>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <div className="relative w-full sm:max-w-xs">
                  <Search className="pointer-events-none absolute left-3 top-2.5 size-4 text-muted-foreground" />
                  <Input
                    className="pl-9"
                    aria-label={`Search ${title.toLowerCase()}`}
                    placeholder="Name, company or document no…"
                    value={search}
                    onChange={(event) => {
                      setSearch(event.target.value);
                      setPage(1);
                    }}
                  />
                </div>
                <Select
                  value={status}
                  onValueChange={(value) => {
                    setStatus(value);
                    setPage(1);
                  }}
                >
                  <SelectTrigger aria-label="Filter by status" className="w-44">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All statuses</SelectItem>
                    {documentStages(kind).map((item) => (
                      <SelectItem value={item.value} key={item.value}>
                        <span className="flex items-center gap-2">
                          <span
                            aria-hidden="true"
                            className={`size-2 shrink-0 rounded-full ${item.dot}`}
                          />
                          {item.label}
                        </span>
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                {kind === "invoice" && (
                  <Button
                    variant={due ? "secondary" : "outline"}
                    aria-pressed={due}
                    onClick={() => {
                      setDue(!due);
                      setPage(1);
                    }}
                  >
                    <CalendarClock />
                    Overdue
                  </Button>
                )}
                <Button
                  variant="outline"
                  size="icon"
                  aria-label={`Refresh ${title.toLowerCase()}`}
                  disabled={loading}
                  onClick={() => setVersion((value) => value + 1)}
                >
                  <RefreshCw className={loading ? "animate-spin" : ""} />
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              {loading ? (
                <div
                  className="space-y-3"
                  role="status"
                  aria-label={`Loading ${title.toLowerCase()}`}
                >
                  {[1, 2, 3].map((i) => (
                    <Skeleton key={i} className="h-14 w-full" />
                  ))}
                </div>
              ) : (
                !error &&
                data && (
                  <>
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>Document</TableHead>
                          <TableHead>Bill to</TableHead>
                          <TableHead>Status</TableHead>
                          <TableHead>Issue date</TableHead>
                          <TableHead>
                            {kind === "quotation" ? "Valid until" : "Due date"}
                          </TableHead>
                          <TableHead className="text-right">Total</TableHead>
                          {kind === "invoice" && (
                            <TableHead className="min-w-44">Payments</TableHead>
                          )}
                          <TableHead className="w-0 text-right">Actions</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {data.records.map((record) => {
                          const no =
                            kind === "quotation"
                              ? (record as QuotationRecord).quotation_no
                              : (record as InvoiceRecord).invoice_no;
                          const dateField =
                            kind === "quotation"
                              ? (record as QuotationRecord).valid_until
                              : (record as InvoiceRecord).due_date;
                          return (
                            <TableRow
                              key={record.id}
                              className="cursor-pointer"
                              onClick={() => router.push(`${basePath}/${record.id}`)}
                            >
                              <TableCell className="font-medium">{no}</TableCell>
                              <TableCell>
                                {record.record_name}
                                {record.record_company && (
                                  <p className="text-xs text-muted-foreground">
                                    {record.record_company}
                                  </p>
                                )}
                              </TableCell>
                              <TableCell>
                                <Badge
                                  variant={
                                    record.status === "declined" || record.status === "void"
                                      ? "destructive"
                                      : record.status === "accepted" || record.status === "paid"
                                        ? "default"
                                        : "secondary"
                                  }
                                  className="whitespace-nowrap"
                                >
                                  <span
                                    aria-hidden="true"
                                    className={`mr-1.5 size-2 shrink-0 rounded-full ${documentStageDot(kind, record.status)}`}
                                  />
                                  {documentStageLabel(kind, record.status)}
                                </Badge>
                              </TableCell>
                              <TableCell className="whitespace-nowrap">
                                {displayDate(record.issue_date)}
                              </TableCell>
                              <TableCell className="whitespace-nowrap">
                                {displayDate(dateField)}
                              </TableCell>
                              <TableCell className="whitespace-nowrap text-right">
                                {formatMoney(record.total_minor || 0, record.currency)}
                              </TableCell>
                              {kind === "invoice" && (
                                <TableCell>
                                  <PaymentsCell record={record as InvoiceRecord} />
                                </TableCell>
                              )}
                              <TableCell
                                className="text-right"
                                onClick={(event) => event.stopPropagation()}
                              >
                                <div className="flex justify-end gap-1">
                                  <Tooltip>
                                    <TooltipTrigger asChild>
                                      <Button
                                        variant="ghost"
                                        size="icon"
                                        className="size-8"
                                        aria-label={`Edit ${no}`}
                                        onClick={() =>
                                          router.push(`${basePath}/${record.id}`)
                                        }
                                      >
                                        <SquarePen />
                                      </Button>
                                    </TooltipTrigger>
                                    <TooltipContent>Edit</TooltipContent>
                                  </Tooltip>
                                  {kind === "invoice" && (
                                    <Tooltip>
                                      <TooltipTrigger asChild>
                                        <Button
                                          variant="ghost"
                                          size="icon"
                                          className="size-8"
                                          aria-label={`Log a payment against ${no}`}
                                          onClick={() =>
                                            router.push(
                                              `${basePath}/${record.id}/payments`,
                                            )
                                          }
                                        >
                                          <WalletCards />
                                        </Button>
                                      </TooltipTrigger>
                                      <TooltipContent>Payments</TooltipContent>
                                    </Tooltip>
                                  )}
                                  <Tooltip>
                                    <TooltipTrigger asChild>
                                      <Button
                                        variant="ghost"
                                        size="icon"
                                        className="size-8"
                                        aria-label={`Preview ${no} as a PDF in a new tab`}
                                        disabled={pdfBusy === record.id}
                                        onClick={() => previewPdf(record.id, no)}
                                      >
                                        {pdfBusy === record.id ? (
                                          <Loader2 className="animate-spin" />
                                        ) : (
                                          <FileSearch />
                                        )}
                                      </Button>
                                    </TooltipTrigger>
                                    <TooltipContent>
                                      Preview PDF in a new tab
                                    </TooltipContent>
                                  </Tooltip>
                                </div>
                              </TableCell>
                            </TableRow>
                          );
                        })}
                      </TableBody>
                    </Table>
                    {!data.records.length && (
                      <Empty>
                        <EmptyHeader>
                          <EmptyMedia variant="icon">
                            {kind === "quotation" ? <FileText /> : <Receipt />}
                          </EmptyMedia>
                          <EmptyTitle>
                            {search || status !== "all" || due
                              ? "No matching records"
                              : `No ${title.toLowerCase()} yet`}
                          </EmptyTitle>
                          <EmptyDescription>
                            {kind === "quotation"
                              ? "Create a quotation for an existing lead or client."
                              : "Create an invoice, or convert an accepted quotation."}
                          </EmptyDescription>
                        </EmptyHeader>
                        <EmptyContent>
                          {!search && status === "all" && !due && (
                            <Button onClick={() => router.push(`${basePath}/new`)}>
                              <Plus />
                              New {kind}
                            </Button>
                          )}
                        </EmptyContent>
                      </Empty>
                    )}
                    <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                      <p className="text-xs text-muted-foreground">
                        {data.total} records · Page {page} of{" "}
                        {Math.max(1, Math.ceil(data.total / data.page_size))}
                      </p>
                      <div className="flex gap-2">
                        <Button
                          size="sm"
                          variant="outline"
                          disabled={page <= 1}
                          onClick={() => setPage((value) => value - 1)}
                        >
                          Previous
                        </Button>
                        <Button
                          size="sm"
                          variant="outline"
                          disabled={page * data.page_size >= data.total}
                          onClick={() => setPage((value) => value + 1)}
                        >
                          Next
                        </Button>
                      </div>
                    </div>
                  </>
                )
              )}
            </CardContent>
          </Card>
        </main>
      </div>
    </SidebarProvider>
  );
}

/** Paid-to-date and what is still owed, so the list answers "who owes us?". */
function PaymentsCell({ record }: { record: InvoiceRecord }) {
  const total = record.total_minor || 0;
  const paid = record.paid_minor || 0;
  if (record.legacy_paid) {
    return (
      <span className="text-xs text-muted-foreground">
        Marked paid · no logged payments
      </span>
    );
  }
  if (!record.payment_count) {
    return (
      <span className="text-xs text-muted-foreground">
        {record.status === "draft" || record.status === "void"
          ? "—"
          : `${formatMoney(record.balance_minor, record.currency)} outstanding`}
      </span>
    );
  }
  const progress = total > 0 ? Math.min(100, Math.max(0, (paid / total) * 100)) : 0;
  return (
    <div className="min-w-36 space-y-1">
      <Progress value={progress} />
      <div className="flex justify-between text-[11px] text-muted-foreground">
        <span>{formatMoney(paid, record.currency)} paid</span>
        <span>
          {record.balance_minor > 0
            ? `${formatMoney(record.balance_minor, record.currency)} left`
            : "Settled"}
        </span>
      </div>
    </div>
  );
}
