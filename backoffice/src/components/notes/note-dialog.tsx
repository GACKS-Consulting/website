"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { Archive, Loader2, Pencil, RotateCcw } from "lucide-react";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { ContactPicker, type BillToContact } from "@/components/documents/contact-picker";
import { noteAPI, noteInput, noteTypes, type Note, type NoteInput } from "@/lib/notes";
import { recordHref } from "@/lib/tasks";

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
    <DialogContent className="max-h-[90svh] overflow-y-auto sm:max-w-2xl">
      <DialogHeader>
        <DialogTitle>{editing ? note ? "Edit note" : "New note" : note?.title}</DialogTitle>
        <DialogDescription>Shared with your backoffice team.</DialogDescription>
      </DialogHeader>
      {error && <Alert variant="destructive"><AlertDescription>
        {error}
        {note && <Button type="button" variant="outline" size="sm" className="mt-2" disabled={busy} onClick={reload}>
          Discard edits and reload
        </Button>}
      </AlertDescription></Alert>}
      {editing ? <form className="space-y-4" onSubmit={async event => {
        event.preventDefault();
        if (submitting.current) return;
        if (scope === "contact" && !form.record_id) { setError("Choose a lead or client to link this note."); return; }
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
            onChange={e => setForm({ ...form, title: e.target.value })} placeholder="What is this note about?" />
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
          <Label htmlFor="note-body">Note</Label>
          <Textarea id="note-body" required maxLength={15000} rows={12} className="min-h-64" value={form.body}
            disabled={busy} onChange={e => setForm({ ...form, body: e.target.value })}
            placeholder="Capture the context, discussion, or decision…" />
          <p className="text-right text-xs text-muted-foreground">{form.body.length.toLocaleString()} / 15,000</p>
        </div>
        <DialogFooter>
          <Button type="button" variant="outline" disabled={busy} onClick={() => {
            if (note) { applyNote(note); setEditing(false); setError(""); } else onClose();
          }}>Cancel</Button>
          <Button disabled={busy}>{busy && <Loader2 className="animate-spin" />}{note ? "Save changes" : "Create note"}</Button>
        </DialogFooter>
      </form> : note && <div className="space-y-5">
        <div className="flex flex-wrap items-center gap-2">
          <Badge variant="secondary">{noteTypes.find(type => type.value === note.note_type)?.label}</Badge>
          {note.archived && <Badge variant="outline">Archived</Badge>}
          {note.record_id ? <Link href={recordHref(note.record_kind, note.record_id)} className="text-sm text-primary hover:underline">
            {note.record_name}
          </Link> : <span className="text-sm text-muted-foreground">Internal company note</span>}
        </div>
        <div className="whitespace-pre-wrap break-words rounded-lg border bg-muted/20 p-4 text-sm leading-relaxed">{note.body}</div>
        <div className="space-y-1 text-xs text-muted-foreground">
          <p>Created {new Date(note.created_at).toLocaleString()} by {note.author_name}</p>
          <p>Updated {new Date(note.updated_at).toLocaleString()} by {note.editor_name}</p>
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
