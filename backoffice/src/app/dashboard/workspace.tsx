"use client";
import { useEffect, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import { AlertCircle, Globe2, RefreshCw } from "lucide-react";
import { AppSidebar } from "@/components/app-sidebar";
import {
  AnalyticsReport,
  ReportSkeleton,
} from "@/components/analytics/report-panels";
import { VisitorDialog } from "@/components/analytics/visitor-dialog";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import {
  Breadcrumb,
  BreadcrumbList,
  BreadcrumbItem,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Alert, AlertTitle, AlertDescription } from "@/components/ui/alert";
import { Separator } from "@/components/ui/separator";
import { type Report, type Row } from "@/lib/analytics";
export default function Dashboard() {
  const requestedView = useSearchParams().get("view") || "Overview";
  const visitorTrigger = useRef<HTMLElement | null>(null);
  const [tab, setTab] = useState(
      ["Overview", "Visitors", "Pages & sections", "Interactions"].includes(
        requestedView,
      )
        ? requestedView
        : "Overview",
    ),
    [days, setDays] = useState("30"),
    [data, setData] = useState<Report | null>(null),
    [error, setError] = useState(""),
    [loading, setLoading] = useState(true),
    [version, setVersion] = useState(0),
    [search, setSearch] = useState(""),
    [selected, setSelected] = useState(""),
    [journey, setJourney] = useState<Row[] | null>(null),
    [journeyError, setJourneyError] = useState("");
  useEffect(() => {
    const controller = new AbortController();
    setLoading(true);
    setError("");
    fetch(`/api/analytics?days=${days}`, { signal: controller.signal })
      .then(async (r) => {
        if (r.status === 401) {
          window.location.assign("/login");
          throw Error("Please sign in");
        }
        if (!r.ok) throw Error((await r.json()).error);
        return r.json();
      })
      .then(setData)
      .catch((e) => {
        if (!controller.signal.aborted) setError(e.message);
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false);
      });
    return () => controller.abort();
  }, [days, version]);
  useEffect(() => {
    if (!selected) return;
    const c = new AbortController();
    setJourney(null);
    setJourneyError("");
    fetch(`/api/visitors/${selected}`, { signal: c.signal })
      .then(async (r) => {
        if (!r.ok) throw Error("Could not load visitor journey");
        return r.json();
      })
      .then(setJourney)
      .catch((e) => {
        if (!c.signal.aborted) setJourneyError(e.message);
      });
    return () => c.abort();
  }, [selected]);
  return (
    <SidebarProvider>
      <AppSidebar tab={tab} onSelect={setTab} onError={setError} />
      <div className="min-w-0 flex-1">
        <header className="flex h-16 items-center justify-between gap-4 border-b bg-card px-4 sm:px-8">
          <div className="flex min-w-0 items-center gap-3">
            <SidebarTrigger />
            <Separator orientation="vertical" className="h-4" />
            <Breadcrumb>
              <BreadcrumbList>
                <BreadcrumbItem>Analytics</BreadcrumbItem>
                <BreadcrumbSeparator />
                <BreadcrumbItem>
                  <BreadcrumbPage>{tab}</BreadcrumbPage>
                </BreadcrumbItem>
              </BreadcrumbList>
            </Breadcrumb>
          </div>
          <Avatar className="size-8 shrink-0">
            <AvatarFallback className="bg-secondary text-xs text-secondary-foreground">
              GC
            </AvatarFallback>
          </Avatar>
        </header>
        <main className="mx-auto max-w-[1600px] space-y-6 p-4 sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="space-y-2">
              <p className="text-[10px] font-semibold tracking-[0.2em] text-primary">
                WEBSITE INTELLIGENCE
              </p>
              <h1 className="text-3xl font-semibold tracking-tight">{tab}</h1>
              <p className="text-sm text-muted-foreground">
                Understand the people behind your page views.
              </p>
            </div>
            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                size="icon"
                aria-label="Refresh analytics"
                disabled={loading}
                onClick={() => setVersion((value) => value + 1)}
              >
                <RefreshCw className={loading ? "animate-spin" : ""} />
              </Button>
              <Select value={days} onValueChange={setDays}>
                <SelectTrigger className="w-40" aria-label="Reporting period">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="7">Last 7 days</SelectItem>
                  <SelectItem value="30">Last 30 days</SelectItem>
                  <SelectItem value="90">Last 90 days</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          {error && (
            <Alert variant="destructive">
              <AlertCircle className="size-4" />
              <AlertTitle>Could not load analytics</AlertTitle>
              <AlertDescription className="flex flex-wrap items-center justify-between gap-3">
                <span>{error}</span>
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
          {loading ? (
            <ReportSkeleton />
          ) : (
            !error &&
            data && (
              <>
                <AnalyticsReport
                  data={data}
                  tab={tab}
                  search={search}
                  onSearch={setSearch}
                  onVisitor={(id) => {
                    visitorTrigger.current =
                      document.activeElement instanceof HTMLElement
                        ? document.activeElement
                        : null;
                    setJourney(null);
                    setJourneyError("");
                    setSelected(id);
                  }}
                />
                <Separator />
                <footer className="flex flex-wrap justify-between gap-3 text-xs text-muted-foreground">
                  <span className="inline-flex items-center gap-2">
                    <Globe2 className="size-3.5" />
                    GACKS Consulting · First-party analytics
                  </span>
                  <span>
                    Updated {new Date(data.generated_at).toLocaleTimeString()} ·
                    Daily reports use UTC
                  </span>
                </footer>
              </>
            )
          )}
        </main>
      </div>
      <VisitorDialog
        onReturnFocus={() => visitorTrigger.current?.focus()}
        selected={selected}
        onClose={() => setSelected("")}
        journey={journey}
        error={journeyError}
      />
    </SidebarProvider>
  );
}
