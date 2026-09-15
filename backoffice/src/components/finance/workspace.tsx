"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowDownLeft,
  ArrowUpRight,
  Loader2,
  Plus,
  RefreshCw,
  Scale,
  Search,
  SquarePen,
  Trash2,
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
} from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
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
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { displayDate, formatMoney } from "@/lib/crm";
import { amountValue, parseAmount } from "@/lib/payments";
import { listBudgets, type BudgetPot } from "@/lib/budgets";
import {
  categoriesFor,
  categoryLabel,
  createFinanceEntry,
  deleteFinanceEntry,
  updateFinanceEntry,
  financeCurrencies,
  financeMethods,
  listFinance,
  methodLabel,
  periodRange,
  type FinanceDirection,
  type FinanceEntry,
  type FinanceSummary,
} from "@/lib/finance";

const periods = [
  { value: "month", label: "This month" },
  { value: "quarter", label: "This quarter" },
  { value: "year", label: "This year" },
  { value: "all", label: "All time" },
];
const today = () => {
  const now = new Date();
  return new Date(now.getTime() - now.getTimezoneOffset() * 60_000)
    .toISOString()
    .slice(0, 10);
};

export function FinanceWorkspace() {
  const [entries, setEntries] = useState<FinanceEntry[] | null>(null);
  const [summary, setSummary] = useState<FinanceSummary[]>([]);
  const [total, setTotal] = useState(0);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [direction, setDirection] = useState("all");
  const [period, setPeriod] = useState("month");
  const [currency, setCurrency] = useState("all");
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [version, setVersion] = useState(0);
  const [pot, setPot] = useState("all");
  const [pots, setPots] = useState<BudgetPot[]>([]);
  const [adding, setAdding] = useState(false);
  const [editing, setEditing] = useState<FinanceEntry | null>(null);
  const [removing, setRemoving] = useState<FinanceEntry | null>(null);
  const [busy, setBusy] = useState(false);

  // Deep link from a pot: /dashboard/finance?pot=<id>
  useEffect(() => {
    const linked = new URLSearchParams(window.location.search).get("pot");
    if (!linked) return;
    setPot(linked);
    setPeriod("all");
    window.history.replaceState(null, "", window.location.pathname);
  }, []);

  // Open pots feed both the filter and the entry form.
  useEffect(() => {
    const controller = new AbortController();
    listBudgets({ status: "open", page: 1 }, controller.signal)
      .then((result) => setPots(result.pots))
      .catch(() => {});
    return () => controller.abort();
  }, [version]);

  useEffect(() => {
    const controller = new AbortController();
    setError("");
    const range = periodRange(period);
    const timer = setTimeout(() => {
      listFinance(
        {
          direction: direction === "all" ? "" : direction,
          q: search,
          currency: currency === "all" ? "" : currency,
          pot: pot === "all" ? "" : pot,
          page,
          ...range,
        },
        controller.signal,
      )
        .then((result) => {
          setEntries(result.entries);
          setSummary(result.summary);
          setTotal(result.total);
        })
        .catch((err) => {
          if (!controller.signal.aborted) setError(err.message);
        });
    }, 200);
    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [direction, period, currency, pot, search, page, version]);

  function reload() {
    setVersion((value) => value + 1);
  }

  async function remove() {
    if (!removing) return;
    setBusy(true);
    setError("");
    try {
      await deleteFinanceEntry(removing.id);
      setNotice(`${removing.entry_no} removed.`);
      setRemoving(null);
      reload();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not remove the entry");
    } finally {
      setBusy(false);
    }
  }

  return (
    <SidebarProvider>
      <AppSidebar onError={setError} />
      <SidebarInset className="min-w-0">
        <header className="flex h-16 items-center gap-4 border-b bg-card px-4 sm:px-8">
          <SidebarTrigger />
          <Breadcrumb>
            <BreadcrumbList>
              <BreadcrumbItem>
                <BreadcrumbPage>Finance</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>
        </header>
        <main className="mx-auto w-full max-w-[1600px] space-y-6 p-4 sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="space-y-2">
              <p className="text-[10px] font-semibold tracking-[0.2em] text-primary">
                FINANCE
              </p>
              <h1 className="text-3xl font-semibold tracking-tight">Money in & out</h1>
              <p className="text-sm text-muted-foreground">
                Invoice payments flow in automatically. Add anything else by hand.
              </p>
            </div>
            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                size="icon"
                aria-label="Refresh the ledger"
                onClick={reload}
              >
                <RefreshCw className={entries ? "" : "animate-spin"} />
              </Button>
              <Button onClick={() => setAdding(true)}>
                <Plus />
                Add entry
              </Button>
            </div>
          </div>

          {error && (
            <Alert variant="destructive">
              <AlertDescription className="flex items-center justify-between gap-3">
                {error}
                <Button variant="outline" size="sm" onClick={reload}>
                  Retry
                </Button>
              </AlertDescription>
            </Alert>
          )}
          {notice && (
            <Alert>
              <AlertDescription>{notice}</AlertDescription>
            </Alert>
          )}

          <div className="grid gap-4 sm:grid-cols-3">
            <SummaryCard
              label="Money in"
              icon={ArrowDownLeft}
              tone="text-emerald-600"
              loading={!entries}
              amounts={summary.map((row) => [row.currency, row.in_minor])}
            />
            <SummaryCard
              label="Money out"
              icon={ArrowUpRight}
              tone="text-amber-600"
              loading={!entries}
              amounts={summary.map((row) => [row.currency, row.out_minor])}
            />
            <SummaryCard
              label="Net"
              icon={Scale}
              tone="text-primary"
              loading={!entries}
              amounts={summary.map((row) => [row.currency, row.net_minor])}
              signed
            />
          </div>

          <Card className="min-w-0">
            <CardHeader className="gap-4">
              <Tabs
                value={direction}
                onValueChange={(value) => {
                  setDirection(value);
                  setPage(1);
                }}
              >
                <TabsList>
                  <TabsTrigger value="all">All</TabsTrigger>
                  <TabsTrigger value="in">Money in</TabsTrigger>
                  <TabsTrigger value="out">Money out</TabsTrigger>
                </TabsList>
              </Tabs>
              <div className="flex flex-wrap items-center gap-2">
                <div className="relative w-full sm:max-w-xs">
                  <Search className="pointer-events-none absolute left-3 top-2.5 size-4 text-muted-foreground" />
                  <Input
                    className="pl-9"
                    aria-label="Search the ledger"
                    placeholder="Entry no, description, name or reference…"
                    value={search}
                    onChange={(event) => {
                      setSearch(event.target.value);
                      setPage(1);
                    }}
                  />
                </div>
                <Select
                  value={period}
                  onValueChange={(value) => {
                    setPeriod(value);
                    setPage(1);
                  }}
                >
                  <SelectTrigger aria-label="Filter by period" className="w-40">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {periods.map((item) => (
                      <SelectItem key={item.value} value={item.value}>
                        {item.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <Select
                  value={currency}
                  onValueChange={(value) => {
                    setCurrency(value);
                    setPage(1);
                  }}
                >
                  <SelectTrigger aria-label="Filter by currency" className="w-36">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All currencies</SelectItem>
                    {financeCurrencies.map((code) => (
                      <SelectItem key={code} value={code}>
                        {code}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <Select
                  value={pot}
                  onValueChange={(value) => {
                    setPot(value);
                    setPage(1);
                  }}
                >
                  <SelectTrigger aria-label="Filter by budget pot" className="w-44">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All pots</SelectItem>
                    {pots.map((item) => (
                      <SelectItem key={item.id} value={item.id}>
                        {item.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </CardHeader>
            <CardContent>
              {!entries ? (
                <div className="space-y-3" role="status" aria-label="Loading the ledger">
                  {[1, 2, 3].map((i) => (
                    <Skeleton key={i} className="h-14 w-full" />
                  ))}
                </div>
              ) : (
                <>
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Date</TableHead>
                        <TableHead>Entry</TableHead>
                        <TableHead>Description</TableHead>
                        <TableHead>Category</TableHead>
                        <TableHead>Pot</TableHead>
                        <TableHead>Source</TableHead>
                        <TableHead>Method</TableHead>
                        <TableHead className="text-right">Amount</TableHead>
                        <TableHead className="w-0" />
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {entries.map((entry) => {
                        const out = entry.direction === "out";
                        return (
                          <TableRow key={`${entry.source}-${entry.id}`}>
                            <TableCell className="whitespace-nowrap">
                              {displayDate(entry.entry_date)}
                            </TableCell>
                            <TableCell className="font-medium">
                              {entry.entry_no}
                            </TableCell>
                            <TableCell>
                              {entry.invoice_id ? (
                                <Link
                                  className="text-primary hover:underline"
                                  href={`/dashboard/invoices/${entry.invoice_id}/payments`}
                                >
                                  {entry.description}
                                </Link>
                              ) : (
                                entry.description
                              )}
                              {entry.record_name && (
                                <p className="text-xs text-muted-foreground">
                                  {entry.record_name}
                                </p>
                              )}
                            </TableCell>
                            <TableCell className="whitespace-nowrap">
                              {categoryLabel(entry.category)}
                            </TableCell>
                            <TableCell className="whitespace-nowrap">
                              {entry.pot_name ? (
                                <Badge variant="outline">{entry.pot_name}</Badge>
                              ) : (
                                <span className="text-muted-foreground">—</span>
                              )}
                            </TableCell>
                            <TableCell>
                              <Badge
                                variant={entry.source === "payment" ? "secondary" : "outline"}
                              >
                                {entry.source === "payment" ? "Invoice" : "Manual"}
                              </Badge>
                            </TableCell>
                            <TableCell className="whitespace-nowrap">
                              {methodLabel(entry.method)}
                            </TableCell>
                            <TableCell
                              className={`whitespace-nowrap text-right font-semibold ${
                                out ? "text-amber-600" : "text-emerald-600"
                              }`}
                            >
                              {out ? "−" : "+"}
                              {formatMoney(entry.amount_minor, entry.currency)}
                            </TableCell>
                            <TableCell className="text-right">
                              {entry.source === "manual" && (
                                <div className="flex justify-end gap-1">
                                  <Tooltip>
                                    <TooltipTrigger asChild>
                                      <Button
                                        variant="ghost"
                                        size="icon"
                                        className="size-8"
                                        aria-label={`Edit ${entry.entry_no}`}
                                        onClick={() => setEditing(entry)}
                                      >
                                        <SquarePen />
                                      </Button>
                                    </TooltipTrigger>
                                    <TooltipContent>Edit</TooltipContent>
                                  </Tooltip>
                                  <Tooltip>
                                    <TooltipTrigger asChild>
                                      <Button
                                        variant="ghost"
                                        size="icon"
                                        className="size-8"
                                        aria-label={`Remove ${entry.entry_no}`}
                                        onClick={() => setRemoving(entry)}
                                      >
                                        <Trash2 />
                                      </Button>
                                    </TooltipTrigger>
                                    <TooltipContent>Remove</TooltipContent>
                                  </Tooltip>
                                </div>
                              )}
                            </TableCell>
                          </TableRow>
                        );
                      })}
                    </TableBody>
                  </Table>
                  {!entries.length && (
                    <p className="py-10 text-center text-sm text-muted-foreground">
                      {search || direction !== "all" || currency !== "all"
                        ? "No matching entries in this period."
                        : "Nothing recorded in this period yet."}
                    </p>
                  )}
                  <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                    <p className="text-xs text-muted-foreground">
                      {total} entries · Page {page} of {Math.max(1, Math.ceil(total / 25))}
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
                        disabled={page * 25 >= total}
                        onClick={() => setPage((value) => value + 1)}
                      >
                        Next
                      </Button>
                    </div>
                  </div>
                </>
              )}
            </CardContent>
          </Card>
        </main>

        <EntryDialog
          open={adding || !!editing}
          entry={editing}
          pots={pots}
          onOpenChange={(open) => {
            if (!open) {
              setAdding(false);
              setEditing(null);
            }
          }}
          onSaved={(entryNo, edited) => {
            setNotice(`${entryNo} ${edited ? "updated" : "added"}.`);
            setAdding(false);
            setEditing(null);
            reload();
          }}
        />

        <Dialog open={!!removing} onOpenChange={(open) => !open && setRemoving(null)}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Remove {removing?.entry_no}?</DialogTitle>
              <DialogDescription>
                The entry stops counting towards your totals. It stays on record for
                auditing and cannot be restored from here.
              </DialogDescription>
            </DialogHeader>
            <DialogFooter>
              <Button variant="outline" onClick={() => setRemoving(null)}>
                Keep it
              </Button>
              <Button variant="destructive" disabled={busy} onClick={remove}>
                {busy && <Loader2 className="animate-spin" />}
                Remove entry
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </SidebarInset>
    </SidebarProvider>
  );
}

function SummaryCard({
  label,
  icon: Icon,
  tone,
  amounts,
  loading,
  signed,
}: {
  label: string;
  icon: typeof Scale;
  tone: string;
  amounts: [string, number][];
  loading: boolean;
  signed?: boolean;
}) {
  return (
    <Card>
      <CardHeader className="flex-row items-center justify-between space-y-0 pb-3">
        <CardDescription>{label}</CardDescription>
        <Icon className={`size-4 ${tone}`} />
      </CardHeader>
      <CardContent>
        {loading ? (
          <Skeleton className="h-8 w-28" />
        ) : !amounts.length ? (
          <p className="text-2xl font-semibold tabular-nums">—</p>
        ) : (
          <div className="space-y-0.5">
            {amounts.map(([currency, minor]) => (
              <p
                key={currency}
                className={`text-2xl font-semibold tabular-nums ${
                  signed && minor < 0 ? "text-destructive" : ""
                }`}
              >
                {signed && minor < 0 ? "−" : ""}
                {formatMoney(Math.abs(minor), currency)}
              </p>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}

function EntryDialog({
  open,
  entry,
  pots,
  onOpenChange,
  onSaved,
}: {
  open: boolean;
  entry?: FinanceEntry | null;
  pots: BudgetPot[];
  onOpenChange: (open: boolean) => void;
  onSaved: (entryNo: string, edited: boolean) => void;
}) {
  const [direction, setDirection] = useState<FinanceDirection>("out");
  const [category, setCategory] = useState("software");
  const [description, setDescription] = useState("");
  const [amount, setAmount] = useState("");
  const [currency, setCurrency] = useState("MUR");
  const [method, setMethod] = useState("bank_transfer");
  const [entryDate, setEntryDate] = useState(today);
  const [reference, setReference] = useState("");
  const [notes, setNotes] = useState("");
  const [pot, setPot] = useState("none");
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);
  // A pot holds a single currency, so only matching pots can take this entry.
  const eligiblePots = pots.filter((item) => item.currency === currency);

  useEffect(() => {
    if (!open) return;
    setDirection(entry?.direction || "out");
    setCategory(entry?.category || "software");
    setDescription(entry?.description || "");
    setAmount(entry ? amountValue(entry.amount_minor) : "");
    setCurrency(entry?.currency || "MUR");
    setMethod(entry?.method || "bank_transfer");
    setEntryDate(entry?.entry_date?.slice(0, 10) || today());
    setReference(entry?.reference || "");
    setNotes(entry?.notes || "");
    setPot(entry?.pot_id || "none");
    setError("");
  }, [open, entry]);

  function switchDirection(next: FinanceDirection) {
    setDirection(next);
    setCategory(next === "in" ? "sale" : "software");
  }

  async function save() {
    setError("");
    let amountMinor: number;
    try {
      amountMinor = parseAmount(amount);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Enter a valid amount");
      return;
    }
    if (!description.trim()) {
      setError("Add a short description so the entry is recognisable later.");
      return;
    }
    setSaving(true);
    try {
      const input = {
        direction,
        category,
        description: description.trim(),
        amount_minor: amountMinor,
        currency,
        method,
        entry_date: entryDate,
        record_id: entry?.record_id || "",
        pot_id: pot === "none" ? "" : pot,
        reference,
        notes,
      };
      if (entry) {
        await updateFinanceEntry(entry.id, { ...input, version: entry.version });
        onSaved(entry.entry_no, true);
      } else {
        const result = await createFinanceEntry(input);
        onSaved(result.entry_no, false);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not save the entry");
    } finally {
      setSaving(false);
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[90svh] overflow-y-auto sm:max-w-xl">
        <DialogHeader>
          <DialogTitle>
            {entry ? `Edit ${entry.entry_no}` : "Add a finance entry"}
          </DialogTitle>
          <DialogDescription>
            {entry
              ? "Correct any detail. Totals and pot balances update straight away."
              : "For money that does not come from an invoice — a cash sale, a capital injection, or any expense."}
          </DialogDescription>
        </DialogHeader>

        {error && (
          <Alert variant="destructive">
            <AlertDescription>{error}</AlertDescription>
          </Alert>
        )}

        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-2 sm:col-span-2">
            <Label>Direction</Label>
            <div className="grid grid-cols-2 gap-2">
              {(
                [
                  { value: "in", label: "Money in", icon: ArrowDownLeft },
                  { value: "out", label: "Money out", icon: ArrowUpRight },
                ] as const
              ).map((item) => (
                <button
                  key={item.value}
                  type="button"
                  role="radio"
                  aria-checked={direction === item.value}
                  onClick={() => switchDirection(item.value)}
                  className={`flex min-h-16 items-center justify-center gap-2 rounded-lg border text-sm font-medium transition-colors ${
                    direction === item.value
                      ? "border-primary bg-primary/5 text-primary ring-1 ring-primary"
                      : "hover:bg-muted"
                  }`}
                >
                  <item.icon className="size-4" />
                  {item.label}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-2 sm:col-span-2">
            <Label htmlFor="finance-description">Description</Label>
            <Input
              id="finance-description"
              maxLength={200}
              value={description}
              onChange={(event) => setDescription(event.target.value)}
              placeholder={
                direction === "in" ? "Cash sale — logo design" : "Figma annual plan"
              }
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="finance-amount">Amount</Label>
            <Input
              id="finance-amount"
              inputMode="decimal"
              placeholder="0.00"
              value={amount}
              onChange={(event) => setAmount(event.target.value)}
            />
          </div>
          <div className="space-y-2">
            <Label>Currency</Label>
            <Select
              value={currency}
              onValueChange={(value) => {
                setCurrency(value);
                setPot("none");
              }}
            >
              <SelectTrigger aria-label="Currency">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {financeCurrencies.map((code) => (
                  <SelectItem key={code} value={code}>
                    {code}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label>Category</Label>
            <Select value={category} onValueChange={setCategory}>
              <SelectTrigger aria-label="Category">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {categoriesFor(direction).map((item) => (
                  <SelectItem key={item.value} value={item.value}>
                    {item.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <Label>Method</Label>
            <Select value={method} onValueChange={setMethod}>
              <SelectTrigger aria-label="Method">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {financeMethods.map((item) => (
                  <SelectItem key={item.value} value={item.value}>
                    {item.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2 sm:col-span-2">
            <Label>Budget pot</Label>
            <Select value={pot} onValueChange={setPot} disabled={!eligiblePots.length}>
              <SelectTrigger aria-label="Budget pot">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="none">No pot</SelectItem>
                {eligiblePots.map((item) => (
                  <SelectItem key={item.id} value={item.id}>
                    {item.name} · {formatMoney(item.remaining_minor, item.currency)} left
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <p className="text-xs text-muted-foreground">
              {eligiblePots.length
                ? "Money out draws the pot down; money in restores it."
                : `No open pots in ${currency}.`}
            </p>
          </div>
          <div className="space-y-2">
            <Label htmlFor="finance-date">Date</Label>
            <Input
              id="finance-date"
              type="date"
              max={today()}
              value={entryDate}
              onChange={(event) => setEntryDate(event.target.value)}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="finance-reference">Reference</Label>
            <Input
              id="finance-reference"
              value={reference}
              onChange={(event) => setReference(event.target.value)}
              placeholder="Invoice or receipt number"
            />
          </div>

          <div className="space-y-2 sm:col-span-2">
            <Label htmlFor="finance-notes">Notes</Label>
            <Textarea
              id="finance-notes"
              className="min-h-20"
              maxLength={2000}
              value={notes}
              onChange={(event) => setNotes(event.target.value)}
            />
          </div>
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          <Button disabled={saving || !amount || !description.trim()} onClick={save}>
            {saving && <Loader2 className="animate-spin" />}
            {entry ? "Save changes" : "Add entry"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
