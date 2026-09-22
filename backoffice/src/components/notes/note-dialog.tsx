"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { Archive, CalendarDays, Loader2, Pencil, RotateCcw, UserRound } from "lucide-react";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { ContactPicker, type BillToContact } from "@/components/documents/contact-picker";
import { noteAPI, noteInput, noteTypes, type Note, type NoteInput } from "@/lib/notes";
import { recordHref } from "@/lib/tasks";
import { RichTextEditor, RichTextReader } from "./rich-text-editor";

type Contact = { id: string; name: string };
function contactValue(id: string | null | undefined, name = ""): BillToContact | null {
  return id ? { id, name, company: "", email: "", phone: "" } : null;
}

export function NoteDialog({ initialNote, record, onClose, onSaved }: {
  initialNote?: Note;
  record?: Contact;
  onClose: () => void;
  onSaved: (message: string) => void;
}) {
  const [note, setNote] = useState(initialNote);
  const [editing, setEditing] = useState(!initialNote);
  const [form, setForm] = useState<NoteInput>(initialNote ? noteInput(initialNote) : {
    title: "", body: "", note_type: record ? "general" : "internal", record_id: record?.id || "", version: 0,
  });
  const [contact, setContact] = useState<BillToContact | null>(() => initialNote
    ? contactValue(initialNote.record_id, initialNote.record_name)
    : contactValue(record?.id, record?.name));
  const [scope, setScope] = useState(form.record_id ? "contact" : "company");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const submitting = useRef(false);

  function applyNote(latest: Note) {
    setNote(latest);
    setForm(noteInput(latest));
    setContact(contactValue(latest.record_id, latest.record_name));
    setScope(latest.record_id ? "contact" : "company");
    if (latest.archived) setEditing(false);
  }
  async function reload() {
    if (!note) return;
    setBusy(true);
    try { applyNote(await noteAPI<Note>(`notes/${note.id}`)); setError(""); }
    catch (e) { setError(e instanceof Error ? e.message : "Could not reload note."); }
    finally { setBusy(false); }
  }
  async function archive() {
    if (!note || submitting.current) return;
    submitting.current = true;
    setBusy(true);
    setError("");
    try {
      await noteAPI(`notes/${note.id}/archive`, { version: note.version, archived: !note.archived });
      onSaved(note.archived ? "Note restored." : "Note archived. You can restore it from Archived notes.");
    } catch (e) { setError(e instanceof Error ? e.message : "Could not update note."); }
    finally { setBusy(false); submitting.current = false; }
  }
  return <Dialog open onOpenChange={value => { if (!value && !busy) onClose(); }}>
    <DialogContent className="max-h-[94svh] overflow-y-auto p-0 sm:max-w-5xl">
      <DialogHeader className={editing ? "border-b px-6 py-5 sm:px-8" : "mx-auto w-full max-w-3xl px-6 pb-4 pt-10 sm:px-8 sm:pt-14"}>
        <DialogTitle className={editing ? "text-xl" : "pr-8 text-3xl font-bold leading-tight tracking-tight sm:text-4xl"}>
          {editing ? note ? "Edit note" : "New note" : note?.title}
        </DialogTitle>
        <DialogDescription>{editing ? "Write and format a note shared with your backoffice team." : "Shared with your backoffice team."}</DialogDescription>
      </DialogHeader>
      {error && <Alert variant="destructive" className="mx-6 w-auto sm:mx-8"><AlertDescription>
        {error}
        {note && <Button type="button" variant="outline" size="sm" className="mt-2" disabled={busy} onClick={reload}>Discard edits and reload</Button>}
      </AlertDescription></Alert>}
      {editing ? <form className="space-y-5 px-6 py-6 sm:px-8" onSubmit={async event => {
        event.preventDefault();
        if (submitting.current) return;
        if (scope === "contact" && !form.record_id) { setError("Choose a lead or client to link this note."); return; }
        const plainBody = form.body.replace(/<[^>]+>/g, "").replace(/&nbsp;/gi, " ").trim();
        if (!plainBody) { setError("Write something in the note before saving."); return; }
        if (form.body.length > 15000) { setError("Keep the formatted note under 15,000 characters."); return; }
        submitting.current = true;
        setBusy(true);
        setError("");
        try {
          await noteAPI(note ? `notes/${note.id}` : "notes", form);
          onSaved(note ? "Note updated." : "Note created.");
        } catch (e) { setError(e instanceof Error ? e.message : "Could not save note."); }
        finally { setBusy(false); submitting.current = false; }
      }}>
        <div className="space-y-2">
          <Label htmlFor="note-title">Title</Label>
          <Input id="note-title" required maxLength={200} value={form.title} disabled={busy}
            className="h-auto border-0 bg-transparent px-0 text-2xl font-semibold shadow-none focus-visible:ring-0 sm:text-3xl"
            onChange={event => setForm({ ...form, title: event.target.value })} placeholder="What is this note about?" />
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor="note-type">Note type</Label>
            <Select value={form.note_type} disabled={busy} onValueChange={value => setForm({ ...form, note_type: value as Note["note_type"] })}>
              <SelectTrigger id="note-type"><SelectValue /></SelectTrigger>
              <SelectContent>{noteTypes.map(type => <SelectItem key={type.value} value={type.value}>{type.label}</SelectItem>)}</SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <Label htmlFor="note-scope">Related to</Label>
            <Select value={scope} disabled={busy} onValueChange={value => {
              setScope(value);
              if (value === "company") { setContact(null); setForm({ ...form, record_id: "" }); }
            }}>
              <SelectTrigger id="note-scope"><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value="company">Internal company note</SelectItem>
                <SelectItem value="contact">Lead or client</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
        {scope === "contact" && <div className="space-y-2">
          <Label>Lead or client</Label>
          <ContactPicker value={contact} disabled={busy} onChange={selected => {
            setContact(selected); setForm({ ...form, record_id: selected.id });
          }} />
        </div>}
        <div className="space-y-2">
          <Label>Note</Label>
          <RichTextEditor value={form.body} disabled={busy} onChange={body => setForm(current => ({ ...current, body }))} />
          <p className="text-right text-xs text-muted-foreground">{form.body.length.toLocaleString()} / 15,000</p>
        </div>
        <DialogFooter>
          <Button type="button" variant="outline" disabled={busy} onClick={() => {
            if (note) { applyNote(note); setEditing(false); setError(""); } else onClose();
          }}>Cancel</Button>
          <Button disabled={busy}>{busy && <Loader2 className="animate-spin" />}{note ? "Save changes" : "Create note"}</Button>
        </DialogFooter>
      </form> : note && <div className="mx-auto w-full max-w-3xl space-y-7 px-6 pb-10 sm:px-8 sm:pb-14">
        <div className="flex flex-wrap items-center gap-2 border-b pb-6">
          <Badge variant="secondary">{noteTypes.find(type => type.value === note.note_type)?.label}</Badge>
          {note.archived && <Badge variant="outline">Archived</Badge>}
          {note.record_id ? <Link href={recordHref(note.record_kind, note.record_id)} className="text-sm text-primary hover:underline">{note.record_name}</Link>
            : <span className="text-sm text-muted-foreground">Internal company note</span>}
        </div>
        <RichTextReader value={note.body} className="min-h-56" />
        <div className="grid gap-2 border-t pt-5 text-xs text-muted-foreground sm:grid-cols-2">
          <p className="flex items-center gap-2"><CalendarDays className="size-3.5" />Created {new Date(note.created_at).toLocaleString()}</p>
          <p className="flex items-center gap-2 sm:justify-end"><UserRound className="size-3.5" />{note.author_name}</p>
          <p className="flex items-center gap-2"><CalendarDays className="size-3.5" />Updated {new Date(note.updated_at).toLocaleString()}</p>
          <p className="flex items-center gap-2 sm:justify-end"><UserRound className="size-3.5" />{note.editor_name}</p>
        </div>
        <DialogFooter className="gap-2 sm:justify-between">
          <Button type="button" variant="outline" disabled={busy} onClick={archive}>
            {busy ? <Loader2 className="animate-spin" /> : note.archived ? <RotateCcw /> : <Archive />}
            {note.archived ? "Restore note" : "Archive note"}
          </Button>
          <div className="flex gap-2">
            <Button type="button" variant="outline" disabled={busy} onClick={onClose}>Close</Button>
            {!note.archived && <Button disabled={busy} onClick={() => setEditing(true)}><Pencil />Edit note</Button>}
          </div>
        </DialogFooter>
      </div>}
    </DialogContent>
  </Dialog>;
}
