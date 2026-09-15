"use client";
import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  ArrowUpRight,
  CheckCircle2,
  Download,
  Loader2,
  Plus,
  Send,
  Trash2,
  WalletCards,
  XCircle,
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
  CardFooter,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui/select";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Skeleton } from "@/components/ui/skeleton";
import Link from "next/link";
import { formatMoney } from "@/lib/crm";
import {
  quotationAPI,
  invoiceAPI,
  computeTotals,
  documentStages,
  type DocumentKind,
  type DocumentItem,
  type QuotationDetail,
  type InvoiceDetail,
} from "@/lib/documents";
import { buildDocumentPdf, downloadDocumentPdf } from "@/lib/document-pdf";
import { ContactPicker, type BillToContact } from "@/components/documents/contact-picker";
import { PdfPreview } from "@/components/documents/pdf-preview";

const currencies = ["MUR", "USD", "EUR", "GBP", "AED"];
type LineItem = { description: string; quantity: string; unitPrice: string };
const blankLine = (): LineItem => ({ description: "", quantity: "1", unitPrice: "" });

export function DocumentEditor({ kind, id }: { kind: DocumentKind; id?: string }) {
  const router = useRouter();
  const isNew = !id;
  const basePath = kind === "quotation" ? "/dashboard/quotations" : "/dashboard/invoices";
  const api = kind === "quotation" ? quotationAPI : invoiceAPI;
  const secondaryLabel = kind === "quotation" ? "Valid until" : "Due date";

  const [loading, setLoading] = useState(!isNew);
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);
  const [converting, setConverting] = useState(false);
  const [docNo, setDocNo] = useState("");
  const [version, setVersion] = useState(0);
  const [status, setStatus] = useState("draft");
  const [contact, setContact] = useState<BillToContact | null>(null);
  const [currency, setCurrency] = useState("MUR");
  const [issueDate, setIssueDate] = useState(() => new Date().toISOString().slice(0, 10));
  const [secondaryDate, setSecondaryDate] = useState("");
  const [discountPercent, setDiscountPercent] = useState("0");
  const [notes, setNotes] = useState("");
  const [items, setItems] = useState<LineItem[]>([blankLine()]);
  const [convertedInvoiceId, setConvertedInvoiceId] = useState<string | null>(null);
  const [sourceQuotationNo, setSourceQuotationNo] = useState<string | null>(null);
  const [paymentCount, setPaymentCount] = useState(0);
  const [previewBlob, setPreviewBlob] = useState<Blob | null>(null);

  useEffect(() => {
    if (isNew) return;
    let cancelled = false;
    api<QuotationDetail | InvoiceDetail>(`/${id}`)
      .then((detail) => {
        if (cancelled) return;
        if (kind === "quotation") {
          const q = (detail as QuotationDetail).quotation;
          setDocNo(q.quotation_no);
          setVersion(q.version);
          setStatus(q.status);
          setContact({
            id: q.record_id,
            name: q.record_name,
            company: q.record_company,
            phone: q.record_phone || "",
            email: q.record_email || "",
          });
          setCurrency(q.currency);
          setIssueDate(q.issue_date.slice(0, 10));
          setSecondaryDate(q.valid_until?.slice(0, 10) || "");
          setDiscountPercent(String(q.discount_percent));
          setNotes(q.notes);
          setConvertedInvoiceId(q.converted_invoice_id || null);
        } else {
          const inv = (detail as InvoiceDetail).invoice;
          setDocNo(inv.invoice_no);
          setVersion(inv.version);
          setStatus(inv.status);
          setContact({
            id: inv.record_id,
            name: inv.record_name,
            company: inv.record_company,
            phone: inv.record_phone || "",
            email: inv.record_email || "",
          });
          setCurrency(inv.currency);
          setIssueDate(inv.issue_date.slice(0, 10));
          setSecondaryDate(inv.due_date?.slice(0, 10) || "");
          setDiscountPercent(String(inv.discount_percent));
          setNotes(inv.notes);
          setSourceQuotationNo(inv.quotation_no || null);
          setPaymentCount(inv.payment_count || 0);
        }
        setItems(
          detail.items.length
            ? detail.items.map((item) => ({
                description: item.description,
                quantity: String(item.quantity),
                unitPrice: String(item.unit_price_minor / 100),
              }))
            : [blankLine()],
        );
        setLoading(false);
      })
      .catch((err) => {
        if (!cancelled) {
          setError(err instanceof Error ? err.message : "Could not load");
          setLoading(false);
        }
      });
    return () => {
      cancelled = true;
    };
  }, [id, isNew, kind, api]);

  const parsedItems: DocumentItem[] = useMemo(
    () =>
      items.map((item) => ({
        description: item.description,
        quantity: Number(item.quantity) || 0,
        unit_price_minor: Math.round((Number(item.unitPrice) || 0) * 100),
      })),
    [items],
  );
  const discountValue = Number(discountPercent) || 0;
  const validItems = useMemo(
    () => parsedItems.filter((item) => item.description.trim() && item.quantity > 0),
    [parsedItems],
  );
  const { subtotalMinor, totalMinor } = computeTotals(validItems, discountValue);

  useEffect(() => {
    if (!contact || !validItems.length) {
      setPreviewBlob(null);
      return;
    }
    let cancelled = false;
    const timer = setTimeout(() => {
      buildDocumentPdf({
        kind,
        docNo: docNo || (kind === "quotation" ? "QUO-DRAFT" : "INV-DRAFT"),
        issueDate,
        secondaryDateLabel: secondaryLabel,
        secondaryDate: secondaryDate || null,
        billTo: contact,
        items: validItems,
        discountPercent: discountValue,
        currency,
        notes,
      }).then((blob) => {
        if (!cancelled) setPreviewBlob(blob);
      });
    }, 450);
    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, [kind, docNo, issueDate, secondaryLabel, secondaryDate, contact, validItems, discountValue, currency, notes]);

  async function save(nextStatus?: string) {
    if (!contact) {
      setError("Choose a contact to bill");
      return;
    }
    if (!validItems.length) {
      setError("Add at least one line item");
      return;
    }
    setSaving(true);
    setError("");
    try {
      const body: Record<string, unknown> = {
        record_id: contact.id,
        status: nextStatus || status,
        currency,
        issue_date: issueDate,
        discount_percent: discountValue,
        notes,
        version,
        items: validItems,
      };
      if (kind === "quotation") body.valid_until = secondaryDate;
      else body.due_date = secondaryDate;
      const result = await api<{ id: string }>(isNew ? "" : `/${id}`, body);
      if (isNew) {
        router.replace(`${basePath}/${result.id}`);
        return;
      }
      setVersion((v) => v + 1);
      if (nextStatus) setStatus(nextStatus);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not save");
    } finally {
      setSaving(false);
    }
  }
  async function convert() {
    if (!id) return;
    setConverting(true);
    setError("");
    try {
      const result = await quotationAPI<{ id: string }>(`/${id}/convert`, {});
      router.push(`/dashboard/invoices/${result.id}`);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not convert to an invoice");
      setConverting(false);
    }
  }
  async function download() {
    if (!contact || !validItems.length) return;
    const blob = await buildDocumentPdf({
      kind,
      docNo: docNo || (kind === "quotation" ? "QUO-DRAFT" : "INV-DRAFT"),
      issueDate,
      secondaryDateLabel: secondaryLabel,
      secondaryDate: secondaryDate || null,
      billTo: contact,
      items: validItems,
      discountPercent: discountValue,
      currency,
      notes,
    });
    downloadDocumentPdf(blob, `${docNo || kind}-${contact.name}.pdf`);
  }

  const stages = documentStages(kind);
  const title = docNo || (isNew ? `New ${kind}` : "…");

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
                <Link href={basePath}>{kind === "quotation" ? "Quotations" : "Invoices"}</Link>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbPage>{title}</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>
        </header>
        <main className="mx-auto max-w-[1600px] space-y-6 p-4 sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <Button variant="outline" size="sm" onClick={() => router.push(basePath)}>
              <ArrowLeft />
              Back to {kind === "quotation" ? "quotations" : "invoices"}
            </Button>
            {!isNew && (
              <div className="flex flex-wrap items-center gap-2">
                {stages.map((item) => (
                  <Badge
                    key={item.value}
                    variant={item.value === status ? "default" : "outline"}
                    className="whitespace-nowrap"
                  >
                    <span
                      aria-hidden="true"
                      className={`mr-1.5 size-2 shrink-0 rounded-full ${item.dot}`}
                    />
                    {item.label}
                  </Badge>
                ))}
              </div>
            )}
          </div>
          {error && (
            <Alert variant="destructive">
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          )}
          {loading ? (
            <Skeleton className="h-96 w-full" />
          ) : (
            <div className="grid gap-6 xl:grid-cols-[1.15fr_0.85fr]">
              <div className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="text-base">Bill to</CardTitle>
                    <CardDescription>Pick an existing lead or client.</CardDescription>
                  </CardHeader>
                  <CardContent className="grid gap-4 sm:grid-cols-2">
                    <div className="space-y-2 sm:col-span-2">
                      <Label>Contact</Label>
                      <ContactPicker
                        value={contact}
                        disabled={saving}
                        onChange={(c) =>
                          setContact({
                            id: c.id,
                            name: c.name,
                            company: c.company,
                            phone: c.phone,
                            email: c.email,
                          })
                        }
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="issue-date">Issue date</Label>
                      <Input
                        id="issue-date"
                        type="date"
                        value={issueDate}
                        disabled={saving}
                        onChange={(e) => setIssueDate(e.target.value)}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="secondary-date">{secondaryLabel}</Label>
                      <Input
                        id="secondary-date"
                        type="date"
                        value={secondaryDate}
                        disabled={saving}
                        onChange={(e) => setSecondaryDate(e.target.value)}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="currency">Currency</Label>
                      <Select value={currency} onValueChange={setCurrency} disabled={saving}>
                        <SelectTrigger id="currency">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          {currencies.map((value) => (
                            <SelectItem value={value} key={value}>
                              {value}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="discount">Discount %</Label>
                      <Input
                        id="discount"
                        type="text"
                        inputMode="decimal"
                        value={discountPercent}
                        disabled={saving}
                        onChange={(e) => setDiscountPercent(e.target.value)}
                      />
                    </div>
                    {kind === "invoice" && sourceQuotationNo && (
                      <p className="text-xs text-muted-foreground sm:col-span-2">
                        Converted from quotation {sourceQuotationNo}.
                      </p>
                    )}
                  </CardContent>
                </Card>
                <Card>
                  <CardHeader className="flex-row items-center justify-between space-y-0">
                    <div>
                      <CardTitle className="text-base">Line items</CardTitle>
                      <CardDescription>Description, quantity and unit price.</CardDescription>
                    </div>
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      disabled={saving}
                      onClick={() => setItems((current) => [...current, blankLine()])}
                    >
                      <Plus />
                      Add line
                    </Button>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    {items.map((item, index) => (
                      <div
                        key={index}
                        className="grid grid-cols-1 gap-2 border-b pb-3 last:border-0 last:pb-0 sm:grid-cols-[1fr_80px_120px_120px_36px] sm:items-end"
                      >
                        <div className="space-y-1">
                          {index === 0 && <Label className="text-xs">Description</Label>}
                          <Input
                            value={item.description}
                            disabled={saving}
                            placeholder="Website design, monthly retainer…"
                            onChange={(e) =>
                              setItems((current) =>
                                current.map((row, i) =>
                                  i === index ? { ...row, description: e.target.value } : row,
                                ),
                              )
                            }
                          />
                        </div>
                        <div className="space-y-1">
                          {index === 0 && <Label className="text-xs">Qty</Label>}
                          <Input
                            type="text"
                            inputMode="decimal"
                            value={item.quantity}
                            disabled={saving}
                            onChange={(e) =>
                              setItems((current) =>
                                current.map((row, i) =>
                                  i === index ? { ...row, quantity: e.target.value } : row,
                                ),
                              )
                            }
                          />
                        </div>
                        <div className="space-y-1">
                          {index === 0 && <Label className="text-xs">Unit price</Label>}
                          <Input
                            type="text"
                            inputMode="decimal"
                            placeholder="0.00"
                            value={item.unitPrice}
                            disabled={saving}
                            onChange={(e) =>
                              setItems((current) =>
                                current.map((row, i) =>
                                  i === index ? { ...row, unitPrice: e.target.value } : row,
                                ),
                              )
                            }
                          />
                        </div>
                        <div className="space-y-1">
                          {index === 0 && <Label className="text-xs">Line total</Label>}
                          <p className="whitespace-nowrap py-2 text-sm tabular-nums">
                            {formatMoney(
                              Math.round(
                                (Number(item.quantity) || 0) *
                                  (Number(item.unitPrice) || 0) *
                                  100,
                              ),
                              currency,
                            )}
                          </p>
                        </div>
                        <Button
                          type="button"
                          variant="ghost"
                          size="icon"
                          disabled={saving || items.length === 1}
                          aria-label="Remove line"
                          onClick={() =>
                            setItems((current) => current.filter((_, i) => i !== index))
                          }
                        >
                          <Trash2 />
                        </Button>
                      </div>
                    ))}
                  </CardContent>
                  <CardFooter className="flex-col items-stretch gap-1 border-t pt-4">
                    <div className="flex justify-between text-sm text-muted-foreground">
                      <span>Subtotal</span>
                      <span>{formatMoney(subtotalMinor, currency)}</span>
                    </div>
                    {discountValue > 0 && (
                      <div className="flex justify-between text-sm text-muted-foreground">
                        <span>Discount ({discountValue}%)</span>
                        <span>-{formatMoney(subtotalMinor - totalMinor, currency)}</span>
                      </div>
                    )}
                    <div className="flex justify-between text-base font-semibold">
                      <span>Total</span>
                      <span>{formatMoney(totalMinor, currency)}</span>
                    </div>
                  </CardFooter>
                </Card>
                <Card>
                  <CardHeader>
                    <CardTitle className="text-base">Notes</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <Textarea
                      value={notes}
                      disabled={saving}
                      maxLength={5000}
                      placeholder="Payment schedule, scope clarifications…"
                      onChange={(e) => setNotes(e.target.value)}
                    />
                  </CardContent>
                </Card>
                {kind === "invoice" && paymentCount > 0 && (
                  <Alert>
                    <AlertDescription>
                      This invoice has payment history, so its lines and dates are locked.
                      Use{" "}
                      <Link
                        className="text-primary hover:underline"
                        href={`${basePath}/${id}/payments`}
                      >
                        Payments
                      </Link>{" "}
                      to log a payment or a refund.
                    </AlertDescription>
                  </Alert>
                )}
                <div className="flex flex-wrap items-center gap-2">
                  <Button
                    disabled={saving || (kind === "invoice" && paymentCount > 0)}
                    onClick={() => save()}
                  >
                    {saving && <Loader2 className="animate-spin" />}
                    Save {isNew ? "" : "changes"}
                  </Button>
                  {!isNew && kind === "quotation" && status === "draft" && (
                    <Button variant="outline" disabled={saving} onClick={() => save("sent")}>
                      <Send />
                      Mark as sent
                    </Button>
                  )}
                  {!isNew && kind === "quotation" && status === "sent" && (
                    <>
                      <Button variant="outline" disabled={saving} onClick={() => save("accepted")}>
                        <CheckCircle2 />
                        Mark accepted
                      </Button>
                      <Button variant="outline" disabled={saving} onClick={() => save("declined")}>
                        <XCircle />
                        Mark declined
                      </Button>
                    </>
                  )}
                  {!isNew && kind === "quotation" && status === "accepted" && !convertedInvoiceId && (
                    <Button disabled={converting} onClick={convert}>
                      {converting && <Loader2 className="animate-spin" />}
                      Convert to invoice
                    </Button>
                  )}
                  {!isNew && kind === "quotation" && convertedInvoiceId && (
                    <Button variant="outline" asChild>
                      <Link href={`/dashboard/invoices/${convertedInvoiceId}`}>
                        View invoice
                        <ArrowUpRight />
                      </Link>
                    </Button>
                  )}
                  {!isNew && kind === "invoice" && status === "draft" && (
                    <Button variant="outline" disabled={saving} onClick={() => save("sent")}>
                      <Send />
                      Mark as sent
                    </Button>
                  )}
                  {!isNew &&
                    kind === "invoice" &&
                    (status === "sent" || status === "partially_paid") && (
                      <>
                        <Button variant="outline" asChild>
                          <Link href={`${basePath}/${id}/payments`}>
                            <WalletCards />
                            Log payment
                          </Link>
                        </Button>
                        {paymentCount === 0 && (
                          <Button
                            variant="outline"
                            disabled={saving}
                            onClick={() => save("void")}
                          >
                            <XCircle />
                            Void
                          </Button>
                        )}
                      </>
                    )}
                  {!isNew && kind === "invoice" && paymentCount > 0 && (
                    <Button variant="outline" asChild>
                      <Link href={`${basePath}/${id}/payments`}>
                        <WalletCards />
                        View payments
                      </Link>
                    </Button>
                  )}
                </div>
              </div>
              <aside className="space-y-3 xl:sticky xl:top-8 xl:self-start">
                <div className="flex items-center justify-between">
                  <p className="text-sm font-medium">Live PDF preview</p>
                  <Button
                    variant="outline"
                    size="sm"
                    disabled={!contact || !validItems.length}
                    onClick={download}
                  >
                    <Download />
                    Download PDF
                  </Button>
                </div>
                <PdfPreview blob={previewBlob} title={kind} />
              </aside>
            </div>
          )}
        </main>
      </div>
    </SidebarProvider>
  );
}
