"use client";

import { useEffect, useState } from "react";
import { Loader2, Mail, Pencil, Plus, Search, Users } from "lucide-react";
import { AppSidebar } from "@/components/app-sidebar";
import { SidebarProvider, SidebarInset, SidebarTrigger } from "@/components/ui/sidebar";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from "@/components/ui/dialog";
import { Empty, EmptyHeader, EmptyTitle, EmptyDescription } from "@/components/ui/empty";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";
import { Table, TableHeader, TableBody, TableHead, TableRow, TableCell } from "@/components/ui/table";

type User = {
  id: string; email: string; full_name: string; role: "admin" | "member";
  disabled: boolean; pending: boolean; last_login_at: string | null;
  invite_status: string; invite_sent_at: string | null; invite_expires_at: string | null;
};
type Directory = { users: User[]; current_email: string };
const blank = { full_name: "", email: "", role: "member", password: "", disabled: false };
function date(value: string | null) { return value ? new Date(value).toLocaleString() : "Never"; }
async function api<T>(path: string, body?: unknown): Promise<T> {
  const response = await fetch(`/api/${path}`, body === undefined ? { cache: "no-store" } : {
    method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body),
  });
  if (response.status === 401) { window.location.assign("/login"); throw Error("Please sign in again."); }
  const data = await response.json().catch(() => ({}));
  if (!response.ok) throw Error(data.error || "The request failed. Please try again.");
  return data;
}

export function UsersWorkspace() {
  const [directory, setDirectory] = useState<Directory | null>(null);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [query, setQuery] = useState("");
  const [revision, setRevision] = useState(0);
  const [loading, setLoading] = useState(true);
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<User | null>(null);
  const [form, setForm] = useState(blank);
  const [mode, setMode] = useState("invite");
  const [formError, setFormError] = useState("");
  const [busy, setBusy] = useState(false);
  const [inviteTarget, setInviteTarget] = useState<User | null>(null);
  const [inviteError, setInviteError] = useState("");

  useEffect(() => {
    let active = true;
    api<Directory>("users").then(data => { if (active) { setDirectory(data); setError(""); } })
      .catch(e => { if (active) setError(e.message); }).finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, [revision]);
  const users = directory?.users || [];
  const filtered = users.filter(u => `${u.full_name} ${u.email} ${u.role}`.toLowerCase().includes(query.toLowerCase()));
  function edit(user: User | null) {
    setEditing(user); setForm(user ? { full_name: user.full_name, email: user.email, role: user.role, password: "", disabled: user.disabled } : blank);
    setMode("invite"); setFormError(""); setOpen(true);
  }
  return <SidebarProvider><AppSidebar onError={setError} /><SidebarInset>
    <header className="flex h-16 items-center gap-3 border-b px-6"><SidebarTrigger /><span className="text-muted-foreground">Administration</span><span>/</span><span>Users</span></header>
    <main className="space-y-6 p-4 md:p-8">
      <div className="flex flex-wrap items-center justify-between gap-4"><div><h1 className="text-3xl font-semibold tracking-tight">Users</h1><p className="mt-1 text-muted-foreground">Manage your team, invitations, and account access.</p></div>
        <Button onClick={() => edit(null)} disabled={!directory}><Plus />Add user</Button></div>
      {error && <Alert variant="destructive"><AlertDescription className="flex items-center justify-between gap-3">{error}<Button variant="outline" size="sm" onClick={() => setRevision(v => v + 1)}>Retry</Button></AlertDescription></Alert>}
      {notice && <Alert role="status"><AlertDescription>{notice}</AlertDescription></Alert>}
      <div className="grid gap-4 sm:grid-cols-3">{[
        ["Team members", users.length], ["Pending setup", users.filter(u => u.pending && !u.disabled).length], ["Active accounts", users.filter(u => !u.pending && !u.disabled).length],
      ].map(([label, count]) => <Card key={label}><CardHeader><CardDescription>{label}</CardDescription><CardTitle className="text-3xl">{directory ? count : "—"}</CardTitle></CardHeader></Card>)}</div>
      <Card><CardHeader><div className="flex flex-wrap items-center justify-between gap-4"><div><CardTitle className="flex items-center gap-2"><Users className="size-5" />Team directory</CardTitle><CardDescription className="mt-2">Members can use CRM, billing, and analytics. Administrators also manage users.</CardDescription></div>
        <div className="relative w-full sm:w-72"><Search className="absolute left-3 top-3 size-4 text-muted-foreground" /><Input aria-label="Search users" placeholder="Search name or email…" className="pl-9" value={query} onChange={e => setQuery(e.target.value)} /></div></div></CardHeader>
        <CardContent>{loading ? <div className="space-y-3">{[0,1,2].map(i => <Skeleton key={i} className="h-16 w-full" />)}</div> : filtered.length === 0 ?
          <Empty><EmptyHeader><EmptyTitle>{error ? "Users unavailable" : "No users found"}</EmptyTitle><EmptyDescription>{error ? "Retry loading the directory." : "Try another search or add a team member."}</EmptyDescription></EmptyHeader></Empty> :
          <Table><TableHeader><TableRow><TableHead>User</TableHead><TableHead>Role</TableHead><TableHead>Status</TableHead><TableHead>Latest login</TableHead><TableHead>Invitation</TableHead><TableHead className="text-right">Actions</TableHead></TableRow></TableHeader><TableBody>
            {filtered.map(u => <TableRow key={u.id}><TableCell><div className="flex items-center gap-3"><Avatar><AvatarFallback>{(u.full_name || u.email).slice(0,2).toUpperCase()}</AvatarFallback></Avatar><div><div className="font-medium">{u.full_name || u.email} {u.email === directory?.current_email && <span className="text-xs text-muted-foreground">(you)</span>}</div><div className="text-sm text-muted-foreground">{u.email}</div></div></div></TableCell>
              <TableCell>{u.role === "admin" ? "Administrator" : "Member"}</TableCell><TableCell><Badge variant={u.disabled ? "secondary" : u.pending ? "outline" : "default"}>{u.disabled ? "Disabled" : u.pending ? "Pending setup" : "Active"}</Badge></TableCell>
              <TableCell className="whitespace-nowrap">{date(u.last_login_at)}</TableCell><TableCell><span>{u.invite_status === "failed" ? "Send failed" : u.invite_status === "accepted" ? "Accepted" : u.invite_expires_at && new Date(u.invite_expires_at).getTime() < Date.now() ? "Expired" : u.invite_status === "sent" ? "Sent" : "Not sent"}</span>{u.invite_sent_at && <div className="text-xs text-muted-foreground">{date(u.invite_sent_at)}</div>}</TableCell>
              <TableCell><div className="flex justify-end gap-2"><Button variant="ghost" size="sm" aria-label={`Edit ${u.full_name || u.email}`} onClick={() => edit(u)}><Pencil />Edit</Button><Button variant="outline" size="sm" disabled={u.disabled || !u.email.includes("@")} onClick={() => { setInviteTarget(u); setInviteError(""); }}><Mail />{u.invite_sent_at ? "Resend" : "Send invite"}</Button></div></TableCell>
            </TableRow>)}
          </TableBody></Table>}
        </CardContent></Card>
    </main>
    <Dialog open={open} onOpenChange={value => { if (!busy) setOpen(value); }}><DialogContent className="max-h-[90svh] overflow-y-auto"><DialogHeader><DialogTitle>{editing ? "Edit user" : "Add user"}</DialogTitle><DialogDescription>{editing ? "Update this team member’s name and access." : "Invite a team member to choose their password, or set one now."}</DialogDescription></DialogHeader>
      <form className="space-y-4" onSubmit={async e => {
        e.preventDefault(); setBusy(true); setFormError("");
        try { const result = await api<{message: string}>(editing ? `users/${editing.id}` : "users", {...form, password: !editing && mode === "manual" ? form.password : ""}); setNotice(result.message); setOpen(false); setRevision(v => v+1); }
        catch(e) { setFormError(e instanceof Error ? e.message : "Could not save user."); } finally { setBusy(false); }
      }}>
        <div className="space-y-2"><Label htmlFor="user-name">Full name</Label><Input id="user-name" required maxLength={120} value={form.full_name} disabled={busy} onChange={e => setForm({...form, full_name:e.target.value})} /></div>
        <div className="space-y-2"><Label htmlFor="user-email">Email</Label><Input id="user-email" type={editing ? "text" : "email"} required maxLength={254} value={form.email} disabled={busy || !!editing} onChange={e => setForm({...form,email:e.target.value})} /></div>
        <div className="space-y-2"><Label htmlFor="user-role">Role</Label><Select value={form.role} disabled={busy || editing?.email === directory?.current_email} onValueChange={role => setForm({...form,role})}><SelectTrigger id="user-role"><SelectValue /></SelectTrigger><SelectContent><SelectItem value="member">Member</SelectItem><SelectItem value="admin">Administrator</SelectItem></SelectContent></Select></div>
        {editing ? <div className="space-y-2"><Label htmlFor="user-status">Account access</Label><Select value={form.disabled ? "disabled" : "enabled"} disabled={busy || editing.email === directory?.current_email} onValueChange={v => setForm({...form,disabled:v === "disabled"})}><SelectTrigger id="user-status"><SelectValue /></SelectTrigger><SelectContent><SelectItem value="enabled">Enabled</SelectItem><SelectItem value="disabled">Disabled</SelectItem></SelectContent></Select><p className="text-xs text-muted-foreground">Disabling an account signs the user out and blocks new sign-ins.</p></div> : <>
          <div className="space-y-2"><Label htmlFor="password-mode">Password setup</Label><Select value={mode} disabled={busy} onValueChange={setMode}><SelectTrigger id="password-mode"><SelectValue /></SelectTrigger><SelectContent><SelectItem value="invite">Email a setup invitation</SelectItem><SelectItem value="manual">Set a password now</SelectItem></SelectContent></Select></div>
          {mode === "manual" ? <div className="space-y-2"><Label htmlFor="user-password">Password</Label><Input id="user-password" type="password" autoComplete="new-password" required minLength={12} maxLength={72} value={form.password} disabled={busy} onChange={e => setForm({...form,password:e.target.value})} /><p className="text-xs text-muted-foreground">At least 12 characters. Share it securely with the user.</p></div> : <p className="text-sm text-muted-foreground">We’ll email a link valid for 72 hours. They can sign in after choosing their password.</p>}
        </>}
        {formError && <Alert variant="destructive"><AlertDescription>{formError}</AlertDescription></Alert>}
        <DialogFooter><Button type="button" variant="outline" disabled={busy} onClick={() => setOpen(false)}>Cancel</Button><Button disabled={busy}>{busy && <Loader2 className="animate-spin" />}{editing ? "Save changes" : mode === "invite" ? "Create and send invite" : "Create user"}</Button></DialogFooter>
      </form>
    </DialogContent></Dialog>
    <Dialog open={!!inviteTarget} onOpenChange={value => { if (!value && !busy) setInviteTarget(null); }}><DialogContent><DialogHeader><DialogTitle>Send password invitation</DialogTitle><DialogDescription>Send a new password setup link to {inviteTarget?.email}? It expires in 72 hours and replaces their previous invitation. Their current password keeps working until they choose a new one.</DialogDescription></DialogHeader>
      {inviteError && <Alert variant="destructive"><AlertDescription>{inviteError}</AlertDescription></Alert>}
      <DialogFooter><Button variant="outline" disabled={busy} onClick={() => setInviteTarget(null)}>Cancel</Button><Button disabled={busy} onClick={async () => { if (!inviteTarget) return; setBusy(true); setInviteError(""); try { const result=await api<{message:string}>(`users/${inviteTarget.id}/invite`,{}); setNotice(result.message); setInviteTarget(null); setRevision(v=>v+1); } catch(e) { setInviteError(e instanceof Error ? e.message : "Could not send invitation."); setRevision(v=>v+1); } finally { setBusy(false); } }}>{busy ? <Loader2 className="animate-spin" /> : <Mail />}Send invitation</Button></DialogFooter>
    </DialogContent></Dialog>
  </SidebarInset></SidebarProvider>;
}
