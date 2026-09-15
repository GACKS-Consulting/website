"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import {
  AlertTriangle,
  Briefcase,
  CalendarClock,
  CheckCircle2,
  FolderKanban,
  Plus,
  RefreshCw,
  Search,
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
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { displayDate } from "@/lib/crm";
import {
  isProjectOverdue,
  listProjects,
  projectStatusDot,
  projectStatuses,
  projectStatusLabel,
  type Project,
  type ProjectSummary,
} from "@/lib/projects";
import { ProjectDialog } from "./project-dialog";

export function ProjectsWorkspace() {
  const [projects, setProjects] = useState<Project[] | null>(null);
  const [summary, setSummary] = useState<ProjectSummary | null>(null);
  const [total, setTotal] = useState(0);
  const [error, setError] = useState("");
  const [scope, setScope] = useState("all");
  const [status, setStatus] = useState("all");
  const [search, setSearch] = useState("");
  const [overdue, setOverdue] = useState(false);
  const [page, setPage] = useState(1);
  const [version, setVersion] = useState(0);
  const [creating, setCreating] = useState(false);

  useEffect(() => {
    const controller = new AbortController();
    setError("");
    const timer = setTimeout(() => {
      listProjects(
        {
          scope: scope === "all" ? "" : scope,
          status: status === "all" ? "" : status,
          q: search,
          overdue,
          page,
        },
        controller.signal,
      )
        .then((result) => {
          setProjects(result.projects);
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
  }, [scope, status, search, overdue, page, version]);

  const metrics = [
    { label: "Active", value: summary?.active, icon: FolderKanban },
    { label: "Planned", value: summary?.planned, icon: CalendarClock },
    { label: "Delivered", value: summary?.done, icon: CheckCircle2 },
    {
      label: "Overdue",
      value: summary?.overdue,
      icon: AlertTriangle,
      alert: !!summary?.overdue,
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
                <BreadcrumbPage>Projects</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>
        </header>
        <main className="mx-auto w-full max-w-[1600px] space-y-6 p-4 sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="space-y-2">
              <p className="text-[10px] font-semibold tracking-[0.2em] text-primary">
                WORK
              </p>
              <h1 className="text-3xl font-semibold tracking-tight">Projects</h1>
              <p className="text-sm text-muted-foreground">
                Internal work and client delivery. Progress comes from the tasks
                inside each project.
              </p>
            </div>
            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                size="icon"
                aria-label="Refresh projects"
                onClick={() => setVersion((value) => value + 1)}
              >
                <RefreshCw className={projects ? "" : "animate-spin"} />
              </Button>
              <Button onClick={() => setCreating(true)}>
                <Plus />
                New project
              </Button>
            </div>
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
            {metrics.map(({ label, value, icon: Icon, alert }) => (
              <Card key={label}>
                <CardHeader className="flex-row items-center justify-between space-y-0 pb-3">
                  <CardDescription>{label}</CardDescription>
                  <Icon
                    className={`size-4 ${alert ? "text-destructive" : "text-primary"}`}
                  />
                </CardHeader>
                <CardContent>
                  {value === undefined ? (
                    <Skeleton className="h-8 w-14" />
                  ) : (
                    <p className="text-3xl font-semibold tabular-nums">{value}</p>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>

          <Card className="min-w-0">
            <CardHeader className="gap-4">
              <Tabs
                value={scope}
                onValueChange={(value) => {
                  setScope(value);
                  setPage(1);
                }}
              >
                <TabsList>
                  <TabsTrigger value="all">All</TabsTrigger>
                  <TabsTrigger value="client">Client work</TabsTrigger>
                  <TabsTrigger value="internal">Internal</TabsTrigger>
                </TabsList>
              </Tabs>
              <div className="flex flex-wrap items-center gap-2">
                <div className="relative w-full sm:max-w-xs">
                  <Search className="pointer-events-none absolute left-3 top-2.5 size-4 text-muted-foreground" />
                  <Input
                    className="pl-9"
                    aria-label="Search projects"
                    placeholder="Project name, number or client…"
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
                  <SelectTrigger aria-label="Filter by status" className="w-40">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All statuses</SelectItem>
                    {projectStatuses.map((item) => (
                      <SelectItem key={item.value} value={item.value}>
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
                <Button
                  variant={overdue ? "secondary" : "outline"}
                  aria-pressed={overdue}
                  onClick={() => {
                    setOverdue(!overdue);
                    setPage(1);
                  }}
                >
                  <CalendarClock />
                  Overdue
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              {!projects ? (
                <div className="space-y-3" role="status" aria-label="Loading projects">
                  {[1, 2, 3].map((i) => (
                    <Skeleton key={i} className="h-24 w-full" />
                  ))}
                </div>
              ) : !projects.length ? (
                <p className="py-10 text-center text-sm text-muted-foreground">
                  {search || status !== "all" || scope !== "all" || overdue
                    ? "No matching projects."
                    : "No projects yet. Create one to group the work."}
                </p>
              ) : (
                <div className="space-y-3">
                  {projects.map((project) => (
                    <ProjectRow key={project.id} project={project} />
                  ))}
                </div>
              )}
              <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                <p className="text-xs text-muted-foreground">
                  {total} projects · Page {page} of {Math.max(1, Math.ceil(total / 25))}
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
        </main>

        <ProjectDialog
          open={creating}
          onOpenChange={setCreating}
          onSaved={() => {
            setCreating(false);
            setVersion((value) => value + 1);
          }}
        />
      </SidebarInset>
    </SidebarProvider>
  );
}

function ProjectRow({ project }: { project: Project }) {
  const late = isProjectOverdue(project);
  return (
    <Link
      href={`/dashboard/projects/${project.id}`}
      className="block rounded-xl border p-4 transition-colors hover:border-primary/40"
    >
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-medium">{project.name}</span>
            <Badge variant="outline">{project.project_no}</Badge>
            <Badge variant={project.status === "cancelled" ? "outline" : "secondary"}>
              <span
                aria-hidden="true"
                className={`mr-1.5 size-2 shrink-0 rounded-full ${projectStatusDot(project.status)}`}
              />
              {projectStatusLabel(project.status)}
            </Badge>
            {late && (
              <Badge variant="destructive">
                <AlertTriangle className="mr-1 size-3" />
                Overdue
              </Badge>
            )}
          </div>
          <p className="mt-1 flex flex-wrap items-center gap-x-2 text-sm text-muted-foreground">
            {project.record_id ? (
              <span className="inline-flex items-center gap-1.5">
                <Briefcase className="size-3.5" />
                {project.record_name}
              </span>
            ) : (
              <span className="inline-flex items-center gap-1.5">
                <FolderKanban className="size-3.5" />
                Internal
              </span>
            )}
            {project.due_date && <span>· Due {displayDate(project.due_date)}</span>}
            {!!project.overdue_count && (
              <span className="text-destructive">
                · {project.overdue_count} overdue{" "}
                {project.overdue_count === 1 ? "task" : "tasks"}
              </span>
            )}
          </p>
        </div>
        <div className="text-right">
          <p className="text-lg font-semibold tabular-nums">{project.percent_done}%</p>
          <p className="text-xs text-muted-foreground">
            {project.done_count}/{project.task_count} tasks
          </p>
        </div>
      </div>
      <Progress
        value={project.percent_done}
        className={`mt-3 ${late ? "[&>div]:bg-destructive" : ""}`}
      />
    </Link>
  );
}

/** Shared by the CRM record page to show a contact's projects inline. */
export function ProjectMiniList({ recordID }: { recordID: string }) {
  const [projects, setProjects] = useState<Project[] | null>(null);
  useEffect(() => {
    const controller = new AbortController();
    listProjects({ record_id: recordID, page: 1 }, controller.signal)
      .then((result) => setProjects(result.projects))
      .catch(() => setProjects([]));
    return () => controller.abort();
  }, [recordID]);
  if (!projects) return <Skeleton className="h-20 w-full" />;
  if (!projects.length)
    return (
      <p className="text-sm text-muted-foreground">
        No projects yet for this contact.
      </p>
    );
  return (
    <div className="space-y-3">
      {projects.map((project) => (
        <ProjectRow key={project.id} project={project} />
      ))}
    </div>
  );
}
