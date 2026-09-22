"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Archive, Building2, LayoutGrid, List, Plus, Search, StickyNote } from "lucide-react";
import { AppSidebar } from "@/components/app-sidebar";
import { SidebarProvider, SidebarInset, SidebarTrigger } from "@/components/ui/sidebar";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Empty, EmptyDescription, EmptyHeader, EmptyTitle } from "@/components/ui/empty";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { noteAPI, notePreview, noteTypes, type Note } from "@/lib/notes";
import { recordHref } from "@/lib/tasks";
import { NoteDialog } from "./note-dialog";

type NoteList = { notes: Note[]; total: number; page: number; page_size: number };
export function NotesWorkspace({ record, initialNoteId = "" }: {
  record?: { id: string; name: string };
  initialNoteId?: string;
}) {
  const [data, setData] = useState<NoteList | null>(null);
  const [query, setQuery] = useState("");
  const [type, setType] = useState("all");
  const [scope, setScope] = useState("all");
  const [archived, setArchived] = useState(false);
  const [view, setView] = useState<"list" | "cards">("list");
  const [page, setPage] = useState(1);
  const [revision, setRevision] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [detailError, setDetailError] = useState("");
  const [notice, setNotice] = useState("");
  const [selected, setSelected] = useState<Note | null>(null);
  const [creating, setCreating] = useState(false);
  const [opening, setOpening] = useState("");

  useEffect(() => {
    const controller = new AbortController();
    setLoading(true);
    setError("");
    const timer = setTimeout(() => {
      const params = new URLSearchParams({ q: query, page: String(page), archived: String(archived) });
      if (record) params.set("record_id", record.id);
      if (type !== "all") params.set("note_type", type);
      if (scope !== "all" && !record) params.set("scope", scope);
      noteAPI<NoteList>(`notes?${params}`, undefined, controller.signal)
        .then(result => {
          if (result.notes.length === 0 && page > 1) { setPage(Math.max(1, Math.ceil(result.total / 25))); return; }
          setData(result);
        })
        .catch(e => { if (!controller.signal.aborted) setError(e.message); })
        .finally(() => { if (!controller.signal.aborted) setLoading(false); });
    }, 180);
    return () => { clearTimeout(timer); controller.abort(); };
  }, [record?.id, query, type, scope, archived, page, revision]);

  useEffect(() => {
    if (!initialNoteId) return;
    const controller = new AbortController();
    setOpening(initialNoteId);
    noteAPI<Note>(`notes/${initialNoteId}`, undefined, controller.signal)
      .then(setSelected)
      .catch(e => { if (!controller.signal.aborted) setDetailError(e.message); })
      .finally(() => { if (!controller.signal.aborted) setOpening(""); });
    return () => controller.abort();
  }, [initialNoteId]);

  function close() {
    setSelected(null);
    setCreating(false);
    if (!record) {
      const url = new URL(window.location.href);
      url.searchParams.delete("note");
      window.history.replaceState(null, "", url.pathname + url.search);
    }
  }
  async function open(note: Note) {
    setOpening(note.id);
    setDetailError("");
    try { setSelected(await noteAPI<Note>(`notes/${note.id}`)); }
    catch (e) { setDetailError(e instanceof Error ? e.message : "Could not open note."); }
    finally { setOpening(""); }
  }
  const content = <div className="space-y-5">
    <div className="flex flex-wrap items-center justify-between gap-3">
      <div>
        {record ? <h2 className="text-xl font-semibold">Notes</h2> : <h1 className="text-3xl font-semibold tracking-tight">Notes</h1>}
        <p className="mt-1 text-sm text-muted-foreground">{record
          ? `Notes for ${record.name}, including its original lead or converted client.`
          : "Contact notes, meeting records, and internal company knowledge."}</p>
      </div>
      <Button onClick={() => setCreating(true)}><Plus />New note</Button>
    </div>
    {(error || detailError) && <Alert variant="destructive"><AlertDescription>
      {error || detailError}
      <Button variant="outline" size="sm" className="ml-3" onClick={() => { setDetailError(""); setRevision(v => v + 1); }}>Reload</Button>
    </AlertDescription></Alert>}
    {notice && <Alert role="status"><AlertDescription>{notice}</AlertDescription></Alert>}
    <div className="flex flex-wrap gap-2">
      <div className="relative w-full sm:w-80">
        <Search className="absolute left-3 top-3 size-4 text-muted-foreground" />
        <Input aria-label="Search notes" maxLength={200} value={query} className="pl-9" placeholder="Search title, content, or contact…"
          onChange={e => { setQuery(e.target.value); setPage(1); }} />
      </div>
      <Select value={type} onValueChange={value => { setType(value); setPage(1); }}>
        <SelectTrigger aria-label="Filter by note type" className="w-40"><SelectValue /></SelectTrigger>
        <SelectContent><SelectItem value="all">All note types</SelectItem>{noteTypes.map(t => <SelectItem key={t.value} value={t.value}>{t.label}</SelectItem>)}</SelectContent>
      </Select>
      {!record && <Select value={scope} onValueChange={value => { setScope(value); setPage(1); }}>
        <SelectTrigger aria-label="Filter notes by contact or company" className="w-48"><SelectValue /></SelectTrigger>
        <SelectContent>
          <SelectItem value="all">All notes</SelectItem>
          <SelectItem value="contact">Leads & clients</SelectItem>
          <SelectItem value="company">Internal company</SelectItem>
        </SelectContent>
      </Select>}
      <Button variant={archived ? "secondary" : "outline"} aria-pressed={archived} onClick={() => { setArchived(!archived); setPage(1); }}>
        <Archive />Archived
      </Button>
      <div role="group" aria-label="Notes view" className="ml-auto flex gap-1">
        <Button variant={view === "list" ? "secondary" : "outline"} aria-pressed={view === "list"} onClick={() => setView("list")}>
          <List />List
        </Button>
        <Button variant={view === "cards" ? "secondary" : "outline"} aria-pressed={view === "cards"} onClick={() => setView("cards")}>
          <LayoutGrid />Cards
        </Button>
      </div>
    </div>
    {loading ? <div className={view === "list" ? "space-y-2" : "grid gap-4 md:grid-cols-2 xl:grid-cols-3"}>
      {[0,1,2].map(i => <Skeleton key={i} className={view === "list" ? "h-20" : "h-60"} />)}
    </div>
      : error ? null : data?.notes.length ? view === "list" ? <div className="overflow-hidden rounded-xl border">
        <Table>
          <TableHeader><TableRow>
            <TableHead>Note</TableHead>
            <TableHead>Type</TableHead>
            <TableHead>Related to</TableHead>
            <TableHead>Updated</TableHead>
            <TableHead>Updated by</TableHead>
          </TableRow></TableHeader>
          <TableBody>{data.notes.map(note => <TableRow key={note.id}>
            <TableCell className="min-w-60 max-w-md">
              <Button variant="link" className="h-auto max-w-full justify-start whitespace-normal break-words p-0 text-left font-semibold"
                disabled={!!opening} onClick={() => void open(note)}>{opening === note.id ? "Opening…" : note.title}</Button>
              <p className="mt-1 line-clamp-1 break-all text-sm text-muted-foreground">{notePreview(note.body)}</p>
            </TableCell>
            <TableCell><div className="flex items-center gap-2">
              <Badge variant="secondary">{noteTypes.find(t => t.value === note.note_type)?.label}</Badge>
              {note.archived && <Badge variant="outline">Archived</Badge>}
            </div></TableCell>
            <TableCell>{note.record_id ? <Link href={recordHref(note.record_kind, note.record_id)} className="text-primary hover:underline">
              {note.record_name}
            </Link> : <span className="inline-flex items-center gap-1.5 text-muted-foreground"><Building2 className="size-3.5" />Internal company</span>}</TableCell>
            <TableCell className="text-muted-foreground">{new Date(note.updated_at).toLocaleDateString()}</TableCell>
            <TableCell className="text-muted-foreground">{note.editor_name}</TableCell>
          </TableRow>)}</TableBody>
        </Table>
      </div> : <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {data.notes.map(note => <Card key={note.id} className="flex flex-col">
          <CardHeader className="space-y-3 pb-3">
            <div className="flex flex-wrap items-center gap-2">
              <StickyNote className="size-4 text-muted-foreground" />
              <Badge variant="secondary">{noteTypes.find(t => t.value === note.note_type)?.label}</Badge>
              {note.archived && <Badge variant="outline">Archived</Badge>}
            </div>
            <Button variant="link" className="h-auto justify-start whitespace-normal p-0 text-left text-base font-semibold"
              disabled={!!opening} onClick={() => void open(note)}>{opening === note.id ? "Opening…" : note.title}</Button>
          </CardHeader>
          <CardContent className="flex-1 space-y-4">
            <p className="line-clamp-4 break-words text-sm leading-relaxed text-muted-foreground">{notePreview(note.body)}</p>
            {note.record_id ? <Link href={recordHref(note.record_kind, note.record_id)} className="inline-flex text-sm text-primary hover:underline">
              {note.record_name}
            </Link> : <span className="inline-flex items-center gap-1.5 text-xs text-muted-foreground"><Building2 className="size-3.5" />Internal company note</span>}
          </CardContent>
          <CardFooter className="border-t pt-4 text-xs text-muted-foreground">
            Updated {new Date(note.updated_at).toLocaleDateString()} by {note.editor_name}
          </CardFooter>
        </Card>)}
      </div> : <Empty className="rounded-xl border">
        <EmptyHeader><EmptyTitle>{archived ? "No archived notes" : "No notes found"}</EmptyTitle>
          <EmptyDescription>{archived ? "Archived notes appear here and can be restored." : "Create a note or adjust the search and filters."}</EmptyDescription>
        </EmptyHeader>
      </Empty>}
    <div className="flex flex-wrap items-center justify-between gap-3 text-sm text-muted-foreground">
      <span>{data?.total || 0} {archived ? "archived " : ""}notes · Page {page}</span>
      <div className="flex gap-2">
        <Button variant="outline" disabled={loading || page === 1} onClick={() => setPage(p => p - 1)}>Previous</Button>
        <Button variant="outline" disabled={loading || !!error || page * 25 >= (data?.total || 0)} onClick={() => setPage(p => p + 1)}>Next</Button>
      </div>
    </div>
    {(creating || selected) && <NoteDialog key={selected?.id || "new"} initialNote={selected || undefined} record={record}
      onClose={close} onSaved={message => { close(); setNotice(message); setRevision(v => v + 1); }} />}
  </div>;
  return record ? content : <SidebarProvider><AppSidebar onError={setError} /><SidebarInset className="min-w-0">
    <header className="flex h-16 items-center gap-3 border-b px-6"><SidebarTrigger /><span>Work / Notes</span></header>
    <div className="min-w-0 p-4 md:p-8">{content}</div>
  </SidebarInset></SidebarProvider>;
}
