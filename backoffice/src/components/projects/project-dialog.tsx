"use client";
import { useEffect, useState } from "react";
import { Loader2 } from "lucide-react";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { ContactPicker, type BillToContact } from "@/components/documents/contact-picker";
import {
  projectInput,
  projectStatuses,
  saveProject,
  type Project,
  type ProjectInput,
} from "@/lib/projects";

const blank: ProjectInput = {
  name: "",
  description: "",
  record_id: "",
  status: "planned",
  start_date: "",
  due_date: "",
  version: 0,
};

export function ProjectDialog({
  project,
  open,
  onOpenChange,
  onSaved,
}: {
  project?: Project;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSaved: (id: string) => void;
}) {
  const [form, setForm] = useState<ProjectInput>(blank);
  const [contact, setContact] = useState<BillToContact | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!open) return;
    setForm(project ? projectInput(project) : blank);
    setContact(
      project?.record_id
        ? {
            id: project.record_id,
            name: project.record_name,
            company: "",
            email: "",
            phone: "",
          }
        : null,
    );
    setError("");
  }, [open, project]);

  async function submit(event: React.FormEvent) {
    event.preventDefault();
    setBusy(true);
    setError("");
    try {
      const result = await saveProject(project?.id, form);
      onSaved(result.id);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not save the project");
    } finally {
      setBusy(false);
    }
  }

  return (
    <Dialog open={open} onOpenChange={(value) => !busy && onOpenChange(value)}>
      <DialogContent className="max-h-[90svh] overflow-y-auto sm:max-w-xl">
        <DialogHeader>
          <DialogTitle>{project ? "Edit project" : "New project"}</DialogTitle>
          <DialogDescription>
            Leave the client empty for internal work. Progress is tracked through the
            project&apos;s tasks.
          </DialogDescription>
        </DialogHeader>
        <form className="space-y-4" onSubmit={submit}>
          <div className="space-y-2">
            <Label htmlFor="project-name">Name</Label>
            <Input
              id="project-name"
              required
              maxLength={200}
              disabled={busy}
              value={form.name}
              onChange={(event) => setForm({ ...form, name: event.target.value })}
              placeholder="Vantellis website rebuild"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="project-description">Description</Label>
            <Textarea
              id="project-description"
              maxLength={5000}
              disabled={busy}
              value={form.description}
              onChange={(event) =>
                setForm({ ...form, description: event.target.value })
              }
              placeholder="Scope, deliverables and anything the team should know."
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="project-status">Status</Label>
              <Select
                value={form.status}
                disabled={busy}
                onValueChange={(status) =>
                  setForm({ ...form, status: status as ProjectInput["status"] })
                }
              >
                <SelectTrigger id="project-status">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {projectStatuses.map((item) => (
                    <SelectItem key={item.value} value={item.value}>
                      {item.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="project-due">Due date</Label>
              <Input
                id="project-due"
                type="date"
                disabled={busy}
                value={form.due_date}
                onChange={(event) =>
                  setForm({ ...form, due_date: event.target.value })
                }
              />
            </div>
          </div>
          <div className="space-y-2">
            <Label htmlFor="project-start">Start date</Label>
            <Input
              id="project-start"
              type="date"
              disabled={busy}
              value={form.start_date}
              onChange={(event) =>
                setForm({ ...form, start_date: event.target.value })
              }
            />
          </div>
          <div className="space-y-2">
            <Label>Client</Label>
            <ContactPicker
              value={contact}
              disabled={busy}
              onChange={(option) => {
                setContact(option);
                setForm({ ...form, record_id: option.id });
              }}
            />
            {contact ? (
              <Button
                type="button"
                variant="ghost"
                size="sm"
                disabled={busy}
                onClick={() => {
                  setContact(null);
                  setForm({ ...form, record_id: "" });
                }}
              >
                Make this an internal project
              </Button>
            ) : (
              <p className="text-xs text-muted-foreground">
                No client linked — this is an internal project.
              </p>
            )}
          </div>
          {error && (
            <Alert variant="destructive">
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          )}
          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              disabled={busy}
              onClick={() => onOpenChange(false)}
            >
              Cancel
            </Button>
            <Button disabled={busy}>
              {busy && <Loader2 className="animate-spin" />}
              {project ? "Save changes" : "Create project"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
