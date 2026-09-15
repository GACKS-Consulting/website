"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Briefcase, Columns3, FolderKanban, List, Plus, Search, Loader2, GripVertical } from "lucide-react";
import { AppSidebar } from "@/components/app-sidebar";
import { SidebarProvider, SidebarInset, SidebarTrigger } from "@/components/ui/sidebar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Select, SelectTrigger, SelectContent, SelectItem, SelectValue } from "@/components/ui/select";
import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell } from "@/components/ui/table";
import { Skeleton } from "@/components/ui/skeleton";
import { Empty, EmptyHeader, EmptyTitle, EmptyDescription } from "@/components/ui/empty";
import { TaskEditor } from "./task-editor";
import { taskAPI, taskInput, taskStatuses, taskPriorities, isOverdue, recordHref, type Task, type TaskStatus, type Assignee } from "@/lib/tasks";
import { displayDate } from "@/lib/crm";

type Result = { tasks: Task[]; total: number; page: number; page_size: number };
export function TasksWorkspace({ record, initialTaskId = "" }: { record?: {id: string; name: string}; initialTaskId?: string }) {
  const [tasks, setTasks] = useState<Task[]>([]), [total,setTotal] = useState(0);
  const [users,setUsers] = useState<Assignee[]>([]), [currentUser,setCurrentUser] = useState("");
  const [peopleError,setPeopleError] = useState("");
  const [query,setQuery] = useState(""), [status,setStatus] = useState("all"), [priority,setPriority] = useState("all"), [assignee,setAssignee] = useState("all"), [overdue,setOverdue] = useState(false);
  const [view,setView] = useState("list"), [page,setPage] = useState(1), [revision,setRevision] = useState(0);
  const [loading,setLoading] = useState(true), [error,setError] = useState(""), [notice,setNotice] = useState("");
  const [editing,setEditing] = useState<Task | null>(null), [creating,setCreating] = useState(false), [saving,setSaving] = useState("");
  const [dragging,setDragging] = useState("");
  const mutation = useRef(false);
  useEffect(()=>{try{const saved=localStorage.getItem("gacks_tasks_view");if(saved==="kanban")setView(saved);}catch{}},[]);
  useEffect(()=>{
    const controller=new AbortController();
    taskAPI<{users:Assignee[];current_user_id:string}>("task-assignees",undefined,controller.signal)
      .then(data=>{setUsers(data.users);setCurrentUser(data.current_user_id);setPeopleError("");})
      .catch(e=>{if(!controller.signal.aborted)setPeopleError(e.message);});
    return ()=>controller.abort();
  },[revision]);
  useEffect(()=>{
    if(!initialTaskId)return;const controller=new AbortController();
    taskAPI<Task>(`tasks/${initialTaskId}`,undefined,controller.signal).then(setEditing).catch(e=>{if(!controller.signal.aborted)setError(e.message);});
    return ()=>controller.abort();
  },[initialTaskId]);
  useEffect(()=>{
    const controller=new AbortController();setLoading(true);setError("");
    const timer=setTimeout(()=>{
      const params=new URLSearchParams({q:query,page:String(page),overdue:String(overdue)});
      if(record)params.set("record_id",record.id);
      if(status!=="all")params.set("status",status);
      if(priority!=="all")params.set("priority",priority);
      if(assignee!=="all")params.set("assignee",assignee);
      taskAPI<Result>(`tasks?${params}`,undefined,controller.signal).then(data=>{
        setTasks(previous=>page===1?data.tasks:[...previous,...data.tasks.filter(t=>!previous.some(p=>p.id===t.id))]);setTotal(data.total);
      }).catch(e=>{if(!controller.signal.aborted)setError(e.message);}).finally(()=>{if(!controller.signal.aborted)setLoading(false);});
    },180);
    return ()=>{clearTimeout(timer);controller.abort();};
  },[record?.id,query,status,priority,assignee,overdue,page,revision]);
  function filter(change:()=>void){change();setPage(1);setTasks([]);}
  function refresh(){setPage(1);setRevision(v=>v+1);}
  async function move(task:Task,next:TaskStatus){
    if(task.status===next||mutation.current)return;mutation.current=true;setSaving(task.id);setError("");
    try{await taskAPI(`tasks/${task.id}`,{...taskInput(task),status:next});setNotice(`“${task.title}” moved to ${taskStatuses.find(s=>s.value===next)?.label}.`);refresh();}
    catch(e){setError(e instanceof Error?e.message:"Could not move task.");}
    finally{mutation.current=false;setSaving("");setDragging("");}
  }
  // Says at a glance whether a task belongs to a project, a contact, both or neither.
  function originBadges(task:Task,stacked=false){
    if(!task.project_id&&!task.record_id)return <span className="text-xs text-muted-foreground">General task</span>;
    return <div className={stacked?"flex flex-col items-start gap-1":"flex flex-wrap items-center gap-1"}>
      {task.project_id&&<Link href={`/dashboard/projects/${task.project_id}`} onClick={e=>e.stopPropagation()}>
        <Badge variant="secondary" className="max-w-56 hover:bg-secondary/70"><FolderKanban className="mr-1 size-3 shrink-0" /><span className="truncate">{task.project_name||"Project"}</span></Badge>
      </Link>}
      {task.record_id&&<Link href={recordHref(task.record_kind,task.record_id)} onClick={e=>e.stopPropagation()}>
        <Badge variant="outline" className="max-w-56 hover:bg-muted"><Briefcase className="mr-1 size-3 shrink-0" /><span className="truncate">{task.record_name}</span></Badge>
      </Link>}
    </div>;
  }
  function statusControl(task:Task){return <Select value={task.status} disabled={!!saving} onValueChange={s=>void move(task,s as TaskStatus)}><SelectTrigger aria-label={`Status for ${task.title}`} className="h-8 min-w-32 text-xs">{saving===task.id?<Loader2 className="size-3 animate-spin" />:<SelectValue />}</SelectTrigger><SelectContent>{taskStatuses.map(s=><SelectItem key={s.value} value={s.value}><span className="flex items-center gap-2"><span aria-hidden="true" className={`size-2 shrink-0 rounded-full ${s.color}`} />{s.label}</span></SelectItem>)}</SelectContent></Select>;}
  const content=<div className="space-y-5">
    <div className="flex flex-wrap items-center justify-between gap-3"><div><h1 className={record?"text-xl font-semibold":"text-3xl font-semibold tracking-tight"}>Tasks</h1><p className="mt-1 text-sm text-muted-foreground">{record?`Work linked to ${record.name} and its original lead or client.`:"Plan work, assign your team, and follow progress."}</p></div><Button onClick={()=>setCreating(true)} disabled={!!peopleError}><Plus />New task</Button></div>
    {(error||peopleError)&&<Alert variant="destructive"><AlertDescription>{error||peopleError}<Button variant="outline" size="sm" className="ml-3" onClick={refresh}>Reload</Button></AlertDescription></Alert>}
    {notice&&<Alert role="status"><AlertDescription>{notice}</AlertDescription></Alert>}
    <div className="flex flex-wrap items-center gap-2">
      <div className="relative w-full sm:w-64"><Search className="absolute left-3 top-3 size-4 text-muted-foreground" /><Input aria-label="Search tasks" maxLength={200} placeholder="Search tasks or contacts…" className="pl-9" value={query} onChange={e=>filter(()=>setQuery(e.target.value))} /></div>
      <Select value={status} onValueChange={v=>filter(()=>setStatus(v))}><SelectTrigger aria-label="Filter by status" className="w-36"><SelectValue /></SelectTrigger><SelectContent><SelectItem value="all">All statuses</SelectItem>{taskStatuses.map(s=><SelectItem key={s.value} value={s.value}><span className="flex items-center gap-2"><span aria-hidden="true" className={`size-2 shrink-0 rounded-full ${s.color}`} />{s.label}</span></SelectItem>)}</SelectContent></Select>
      <Select value={assignee} onValueChange={v=>filter(()=>setAssignee(v))}><SelectTrigger aria-label="Filter by assignee" className="w-44"><SelectValue /></SelectTrigger><SelectContent><SelectItem value="all">All assignees</SelectItem><SelectItem value="unassigned">Unassigned</SelectItem>{users.map(u=><SelectItem key={u.id} value={u.id}>{u.id===currentUser?`${u.name} (me)`:u.name}</SelectItem>)}</SelectContent></Select>
      <Select value={priority} onValueChange={v=>filter(()=>setPriority(v))}><SelectTrigger aria-label="Filter by priority" className="w-36"><SelectValue /></SelectTrigger><SelectContent><SelectItem value="all">All priorities</SelectItem>{taskPriorities.map(p=><SelectItem key={p} value={p} className="capitalize">{p}</SelectItem>)}</SelectContent></Select>
      <Button variant={overdue?"secondary":"outline"} aria-pressed={overdue} onClick={()=>filter(()=>setOverdue(!overdue))}>Overdue</Button>
      <div className="ml-auto flex gap-1" aria-label="Task view">{[{value:"list",label:"List",Icon:List},{value:"kanban",label:"Kanban",Icon:Columns3}].map(({value,label,Icon})=><Button key={value} variant={view===value?"secondary":"outline"} aria-pressed={view===value} onClick={()=>{setView(value);try{localStorage.setItem("gacks_tasks_view",value);}catch{}}}><Icon />{label}</Button>)}</div>
    </div>
    {loading&&page===1?<div className="space-y-3">{[0,1,2].map(i=><Skeleton key={i} className="h-20 w-full" />)}</div>:view==="list"?<Card><CardContent className="pt-6">{tasks.length===0?<Empty><EmptyHeader><EmptyTitle>No tasks found</EmptyTitle><EmptyDescription>Create a task or change your filters.</EmptyDescription></EmptyHeader></Empty>:<Table><TableHeader><TableRow><TableHead>Task</TableHead><TableHead>Linked to</TableHead><TableHead>Assigned to</TableHead><TableHead>Priority</TableHead><TableHead>Due date</TableHead><TableHead>Status</TableHead></TableRow></TableHeader><TableBody>{tasks.map(task=><TableRow key={task.id}>
      <TableCell><Button variant="link" className={`h-auto max-w-80 whitespace-normal px-0 text-left ${task.status==="done"?"line-through":""}`} onClick={()=>setEditing(task)}>{task.title}</Button></TableCell>
      <TableCell>{originBadges(task,true)}</TableCell>
      <TableCell className="max-w-56 whitespace-normal">{task.assignees.map(a=>a.name+(a.disabled?" (disabled)":"")).join(", ")||"Unassigned"}</TableCell><TableCell><Badge variant={task.priority==="urgent"?"destructive":"outline"} className="capitalize">{task.priority}</Badge></TableCell>
      <TableCell className={`whitespace-nowrap ${isOverdue(task)?"font-medium text-destructive":""}`}>{task.due_date?displayDate(task.due_date):"No due date"}{isOverdue(task)&&" · Overdue"}</TableCell><TableCell>{statusControl(task)}</TableCell>
    </TableRow>)}</TableBody></Table>}</CardContent></Card>:<>
      <p className="text-xs text-muted-foreground">Drag cards between columns, or use each card’s status menu.</p>
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">{taskStatuses.map(column=>{
        const cards=tasks.filter(t=>t.status===column.value);
        return <section key={column.value} aria-label={`${column.label} tasks`} className={`min-h-64 rounded-xl border bg-muted/30 p-3 ${dragging?"border-dashed":""}`} onDragOver={e=>{if(dragging)e.preventDefault();}} onDrop={e=>{e.preventDefault();const task=tasks.find(t=>t.id===dragging);if(task)void move(task,column.value);setDragging("");}}>
          <h2 className="mb-4 flex items-center gap-2 text-sm font-semibold"><span className={`size-2 rounded-full ${column.color}`} />{column.label}<Badge variant="secondary" className="ml-auto">{cards.length}</Badge></h2>
          <div className="space-y-3">{cards.map(task=><Card key={task.id} draggable={!saving} onDragStart={e=>{e.dataTransfer.setData("text/plain",task.id);e.dataTransfer.effectAllowed="move";setDragging(task.id);}} onDragEnd={()=>setDragging("")} className={dragging===task.id?"opacity-50":""}>
            <CardHeader className="p-4 pb-2"><div className="flex items-start gap-2"><GripVertical aria-hidden="true" className="mt-1 size-4 shrink-0 text-muted-foreground" /><Button variant="link" className={`h-auto justify-start whitespace-normal p-0 text-left ${task.status==="done"?"line-through":""}`} onClick={()=>setEditing(task)}>{task.title}</Button></div></CardHeader>
            <CardContent className="space-y-3 p-4 pt-1">{originBadges(task)}
              {task.description&&<p className="line-clamp-2 text-xs text-muted-foreground">{task.description}</p>}<div className="flex flex-wrap items-center gap-2"><Badge variant={task.priority==="urgent"?"destructive":"outline"} className="capitalize">{task.priority}</Badge><span className={`text-xs ${isOverdue(task)?"text-destructive":"text-muted-foreground"}`}>{task.due_date?displayDate(task.due_date):"No due date"}{isOverdue(task)&&" · Overdue"}</span></div>
              <p className="text-xs">{task.assignees.map(a=>a.name+(a.disabled?" (disabled)":"")).join(", ")||"Unassigned"}</p>{statusControl(task)}
            </CardContent></Card>)}{cards.length===0&&<p className="py-8 text-center text-xs text-muted-foreground">No tasks in this column</p>}</div>
        </section>;
      })}</div>
    </>}
    <div className="flex items-center justify-between gap-3 text-sm text-muted-foreground"><span>{tasks.length} of {total} matching tasks loaded{view==="kanban"&&tasks.length<total?" — load more to see the rest of the board":""}</span>{tasks.length<total&&<Button variant="outline" disabled={loading || !!error} onClick={()=>setPage(p=>p+1)}>{loading&&<Loader2 className="animate-spin" />}Load more</Button>}</div>
    {(creating||editing)&&<TaskEditor key={editing?.id||"new"} task={editing||undefined} users={users} record={record} onClose={()=>{setCreating(false);setEditing(null);}} onSaved={()=>{setCreating(false);setEditing(null);setNotice("Task saved.");refresh();}} />}
  </div>;
  return record?content:<SidebarProvider><AppSidebar onError={setError} /><SidebarInset className="min-w-0"><header className="flex h-16 items-center gap-3 border-b px-6"><SidebarTrigger /><span>Tasks</span></header><div className="min-w-0 p-4 md:p-8">{content}</div></SidebarInset></SidebarProvider>;
}
