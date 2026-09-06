"use client";
import { useEffect, useRef, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import {
  ArrowUpRight,
  CalendarClock,
  Loader2,
  Plus,
  RefreshCw,
  Search,
  UserCheck,
  Users,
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
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
} from "@/components/ui/sheet";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { RecordForm } from "./record-form";
import { RecordDetail } from "./record-detail";
import {
  crmAPI,
  displayDate,
  money,
  stages,
  stageDot,
  stageLabel,
  type CRMKind,
  type CRMList,
  type CRMDetail,
  type CRMRecord,
} from "@/lib/crm";

export function CRMWorkspace({ kind }: { kind: CRMKind }) {
  const router = useRouter();
  const query = useSearchParams();
  const title = kind === "lead" ? "Leads" : "Clients";
  const [data, setData] = useState<CRMList | null>(null),
    [error, setError] = useState(""),
    [loading, setLoading] = useState(true);
  const [search, setSearch] = useState(""),
    [stage, setStage] = useState("all"),
    [due, setDue] = useState(false),
    [page, setPage] = useState(1),
    [version, setVersion] = useState(0);
  const [selected, setSelected] = useState(query.get("record") || ""),
    [detail, setDetail] = useState<CRMDetail | null>(null),
    [detailError, setDetailError] = useState("");
  const [create, setCreate] = useState(false),
    [edit, setEdit] = useState(false);
  const [stageBusy, setStageBusy] = useState("");
  const [lostTarget, setLostTarget] = useState<CRMRecord | null>(null),
    [lostReason, setLostReason] = useState(""),
    [lostBusy, setLostBusy] = useState(false),
    [lostError, setLostError] = useState("");
  const detailTrigger = useRef<HTMLElement | null>(null);
  function applyStageUpdate(record: CRMRecord, newStage: string, reason: string) {
    const wasOpen = !["won", "lost"].includes(record.stage);
    const isOpen = !["won", "lost"].includes(newStage);
    setData((current) => {
      if (!current) return current;
      const stillMatchesFilter = stage === "all" || newStage === stage;
      const records = stillMatchesFilter
        ? current.records.map((item) =>
            item.id === record.id
              ? {
                  ...item,
                  stage: newStage,
                  lost_reason: reason,
                  version: item.version + 1,
                  updated_at: new Date().toISOString(),
                }
              : item,
          )
        : current.records.filter((item) => item.id !== record.id);
      const summary = { ...current.summary };
      if (record.stage === "won") summary.won -= 1;
      if (record.stage === "lost") summary.lost -= 1;
      if (newStage === "won") summary.won += 1;
      if (newStage === "lost") summary.lost += 1;
      if (wasOpen !== isOpen) summary.open += isOpen ? 1 : -1;
      return {
        ...current,
        records,
        total: stillMatchesFilter ? current.total : current.total - 1,
        summary,
      };
    });
    setDetail((current) =>
      current && current.record.id === record.id
        ? {
            ...current,
            record: {
              ...current.record,
              stage: newStage,
              lost_reason: reason,
              version: current.record.version + 1,
            },
          }
        : current,
    );
  }
  async function updateStage(
    record: CRMRecord,
    newStage: string,
    reason: string,
    onError: (message: string) => void,
  ) {
    try {
      await crmAPI(`/${record.id}`, {
        kind: record.kind,
        name: record.name,
        company: record.company,
        phone: record.phone,
        email: record.email,
        source: record.source,
        campaign: record.campaign,
        interest: record.interest,
        value_minor: record.value_minor,
        currency: record.currency,
        stage: newStage,
        lost_reason: reason,
        next_follow_up: record.next_follow_up?.slice(0, 10) || "",
        notes: record.notes,
        version: record.version,
      });
      applyStageUpdate(record, newStage, reason);
      return true;
    } catch (error) {
      onError(
        error instanceof Error ? error.message : "Could not update stage",
      );
      return false;
    }
  }
  async function changeStage(record: CRMRecord, newStage: string) {
    if (newStage === record.stage) return;
    if (newStage === "lost") {
      setLostTarget(record);
      setLostReason("");
      setLostError("");
      return;
    }
    setStageBusy(record.id);
    await updateStage(record, newStage, "", setError);
    setStageBusy("");
  }
  async function confirmLost() {
    if (!lostTarget) return;
    if (!lostReason.trim()) {
      setLostError("Add a reason before marking this lead as failed");
      return;
    }
    setLostBusy(true);
    setLostError("");
    const ok = await updateStage(
      lostTarget,
      "lost",
      lostReason.trim(),
      setLostError,
    );
    setLostBusy(false);
    if (ok) {
      setLostTarget(null);
      setLostReason("");
    }
  }
  useEffect(() => {
    setSelected(query.get("record") || "");
  }, [query]);
  useEffect(() => {
    const controller = new AbortController();
    setLoading(true);
    setError("");
    const timer = setTimeout(() => {
      const params = new URLSearchParams({
        kind,
        q: search,
        page: String(page),
        due: String(due),
      });
      if (stage !== "all") params.set("stage", stage);
      crmAPI<CRMList>(`?${params}`, undefined, controller.signal)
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
  }, [kind, search, stage, due, page, version]);
  useEffect(() => {
    if (!selected) {
      setDetail(null);
      return;
    }
    const controller = new AbortController();
    setDetail((current) => (current?.record.id === selected ? current : null));
    setDetailError("");
    crmAPI<CRMDetail>(`/${selected}`, undefined, controller.signal)
      .then(setDetail)
      .catch((error) => {
        if (!controller.signal.aborted) setDetailError(error.message);
      });
    return () => controller.abort();
  }, [selected, version]);
  function open(id: string) {
    detailTrigger.current =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null;
    setSelected(id);
  }
  function close() {
    setSelected("");
    if (query.has("record"))
      router.replace(
        `/dashboard/crm/${kind === "lead" ? "leads" : "clients"}`,
        { scroll: false },
      );
  }
  function saved(id: string) {
    setCreate(false);
    setEdit(false);
    setVersion((value) => value + 1);
    setSelected(id);
  }
  const summary = data?.summary;
  const metrics =
    kind === "lead"
      ? [
          { label: "Open leads", value: summary?.open, icon: Users },
          { label: "Follow-ups due", value: summary?.due, icon: CalendarClock },
          {
            label: "Converted to clients",
            value: summary?.won,
            icon: UserCheck,
          },
          { label: "Failed", value: summary?.lost, icon: XCircle },
        ]
      : [
          { label: "Total clients", value: summary?.total, icon: UserCheck },
          { label: "Follow-ups due", value: summary?.due, icon: CalendarClock },
        ];
  return (
    <SidebarProvider>
      <AppSidebar onError={setError} />
      <div className="min-w-0 flex-1">
        <header className="flex h-16 items-center gap-4 border-b bg-card px-4 sm:px-8">
          <SidebarTrigger />
          <Breadcrumb>
            <BreadcrumbList>
              <BreadcrumbItem>CRM</BreadcrumbItem>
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
                CUSTOMER RELATIONSHIPS
              </p>
              <h1 className="text-3xl font-semibold tracking-tight">{title}</h1>
              <p className="text-sm text-muted-foreground">
                {kind === "lead"
                  ? "From the first WhatsApp enquiry to a signed proposal."
                  : "Your clients, their details, and the conversations that brought them here."}
              </p>
            </div>
            <Button onClick={() => setCreate(true)}>
              <Plus />
              Add {kind}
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
          <div
            className={`grid gap-4 sm:grid-cols-2 ${kind === "lead" ? "xl:grid-cols-4" : ""}`}
          >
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
                <CardTitle>
                  {kind === "lead" ? "Lead pipeline" : "Client directory"}
                </CardTitle>
                <CardDescription>
                  {kind === "lead"
                    ? "New enquiry → Contacted → Call → Proposal → Client. Mark unsuccessful leads as failed."
                    : "Open a client to view contact information and history."}
                </CardDescription>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <div className="relative w-full sm:max-w-xs">
                  <Search className="pointer-events-none absolute left-3 top-2.5 size-4 text-muted-foreground" />
                  <Input
                    className="pl-9"
                    aria-label={`Search ${title.toLowerCase()}`}
                    placeholder="Name, company, phone or campaign…"
                    value={search}
                    onChange={(event) => {
                      setSearch(event.target.value);
                      setPage(1);
                    }}
                  />
                </div>
                {kind === "lead" && (
                  <Select
                    value={stage}
                    onValueChange={(value) => {
                      setStage(value);
                      setPage(1);
                    }}
                  >
                    <SelectTrigger
                      aria-label="Filter by stage"
                      className="w-44"
                    >
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All stages</SelectItem>
                      {stages.map((item) => (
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
                )}
                <Button
                  variant={due ? "secondary" : "outline"}
                  aria-pressed={due}
                  onClick={() => {
                    setDue(!due);
                    setPage(1);
                  }}
                >
                  <CalendarClock />
                  Follow-ups due
                </Button>
                <Button
                  variant="outline"
                  size="icon"
                  aria-label="Refresh CRM"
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
                  aria-label="Loading CRM"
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
                          <TableHead>Contact</TableHead>
                          {kind === "lead" && <TableHead>Stage</TableHead>}
                          <TableHead>Phone / email</TableHead>
                          <TableHead>Source & campaign</TableHead>
                          <TableHead>Interest</TableHead>
                          <TableHead>Value</TableHead>
                          <TableHead className="whitespace-nowrap">
                            Follow-up
                          </TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {data.records.map((record) => (
                          <TableRow key={record.id}>
                            <TableCell>
                              <Button
                                variant="link"
                                className="h-auto justify-start px-0 text-left"
                                onClick={() => open(record.id)}
                              >
                                {record.name}
                                <ArrowUpRight />
                              </Button>
                              {record.company && (
                                <p className="text-xs text-muted-foreground">
                                  {record.company}
                                </p>
                              )}
                            </TableCell>
                            {kind === "lead" && (
                              <TableCell>
                                {record.stage === "won" ? (
                                  <Badge className="whitespace-nowrap">
                                    <span
                                      aria-hidden="true"
                                      className={`mr-1.5 size-2 shrink-0 rounded-full ${stageDot(record.stage)}`}
                                    />
                                    {stageLabel(record.stage)}
                                  </Badge>
                                ) : (
                                  <Select
                                    value={record.stage}
                                    disabled={stageBusy === record.id}
                                    onValueChange={(value) =>
                                      changeStage(record, value)
                                    }
                                  >
                                    <SelectTrigger
                                      aria-label={`Change stage for ${record.name}`}
                                      className="h-8 w-40 text-xs"
                                    >
                                      {stageBusy === record.id ? (
                                        <span className="flex items-center gap-1.5 text-muted-foreground">
                                          <Loader2 className="size-3 animate-spin" />
                                          Saving…
                                        </span>
                                      ) : (
                                        <span className="flex items-center gap-2">
                                          <span
                                            aria-hidden="true"
                                            className={`size-2 shrink-0 rounded-full ${stageDot(record.stage)}`}
                                          />
                                          <SelectValue />
                                        </span>
                                      )}
                                    </SelectTrigger>
                                    <SelectContent>
                                      {stages
                                        .filter((item) => item.value !== "won")
                                        .map((item) => (
                                          <SelectItem
                                            value={item.value}
                                            key={item.value}
                                          >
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
                                )}
                              </TableCell>
                            )}
                            <TableCell>
                              <p className="whitespace-nowrap text-sm">
                                {record.phone || "—"}
                              </p>
                              <p className="text-xs text-muted-foreground">
                                {record.email}
                              </p>
                            </TableCell>
                            <TableCell>
                              <p>{record.source || "—"}</p>
                              <p className="text-xs text-muted-foreground">
                                {record.campaign}
                              </p>
                            </TableCell>
                            <TableCell className="min-w-28">
                              {record.interest || "—"}
                            </TableCell>
                            <TableCell className="whitespace-nowrap">
                              {money(record)}
                            </TableCell>
                            <TableCell className="whitespace-nowrap">
                              {record.next_follow_up &&
                              (record.kind === "client" ||
                                !["won", "lost"].includes(record.stage)) &&
                              record.next_follow_up.slice(0, 10) <=
                                new Date().toISOString().slice(0, 10) ? (
                                <Badge variant="outline">
                                  <CalendarClock className="mr-1 size-3" />
                                  {displayDate(record.next_follow_up)}
                                </Badge>
                              ) : (
                                displayDate(record.next_follow_up)
                              )}
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                    {!data.records.length && (
                      <Empty>
                        <EmptyHeader>
                          <EmptyMedia variant="icon">
                            <Users />
                          </EmptyMedia>
                          <EmptyTitle>
                            {search || stage !== "all" || due
                              ? "No matching records"
                              : `No ${title.toLowerCase()} yet`}
                          </EmptyTitle>
                          <EmptyDescription>
                            {kind === "lead"
                              ? "Add an enquiry from WhatsApp or another channel to start tracking the conversation."
                              : "Convert a successful lead or add an existing client."}
                          </EmptyDescription>
                        </EmptyHeader>
                        <EmptyContent>
                          {!search && stage === "all" && !due && (
                            <Button onClick={() => setCreate(true)}>
                              <Plus />
                              Add {kind}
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
      <Sheet
        open={Boolean(selected)}
        onOpenChange={(value) => {
          if (!value) close();
        }}
      >
        <SheetContent
          className="w-full overflow-y-auto sm:max-w-2xl"
          onCloseAutoFocus={(event) => {
            event.preventDefault();
            detailTrigger.current?.focus();
          }}
        >
          <SheetHeader className="mb-6">
            <SheetTitle>{detail?.record.name || "Contact details"}</SheetTitle>
            <SheetDescription>
              {detail?.record.company ||
                "Contact details, follow-ups and activity history"}
            </SheetDescription>
          </SheetHeader>
          {detailError ? (
            <Alert variant="destructive">
              <AlertDescription>
                {detailError}
                <Button
                  variant="outline"
                  size="sm"
                  className="ml-3"
                  onClick={() => setVersion((value) => value + 1)}
                >
                  Reload
                </Button>
              </AlertDescription>
            </Alert>
          ) : detail ? (
            <RecordDetail
              key={detail.record.id}
              detail={detail}
              onEdit={() => setEdit(true)}
              onChanged={() => setVersion((value) => value + 1)}
              onConverted={(id) => {
                router.push(`/dashboard/crm/clients?record=${id}`);
              }}
            />
          ) : (
            <Skeleton className="h-72 w-full" />
          )}
        </SheetContent>
      </Sheet>
      <Dialog
        open={create || edit}
        onOpenChange={(value) => {
          if (!value) {
            setCreate(false);
            setEdit(false);
          }
        }}
      >
        <DialogContent className="max-h-[90svh] max-w-[calc(100%_-_2rem)] overflow-y-auto sm:max-w-2xl">
          <DialogHeader>
            <DialogTitle>
              {edit ? "Edit" : "Add"} {edit ? detail?.record.kind : kind}
            </DialogTitle>
            <DialogDescription>
              Contact details, opportunity and next steps.
            </DialogDescription>
          </DialogHeader>
          {(create || (edit && detail)) && (
            <RecordForm
              key={edit ? `edit-${detail?.record.id}` : `new-${kind}`}
              kind={edit && detail ? detail.record.kind : kind}
              record={edit ? detail?.record : undefined}
              onSaved={saved}
              onCancel={() => {
                setCreate(false);
                setEdit(false);
              }}
            />
          )}
        </DialogContent>
      </Dialog>
      <Dialog
        open={Boolean(lostTarget)}
        onOpenChange={(value) => {
          if (!value && !lostBusy) setLostTarget(null);
        }}
      >
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Mark {lostTarget?.name} as failed?</DialogTitle>
            <DialogDescription>
              Add a reason so the pipeline history stays useful. You can
              reopen this lead later by changing its stage again.
            </DialogDescription>
          </DialogHeader>
          {lostError && (
            <Alert variant="destructive">
              <AlertDescription>{lostError}</AlertDescription>
            </Alert>
          )}
          <div className="space-y-2">
            <Label htmlFor="lost-reason">Why did this lead fail?</Label>
            <Textarea
              id="lost-reason"
              maxLength={1000}
              disabled={lostBusy}
              value={lostReason}
              onChange={(event) => setLostReason(event.target.value)}
              placeholder="Budget, timing, no response…"
            />
          </div>
          <DialogFooter>
            <Button
              variant="outline"
              disabled={lostBusy}
              onClick={() => setLostTarget(null)}
            >
              Cancel
            </Button>
            <Button disabled={lostBusy} onClick={confirmLost}>
              {lostBusy && <Loader2 className="animate-spin" />}
              Mark as failed
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </SidebarProvider>
  );
}
