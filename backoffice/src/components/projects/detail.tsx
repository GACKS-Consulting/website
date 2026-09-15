"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  AlertTriangle,
  ArrowLeft,
  Briefcase,
  CalendarClock,
  Columns3,
  FolderKanban,
  GripVertical,
  List,
  ListChecks,
  Loader2,
  Plus,
  SquarePen,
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
import { displayDate } from "@/lib/crm";
import {
  isOverdue,
  recordHref,
  taskAPI,
  taskInput,
  taskStatuses,
  type Assignee,
  type Task,
  type TaskStatus,
} from "@/lib/tasks";
import {
  getProject,
  isProjectOverdue,
  projectStatusDot,
  projectStatusLabel,
  type ProjectDetail,
} from "@/lib/projects";
import { ProjectDialog } from "./project-dialog";
import { TaskEditor } from "@/components/tasks/task-editor";

export function ProjectDetailPage({ id }: { id: string }) {
  const [data, setData] = useState<ProjectDetail | null>(null);
  const [users, setUsers] = useState<Assignee[]>([]);
  const [error, setError] = useState("");
  const [editingProject, setEditingProject] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | null>(null);
  const [creatingTask, setCreatingTask] = useState(false);
  const [view, setView] = useState("list");
  const [dragging, setDragging] = useState("");
  const [saving, setSaving] = useState("");
  const [notice, setNotice] = useState("");
  // Guards against a second drop landing while the first is still in flight.
  const mutation = useRef(false);

  useEffect(() => {
    try {
      if (localStorage.getItem("gacks_project_view") === "kanban") setView("kanban");
    } catch {}
  }, []);

  const load = useCallback(
    (signal?: AbortSignal) =>
      getProject(id, signal)
        .then(setData)
        .catch((err) => {
          if (!signal?.aborted) setError(err.message);
        }),
    [id],
  );
  useEffect(() => {
    const controller = new AbortController();
    load(controller.signal);
    return () => controller.abort();
  }, [load]);
  useEffect(() => {
    const controller = new AbortController();
    taskAPI<{ users: Assignee[] }>("task-assignees", undefined, controller.signal)
      .then((result) => setUsers(result.users))
      .catch(() => {});
    return () => controller.abort();
  }, []);

  async function move(task: Task, next: TaskStatus) {
    if (task.status === next || mutation.current) return;
    mutation.current = true;
    setSaving(task.id);
    setError("");
    try {
      await taskAPI(`tasks/${task.id}`, { ...taskInput(task), status: next });
      setNotice(
        `“${task.title}” moved to ${taskStatuses.find((s) => s.value === next)?.label}.`,
      );
      await load();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not move the task.");
    } finally {
      mutation.current = false;
      setSaving("");
      setDragging("");
    }
  }
  function statusControl(task: Task) {
    return (
      <Select
        value={task.status}
        disabled={!!saving}
        onValueChange={(next) => void move(task, next as TaskStatus)}
      >
        <SelectTrigger
          aria-label={`Status for ${task.title}`}
          className="h-8 min-w-32 text-xs"
        >
          {saving === task.id ? (
            <Loader2 className="size-3 animate-spin" />
          ) : (
            <SelectValue />
          )}
        </SelectTrigger>
        <SelectContent>
          {taskStatuses.map((item) => (
            <SelectItem key={item.value} value={item.value}>
              <span className="flex items-center gap-2">
                <span
                  aria-hidden="true"
                  className={`size-2 shrink-0 rounded-full ${item.color}`}
                />
                {item.label}
              </span>
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    );
  }

  const project = data?.project;
  const tasks = data?.tasks || [];
  const late = project ? isProjectOverdue(project) : false;

  return (
    <SidebarProvider>
      <AppSidebar onError={setError} />
      <SidebarInset className="min-w-0">
        <header className="flex h-16 items-center gap-3 border-b bg-card px-4 sm:px-8">
          <SidebarTrigger />
          <Link href="/dashboard/projects" className="text-muted-foreground hover:text-foreground">
            Projects
          </Link>
          <span className="text-muted-foreground">/</span>
          <span className="truncate">{project?.name || "Project"}</span>
        </header>
        <main className="mx-auto w-full max-w-[1400px] space-y-6 p-4 sm:p-8">
          <Button asChild variant="ghost" size="sm">
            <Link href="/dashboard/projects">
              <ArrowLeft />
              Back to projects
            </Link>
          </Button>

          {error && (
            <Alert variant="destructive">
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          )}
          {notice && (
            <Alert role="status">
              <AlertDescription>{notice}</AlertDescription>
            </Alert>
          )}

          {!project ? (
            !error && <Skeleton className="h-96 w-full" />
          ) : (
            <>
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div className="space-y-2">
                  <p className="text-[10px] font-semibold tracking-[0.2em] text-primary">
                    {project.project_no}
                  </p>
                  <h1 className="text-3xl font-semibold tracking-tight">
                    {project.name}
                  </h1>
                  <div className="flex flex-wrap items-center gap-2">
                    <Badge variant="secondary">
                      <span
                        aria-hidden="true"
                        className={`mr-1.5 size-2 shrink-0 rounded-full ${projectStatusDot(project.status)}`}
                      />
                      {projectStatusLabel(project.status)}
                    </Badge>
                    {project.record_id ? (
                      <Link href={recordHref(project.record_kind || "client", project.record_id)}>
                        <Badge variant="outline" className="hover:bg-muted">
                          <Briefcase className="mr-1 size-3" />
                          {project.record_name}
                        </Badge>
                      </Link>
                    ) : (
                      <Badge variant="outline">
                        <FolderKanban className="mr-1 size-3" />
                        Internal
                      </Badge>
                    )}
                    {late && (
                      <Badge variant="destructive">
                        <AlertTriangle className="mr-1 size-3" />
                        Overdue
                      </Badge>
                    )}
                  </div>
                </div>
                <Button variant="outline" onClick={() => setEditingProject(true)}>
                  <SquarePen />
                  Edit project
                </Button>
              </div>

              <Card>
                <CardContent className="pt-6">
                  <div className="flex flex-wrap items-end justify-between gap-3">
                    <div>
                      <p className="text-4xl font-semibold tabular-nums">
                        {project.percent_done}%
                      </p>
                      <p className="text-sm text-muted-foreground">
                        {project.done_count} of {project.task_count} tasks done
                      </p>
                    </div>
                    <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm">
                      <Meta label="Start" value={displayDate(project.start_date)} />
                      <Meta label="Due" value={displayDate(project.due_date)} />
                      <Meta
                        label="Overdue tasks"
                        value={String(project.overdue_count)}
                        alert={project.overdue_count > 0}
                      />
                    </div>
                  </div>
                  <Progress
                    value={project.percent_done}
                    className={`mt-4 ${late ? "[&>div]:bg-destructive" : ""}`}
                  />
                  {project.task_count === 0 && (
                    <p className="mt-3 text-sm text-muted-foreground">
                      Progress is measured from tasks. Add the first one to start
                      tracking.
                    </p>
                  )}
                </CardContent>
              </Card>

              {project.description && (
                <Card>
                  <CardHeader>
                    <CardTitle className="text-base">Scope</CardTitle>
                  </CardHeader>
                  <CardContent className="whitespace-pre-wrap break-words text-sm">
                    {project.description}
                  </CardContent>
                </Card>
              )}

              <Card>
                <CardHeader className="flex-row items-start justify-between space-y-0">
                  <div className="space-y-1.5">
                    <CardTitle>Tasks</CardTitle>
                    <CardDescription>
                      Every task here counts towards the project&apos;s progress.
                    </CardDescription>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <div className="flex gap-1" aria-label="Task view">
                      {[
                        { value: "list", label: "List", Icon: List },
                        { value: "kanban", label: "Kanban", Icon: Columns3 },
                      ].map(({ value, label, Icon }) => (
                        <Button
                          key={value}
                          size="sm"
                          variant={view === value ? "secondary" : "outline"}
                          aria-pressed={view === value}
                          onClick={() => {
                            setView(value);
                            try {
                              localStorage.setItem("gacks_project_view", value);
                            } catch {}
                          }}
                        >
                          <Icon />
                          {label}
                        </Button>
                      ))}
                    </div>
                    <Button variant="outline" size="sm" asChild>
                      <Link href="/dashboard/tasks">
                        <ListChecks />
                        All tasks
                      </Link>
                    </Button>
                    <Button size="sm" onClick={() => setCreatingTask(true)}>
                      <Plus />
                      Add task
                    </Button>
                  </div>
                </CardHeader>
                <CardContent>
                  {!tasks.length ? (
                    <p className="py-10 text-center text-sm text-muted-foreground">
                      No tasks in this project yet.
                    </p>
                  ) : view === "list" ? (
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>Task</TableHead>
                          <TableHead>Status</TableHead>
                          <TableHead>Priority</TableHead>
                          <TableHead>Due</TableHead>
                          <TableHead>Assigned</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {tasks.map((task) => (
                          <TableRow key={task.id}>
                            <TableCell
                              className={
                                task.status === "done"
                                  ? "text-muted-foreground line-through"
                                  : ""
                              }
                            >
                              <button
                                type="button"
                                className="text-left hover:underline"
                                onClick={() => setEditingTask(task)}
                              >
                                {task.title}
                              </button>
                            </TableCell>
                            <TableCell>{statusControl(task)}</TableCell>
                            <TableCell className="capitalize">{task.priority}</TableCell>
                            <TableCell className="whitespace-nowrap">
                              {isOverdue(task) ? (
                                <Badge variant="destructive">
                                  <CalendarClock className="mr-1 size-3" />
                                  {displayDate(task.due_date)}
                                </Badge>
                              ) : (
                                displayDate(task.due_date)
                              )}
                            </TableCell>
                            <TableCell className="text-muted-foreground">
                              {task.assignees.map((a) => a.name).join(", ") || "—"}
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  ) : (
                    <>
                      <p className="mb-4 text-xs text-muted-foreground">
                        Drag cards between columns, or use each card&apos;s status menu.
                        Progress updates as you go.
                      </p>
                      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
                        {taskStatuses.map((column) => {
                          const cards = tasks.filter((t) => t.status === column.value);
                          return (
                            <section
                              key={column.value}
                              aria-label={`${column.label} tasks`}
                              className={`min-h-64 rounded-xl border bg-muted/30 p-3 ${dragging ? "border-dashed" : ""}`}
                              onDragOver={(event) => {
                                if (dragging) event.preventDefault();
                              }}
                              onDrop={(event) => {
                                event.preventDefault();
                                const task = tasks.find((t) => t.id === dragging);
                                if (task) void move(task, column.value);
                                setDragging("");
                              }}
                            >
                              <h3 className="mb-4 flex items-center gap-2 text-sm font-semibold">
                                <span className={`size-2 rounded-full ${column.color}`} />
                                {column.label}
                                <Badge variant="secondary" className="ml-auto">
                                  {cards.length}
                                </Badge>
                              </h3>
                              <div className="space-y-3">
                                {cards.map((task) => (
                                  <Card
                                    key={task.id}
                                    draggable={!saving}
                                    onDragStart={(event) => {
                                      event.dataTransfer.setData("text/plain", task.id);
                                      event.dataTransfer.effectAllowed = "move";
                                      setDragging(task.id);
                                    }}
                                    onDragEnd={() => setDragging("")}
                                    className={dragging === task.id ? "opacity-50" : ""}
                                  >
                                    <CardHeader className="p-4 pb-2">
                                      <div className="flex items-start gap-2">
                                        <GripVertical
                                          aria-hidden="true"
                                          className="mt-0.5 size-4 shrink-0 text-muted-foreground"
                                        />
                                        <button
                                          type="button"
                                          className={`text-left text-sm hover:underline ${task.status === "done" ? "line-through" : ""}`}
                                          onClick={() => setEditingTask(task)}
                                        >
                                          {task.title}
                                        </button>
                                      </div>
                                    </CardHeader>
                                    <CardContent className="space-y-3 p-4 pt-1">
                                      <div className="flex flex-wrap items-center gap-2">
                                        <Badge
                                          variant={
                                            task.priority === "urgent"
                                              ? "destructive"
                                              : "outline"
                                          }
                                          className="capitalize"
                                        >
                                          {task.priority}
                                        </Badge>
                                        <span
                                          className={`text-xs ${isOverdue(task) ? "text-destructive" : "text-muted-foreground"}`}
                                        >
                                          {task.due_date
                                            ? displayDate(task.due_date)
                                            : "No due date"}
                                        </span>
                                      </div>
                                      <p className="text-xs text-muted-foreground">
                                        {task.assignees.map((a) => a.name).join(", ") ||
                                          "Unassigned"}
                                      </p>
                                      {statusControl(task)}
                                    </CardContent>
                                  </Card>
                                ))}
                                {!cards.length && (
                                  <p className="py-8 text-center text-xs text-muted-foreground">
                                    No tasks in this column
                                  </p>
                                )}
                              </div>
                            </section>
                          );
                        })}
                      </div>
                    </>
                  )}
                </CardContent>
              </Card>

              <ProjectDialog
                project={project}
                open={editingProject}
                onOpenChange={setEditingProject}
                onSaved={() => {
                  setEditingProject(false);
                  load();
                }}
              />
              {(creatingTask || editingTask) && (
                <TaskEditor
                  task={editingTask || undefined}
                  users={users}
                  project={{ id: project.id, name: project.name }}
                  onClose={() => {
                    setCreatingTask(false);
                    setEditingTask(null);
                  }}
                  onSaved={() => {
                    setCreatingTask(false);
                    setEditingTask(null);
                    load();
                  }}
                />
              )}
            </>
          )}
        </main>
      </SidebarInset>
    </SidebarProvider>
  );
}

function Meta({
  label,
  value,
  alert,
}: {
  label: string;
  value: string;
  alert?: boolean;
}) {
  return (
    <div>
      <p className="text-xs text-muted-foreground">{label}</p>
      <p className={`mt-0.5 font-medium ${alert ? "text-destructive" : ""}`}>
        {value}
      </p>
    </div>
  );
}
