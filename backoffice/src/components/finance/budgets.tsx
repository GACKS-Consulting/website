"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import {
  AlertTriangle,
  Loader2,
  PiggyBank,
  Plus,
  RefreshCw,
  Search,
  SquarePen,
  Wallet,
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
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import { displayDate, formatMoney } from "@/lib/crm";
import { amountValue, parseAmount } from "@/lib/payments";
import { categoryLabel, financeCurrencies } from "@/lib/finance";
import {
  createBudget,
  getBudget,
  listBudgets,
  potProgress,
  potTone,
  updateBudget,
  type BudgetPot,
  type BudgetPotEntry,
  type BudgetSummary,
} from "@/lib/budgets";

const toneBar: Record<string, string> = {
  over: "[&>div]:bg-destructive",
  tight: "[&>div]:bg-amber-500",
  ok: "",
};

export function BudgetsWorkspace() {
  const [pots, setPots] = useState<BudgetPot[] | null>(null);
  const [summary, setSummary] = useState<BudgetSummary[]>([]);
  const [total, setTotal] = useState(0);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [status, setStatus] = useState("open");
  const [search, setSearch] = useState("");
  const [currency, setCurrency] = useState("all");
  const [page, setPage] = useState(1);
  const [version, setVersion] = useState(0);
  const [editing, setEditing] = useState<BudgetPot | null>(null);
  const [creating, setCreating] = useState(false);
  const [viewing, setViewing] = useState<BudgetPot | null>(null);

  useEffect(() => {
    const controller = new AbortController();
    setError("");
    const timer = setTimeout(() => {
      listBudgets(
        {
          status: status === "all" ? "" : status,
          q: search,
          currency: currency === "all" ? "" : currency,
          page,
        },
        controller.signal,
      )
        .then((result) => {
          setPots(result.pots);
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
  }, [status, search, currency, page, version]);

  function reload() {
    setVersion((value) => value + 1);
  }

  return (
    <SidebarProvider>
      <AppSidebar onError={setError} />
      <SidebarInset className="min-w-0">
        <header className="flex h-16 items-center gap-4 border-b bg-card px-4 sm:px-8">
          <SidebarTrigger />
          <Breadcrumb>
            <BreadcrumbList>
              <BreadcrumbItem>Finance</BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbPage>Budget pots</BreadcrumbPage>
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
              <h1 className="text-3xl font-semibold tracking-tight">Budget pots</h1>
              <p className="text-sm text-muted-foreground">
                Set money aside for a purpose. A pot runs until it is spent or closed —
                it does not reset each month.
              </p>
            </div>
            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                size="icon"
                aria-label="Refresh pots"
                onClick={reload}
              >
                <RefreshCw className={pots ? "" : "animate-spin"} />
              </Button>
              <Button onClick={() => setCreating(true)}>
                <Plus />
                New pot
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
              label="Allocated across open pots"
              icon={PiggyBank}
              tone="text-primary"
              loading={!pots}
              amounts={summary.map((row) => [row.currency, row.allocated_minor])}
            />
            <SummaryCard
              label="Spent"
              icon={Wallet}
              tone="text-amber-600"
              loading={!pots}
              amounts={summary.map((row) => [row.currency, row.spent_minor])}
            />
            <SummaryCard
              label="Still available"
              icon={PiggyBank}
              tone="text-emerald-600"
              loading={!pots}
              amounts={summary.map((row) => [row.currency, row.remaining_minor])}
              signed
            />
          </div>

          <Card className="min-w-0">
            <CardHeader className="gap-4">
              <Tabs
                value={status}
                onValueChange={(value) => {
                  setStatus(value);
                  setPage(1);
                }}
              >
                <TabsList>
                  <TabsTrigger value="open">Open</TabsTrigger>
                  <TabsTrigger value="closed">Closed</TabsTrigger>
                  <TabsTrigger value="all">All</TabsTrigger>
                </TabsList>
              </Tabs>
              <div className="flex flex-wrap items-center gap-2">
                <div className="relative w-full sm:max-w-xs">
                  <Search className="pointer-events-none absolute left-3 top-2.5 size-4 text-muted-foreground" />
                  <Input
                    className="pl-9"
                    aria-label="Search pots"
                    placeholder="Pot name or number…"
                    value={search}
                    onChange={(event) => {
                      setSearch(event.target.value);
                      setPage(1);
                    }}
                  />
                </div>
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
              </div>
            </CardHeader>
            <CardContent>
              {!pots ? (
                <div className="space-y-3" role="status" aria-label="Loading pots">
                  {[1, 2, 3].map((i) => (
                    <Skeleton key={i} className="h-20 w-full" />
                  ))}
                </div>
              ) : !pots.length ? (
                <p className="py-10 text-center text-sm text-muted-foreground">
                  {search || currency !== "all"
                    ? "No matching pots."
                    : status === "closed"
                      ? "No closed pots."
                      : "No pots yet. Create one to earmark money for a purpose."}
                </p>
              ) : (
                <div className="space-y-3">
                  {pots.map((pot) => {
                    const tone = potTone(pot);
                    return (
                      <div
                        key={pot.id}
                        className="rounded-xl border p-4 transition-colors hover:border-primary/40"
                      >
                        <div className="flex flex-wrap items-start justify-between gap-3">
                          <div className="min-w-0">
                            <div className="flex flex-wrap items-center gap-2">
                              <button
                                type="button"
                                className="text-left font-medium hover:underline"
                                onClick={() => setViewing(pot)}
                              >
                                {pot.name}
                              </button>
                              <Badge variant="outline">{pot.pot_no}</Badge>
                              {pot.status === "closed" && (
                                <Badge variant="secondary">Closed</Badge>
                              )}
                              {tone === "over" && (
                                <Badge variant="destructive">
                                  <AlertTriangle className="mr-1 size-3" />
                                  Over
                                </Badge>
                              )}
                            </div>
                            {pot.description && (
                              <p className="mt-1 text-sm text-muted-foreground">
                                {pot.description}
                              </p>
                            )}
                          </div>
                          <div className="flex items-center gap-2">
                            <div className="text-right">
                              <p className="text-lg font-semibold tabular-nums">
                                {pot.remaining_minor < 0 ? "−" : ""}
                                {formatMoney(
                                  Math.abs(pot.remaining_minor),
                                  pot.currency,
                                )}
                              </p>
                              <p className="text-xs text-muted-foreground">
                                {pot.remaining_minor < 0 ? "over budget" : "left"}
                              </p>
                            </div>
                            <Button
                              variant="ghost"
                              size="icon"
                              className="size-8"
                              aria-label={`Edit ${pot.name}`}
                              onClick={() => setEditing(pot)}
                            >
                              <SquarePen />
                            </Button>
                          </div>
                        </div>
                        <div className="mt-3 space-y-1">
                          <Progress
                            value={potProgress(pot)}
                            className={toneBar[tone]}
                          />
                          <div className="flex flex-wrap justify-between gap-2 text-xs text-muted-foreground">
                            <span>
                              {formatMoney(pot.spent_minor, pot.currency)} spent of{" "}
                              {formatMoney(pot.allocated_minor, pot.currency)}
                            </span>
                            <span>
                              {Math.round(potProgress(pot))}% ·{" "}
                              <button
                                type="button"
                                className="hover:text-foreground hover:underline"
                                onClick={() => setViewing(pot)}
                              >
                                {pot.entry_count}{" "}
                                {pot.entry_count === 1 ? "entry" : "entries"}
                              </button>
                            </span>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
              <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                <p className="text-xs text-muted-foreground">
                  {total} pots · Page {page} of {Math.max(1, Math.ceil(total / 25))}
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
            </CardContent>
          </Card>

          <p className="text-xs text-muted-foreground">
            Tag an expense to a pot when you add it in{" "}
            <Link className="text-primary hover:underline" href="/dashboard/finance">
              Money in &amp; out
            </Link>
            . Money tagged back in — a supplier refund, say — restores the pot.
          </p>
        </main>

        <PotDialog
          pot={editing}
          open={creating || !!editing}
          onOpenChange={(open) => {
            if (!open) {
              setCreating(false);
              setEditing(null);
            }
          }}
          onSaved={(message) => {
            setNotice(message);
            setCreating(false);
            setEditing(null);
            reload();
          }}
        />
        <PotEntriesDialog pot={viewing} onClose={() => setViewing(null)} />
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
  icon: typeof Wallet;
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

function PotDialog({
  pot,
  open,
  onOpenChange,
  onSaved,
}: {
  pot: BudgetPot | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSaved: (message: string) => void;
}) {
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [allocated, setAllocated] = useState("");
  const [currency, setCurrency] = useState("MUR");
  const [status, setStatus] = useState<"open" | "closed">("open");
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (!open) return;
    setName(pot?.name || "");
    setDescription(pot?.description || "");
    setAllocated(pot ? amountValue(pot.allocated_minor) : "");
    setCurrency(pot?.currency || "MUR");
    setStatus(pot?.status || "open");
    setError("");
  }, [open, pot]);

  async function save() {
    setError("");
    let allocatedMinor: number;
    try {
      allocatedMinor = parseAmount(allocated);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Enter a valid amount");
      return;
    }
    if (!name.trim()) {
      setError("Give the pot a name.");
      return;
    }
    setSaving(true);
    try {
      const input = {
        name: name.trim(),
        description: description.trim(),
        allocated_minor: allocatedMinor,
        currency,
        status,
        version: pot?.version || 0,
      };
      if (pot) {
        await updateBudget(pot.id, input);
        onSaved(`${pot.name} updated.`);
      } else {
        await createBudget(input);
        onSaved(`${input.name} created.`);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not save the pot");
    } finally {
      setSaving(false);
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[90svh] overflow-y-auto sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>{pot ? `Edit ${pot.pot_no}` : "New budget pot"}</DialogTitle>
          <DialogDescription>
            {pot
              ? "Change the allocation as plans shift, or close the pot when it is done."
              : "Set money aside for a purpose. It rolls over until spent or closed."}
          </DialogDescription>
        </DialogHeader>

        {error && (
          <Alert variant="destructive">
            <AlertDescription>{error}</AlertDescription>
          </Alert>
        )}

        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-2 sm:col-span-2">
            <Label htmlFor="pot-name">Name</Label>
            <Input
              id="pot-name"
              maxLength={80}
              value={name}
              onChange={(event) => setName(event.target.value)}
              placeholder="New office fit-out"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="pot-allocated">Allocated</Label>
            <Input
              id="pot-allocated"
              inputMode="decimal"
              placeholder="0.00"
              value={allocated}
              onChange={(event) => setAllocated(event.target.value)}
            />
          </div>
          <div className="space-y-2">
            <Label>Currency</Label>
            <Select
              value={currency}
              onValueChange={setCurrency}
              disabled={!!pot && pot.entry_count > 0}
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
            {!!pot && pot.entry_count > 0 && (
              <p className="text-xs text-muted-foreground">
                Locked — the pot already has entries.
              </p>
            )}
          </div>
          <div className="space-y-2 sm:col-span-2">
            <Label htmlFor="pot-description">What is it for?</Label>
            <Textarea
              id="pot-description"
              className="min-h-20"
              maxLength={500}
              value={description}
              onChange={(event) => setDescription(event.target.value)}
              placeholder="Desks, chairs and the network cabinet for the Ebene office."
            />
          </div>
          {pot && (
            <div className="space-y-2 sm:col-span-2">
              <Label>Status</Label>
              <Select
                value={status}
                onValueChange={(value) => setStatus(value as "open" | "closed")}
              >
                <SelectTrigger aria-label="Status">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="open">Open — can take new spending</SelectItem>
                  <SelectItem value="closed">Closed — no new spending</SelectItem>
                </SelectContent>
              </Select>
            </div>
          )}
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          <Button disabled={saving || !name.trim() || !allocated} onClick={save}>
            {saving && <Loader2 className="animate-spin" />}
            {pot ? "Save changes" : "Create pot"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

function PotEntriesDialog({
  pot,
  onClose,
}: {
  pot: BudgetPot | null;
  onClose: () => void;
}) {
  const [entries, setEntries] = useState<BudgetPotEntry[] | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!pot) {
      setEntries(null);
      return;
    }
    const controller = new AbortController();
    setError("");
    getBudget(pot.id, controller.signal)
      .then((result) => setEntries(result.entries))
      .catch((err) => {
        if (!controller.signal.aborted) setError(err.message);
      });
    return () => controller.abort();
  }, [pot]);

  return (
    <Dialog open={!!pot} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="max-h-[90svh] overflow-y-auto sm:max-w-3xl">
        <DialogHeader>
          <DialogTitle>{pot?.name}</DialogTitle>
          <DialogDescription>
            {pot &&
              `${formatMoney(pot.spent_minor, pot.currency)} spent of ${formatMoney(
                pot.allocated_minor,
                pot.currency,
              )}.`}
          </DialogDescription>
        </DialogHeader>

        {error && (
          <Alert variant="destructive">
            <AlertDescription>{error}</AlertDescription>
          </Alert>
        )}

        {!entries ? (
          <Skeleton className="h-40 w-full" />
        ) : !entries.length ? (
          <p className="py-8 text-center text-sm text-muted-foreground">
            Nothing has been tagged to this pot yet.
          </p>
        ) : (
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Date</TableHead>
                <TableHead>Entry</TableHead>
                <TableHead>Description</TableHead>
                <TableHead>Category</TableHead>
                <TableHead className="text-right">Amount</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {entries.map((entry) => {
                const out = entry.direction === "out";
                return (
                  <TableRow key={entry.id}>
                    <TableCell className="whitespace-nowrap">
                      {displayDate(entry.entry_date)}
                    </TableCell>
                    <TableCell className="font-medium">{entry.entry_no}</TableCell>
                    <TableCell>{entry.description}</TableCell>
                    <TableCell className="whitespace-nowrap">
                      {categoryLabel(entry.category)}
                    </TableCell>
                    <TableCell
                      className={`whitespace-nowrap text-right font-semibold ${
                        out ? "text-amber-600" : "text-emerald-600"
                      }`}
                    >
                      {out ? "−" : "+"}
                      {formatMoney(entry.amount_minor, entry.currency)}
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        )}

        <DialogFooter>
          <Button variant="outline" onClick={onClose}>
            Close
          </Button>
          {pot && (
            <Button asChild>
              <Link href={`/dashboard/finance?pot=${pot.id}`}>Open in the ledger</Link>
            </Button>
          )}
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
