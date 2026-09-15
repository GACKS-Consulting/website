"use client";
import { useEffect, useState } from "react";
import { Loader2, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from "@/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { ContactPicker, type BillToContact } from "@/components/documents/contact-picker";
import { taskAPI, taskInput, taskStatuses, taskPriorities, type Task, type TaskInput, type Assignee } from "@/lib/tasks";
import { listProjects, type Project } from "@/lib/projects";

export function TaskEditor({ task, users, record, project, onClose, onSaved }: {
  task?: Task; users: Assignee[]; record?: { id: string; name: string };
  project?: { id: string; name: string };
  onClose: () => void; onSaved: () => void;
}) {
  const [form, setForm] = useState<TaskInput>(task ? taskInput(task) : {
    title: "", description: "", record_id: record?.id || "", project_id: project?.id || "", status: "pending", priority: "normal", due_date: "", assignee_ids: [], version: 0,
  });
  const [contact, setContact] = useState<BillToContact | null>(() => {
    const id = task?.record_id || record?.id;
    return id ? { id, name: task?.record_name || record?.name || "Contact", company: "", email: "", phone: "" } : null;
  });
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  // Only open projects can take new work; the current one always stays listed.
  const [projects, setProjects] = useState<Project[]>([]);
  useEffect(() => {
    if (project) return;
    const controller = new AbortController();
    listProjects({ page: 1 }, controller.signal)
      .then((result) => setProjects(result.projects))
      .catch(() => {});
    return () => controller.abort();
  }, [project]);
  const people = [...users, ...(task?.assignees || []).filter(a => !users.some(u => u.id === a.id))];
  return <Dialog open onOpenChange={v => { if (!v && !busy) onClose(); }}>
    <DialogContent className="max-h-[90svh] overflow-y-auto sm:max-w-xl">
      <DialogHeader><DialogTitle>{task ? "Edit task" : "New task"}</DialogTitle><DialogDescription>Define the work, assign your team, and set a due date.</DialogDescription></DialogHeader>
      <form className="space-y-4" onSubmit={async e => {
        e.preventDefault(); setBusy(true); setError("");
        try { await taskAPI(task ? `tasks/${task.id}` : "tasks", form); onSaved(); }
        catch(e) { setError(e instanceof Error ? e.message : "Could not save task."); }
        finally { setBusy(false); }
      }}>
        <div className="space-y-2"><Label htmlFor="task-title">Title</Label><Input id="task-title" required maxLength={200} value={form.title} disabled={busy} onChange={e=>setForm({...form,title:e.target.value})} placeholder="Prepare the client’s proposal" /></div>
        <div className="space-y-2"><Label htmlFor="task-description">Description</Label><Textarea id="task-description" maxLength={5000} value={form.description} disabled={busy} onChange={e=>setForm({...form,description:e.target.value})} placeholder="What needs to be done?" /></div>
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2"><Label htmlFor="task-status">Status</Label><Select value={form.status} disabled={busy} onValueChange={status=>setForm({...form,status:status as TaskInput["status"]})}><SelectTrigger id="task-status"><SelectValue /></SelectTrigger><SelectContent>{taskStatuses.map(s=><SelectItem key={s.value} value={s.value}>{s.label}</SelectItem>)}</SelectContent></Select></div>
          <div className="space-y-2"><Label htmlFor="task-priority">Priority</Label><Select value={form.priority} disabled={busy} onValueChange={priority=>setForm({...form,priority})}><SelectTrigger id="task-priority" className="capitalize"><SelectValue /></SelectTrigger><SelectContent>{taskPriorities.map(p=><SelectItem key={p} value={p} className="capitalize">{p}</SelectItem>)}</SelectContent></Select></div>
        </div>
        <div className="space-y-2"><Label htmlFor="task-due">Due date</Label><Input id="task-due" type="date" value={form.due_date} disabled={busy} onChange={e=>setForm({...form,due_date:e.target.value})} /></div>
        <div className="space-y-2"><Label htmlFor="task-assignees">Assigned to</Label>
          <div className="flex flex-wrap gap-2">{form.assignee_ids.map(id=><Button key={id} type="button" variant="secondary" size="sm" disabled={busy} onClick={()=>setForm({...form,assignee_ids:form.assignee_ids.filter(v=>v!==id)})} aria-label={`Remove ${people.find(u=>u.id===id)?.name || "assignee"}`}>
            {people.find(u=>u.id===id)?.name || "User"}{people.find(u=>u.id===id)?.disabled && " (disabled)"}<X className="size-3" /></Button>)}</div>
          <Select value="" disabled={busy || form.assignee_ids.length >= 20} onValueChange={id=>setForm({...form,assignee_ids:[...form.assignee_ids,id]})}><SelectTrigger id="task-assignees"><SelectValue placeholder={form.assignee_ids.length ? "Add another assignee" : "Unassigned — choose a user"} /></SelectTrigger><SelectContent>{users.filter(u=>!u.disabled && !form.assignee_ids.includes(u.id)).map(u=><SelectItem key={u.id} value={u.id}>{u.name}</SelectItem>)}{users.filter(u=>!u.disabled && !form.assignee_ids.includes(u.id)).length === 0 && <SelectItem value="none" disabled>No available users</SelectItem>}</SelectContent></Select>
        </div>
        {project ? (
          <p className="text-xs text-muted-foreground">Part of project <strong>{project.name}</strong>.</p>
        ) : (
          <div className="space-y-2"><Label htmlFor="task-project">Project</Label>
            <Select value={form.project_id || "none"} disabled={busy} onValueChange={value=>setForm({...form,project_id:value==="none"?"":value})}>
              <SelectTrigger id="task-project"><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value="none">No project</SelectItem>
                {projects.filter(p=>!["done","cancelled"].includes(p.status)||p.id===form.project_id).map(p=>
                  <SelectItem key={p.id} value={p.id}>{p.name}{p.record_name?` · ${p.record_name}`:" · Internal"}</SelectItem>)}
                {task?.project_id && !projects.some(p=>p.id===task.project_id) &&
                  <SelectItem value={task.project_id}>{task.project_name || "Current project"}</SelectItem>}
              </SelectContent>
            </Select>
          </div>
        )}
        <div className="space-y-2"><Label>Related lead or client</Label><ContactPicker value={contact} disabled={busy} onChange={c=>{setContact(c);setForm({...form,record_id:c.id});}} />{contact && <Button type="button" variant="ghost" size="sm" disabled={busy} onClick={()=>{setContact(null);setForm({...form,record_id:""});}}>Remove link</Button>}</div>
        {task && <p className="text-xs text-muted-foreground">Created by {task.created_by}. Last updated {new Date(task.updated_at).toLocaleString()} by {task.updated_by}.</p>}
        {error && <Alert variant="destructive"><AlertDescription>{error}{task && <Button type="button" variant="outline" size="sm" className="mt-2" disabled={busy} onClick={async()=>{setBusy(true);try{const latest=await taskAPI<Task>(`tasks/${task.id}`);setForm(taskInput(latest));setContact(latest.record_id?{id:latest.record_id,name:latest.record_name,company:"",email:"",phone:""}:null);setError("");}catch(e){setError(e instanceof Error?e.message:"Could not reload.");}finally{setBusy(false);}}}>Discard edits and reload</Button>}</AlertDescription></Alert>}
        <DialogFooter><Button type="button" variant="outline" disabled={busy} onClick={onClose}>Cancel</Button><Button disabled={busy}>{busy && <Loader2 className="animate-spin" />}{task ? "Save changes" : "Create task"}</Button></DialogFooter>
      </form>
    </DialogContent>
  </Dialog>;
}
