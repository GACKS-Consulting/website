"use client";
import { useState } from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  ExternalLink,
  Loader2,
  Pencil,
  UserCheck,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectTrigger,
  SelectContent,
  SelectItem,
  SelectValue,
} from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Separator } from "@/components/ui/separator";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";
import {
  crmAPI,
  money,
  displayDate,
  stageDot,
  stageLabel,
  type CRMDetail,
} from "@/lib/crm";

export function RecordDetail({
  detail,
  onEdit,
  onChanged,
  onConverted,
}: {
  detail: CRMDetail;
  onEdit: () => void;
  onChanged: () => void;
  onConverted: (id: string) => void;
}) {
  const { record, activities } = detail;
  const [activity, setActivity] = useState("note");
  const [busy, setBusy] = useState(false),
    [error, setError] = useState(""),
    [confirm, setConfirm] = useState(false);
  const won = record.kind === "lead" && record.stage === "won";
  return (
    <div className="space-y-5">
      {error && (
        <Alert variant="destructive">
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}
      <div className="flex flex-wrap items-center gap-2">
        <Badge variant={record.stage === "lost" ? "destructive" : "secondary"}>
          <span
            aria-hidden="true"
            className={`mr-1.5 size-2 shrink-0 rounded-full ${stageDot(record.stage)}`}
          />
          {record.kind === "client" ? "Client" : stageLabel(record.stage)}
        </Badge>
        <Badge variant="outline">{record.source || "No source"}</Badge>
        <span className="ml-auto text-sm font-medium">{money(record)}</span>
      </div>
      <div className="flex flex-wrap gap-2">
        {!won && (
          <Button size="sm" variant="outline" onClick={onEdit}>
            <Pencil />
            Edit {record.kind}
          </Button>
        )}
        {record.kind === "lead" && !["won", "lost"].includes(record.stage) && (
          <Button size="sm" onClick={() => setConfirm(true)}>
            <UserCheck />
            Convert to client
          </Button>
        )}
        {record.client_id && (
          <Button size="sm" asChild>
            <Link href={`/dashboard/crm/clients?record=${record.client_id}`}>
              View client
              <ArrowUpRight />
            </Link>
          </Button>
        )}
        {record.origin_lead_id && (
          <Button size="sm" variant="outline" asChild>
            <Link href={`/dashboard/crm/leads?record=${record.origin_lead_id}`}>
              Original lead
              <ArrowUpRight />
            </Link>
          </Button>
        )}
      </div>
      {record.stage === "lost" && (
        <Alert>
          <AlertDescription>
            <strong>Failed: </strong>
            {record.lost_reason}. Edit the stage to reopen this lead.
          </AlertDescription>
        </Alert>
      )}
      <Tabs defaultValue="overview">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="overview">Details</TabsTrigger>
          <TabsTrigger value="history">Activity & history</TabsTrigger>
        </TabsList>
        <TabsContent value="overview" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Contact & opportunity</CardTitle>
            </CardHeader>
            <CardContent>
              <dl className="grid grid-cols-2 gap-4 text-sm">
                {[
                  ["Company", record.company],
                  ["WhatsApp / phone", record.phone],
                  ["Email", record.email],
                  ["Ad campaign", record.campaign],
                  ["Service / interest", record.interest],
                  ["Next follow-up", displayDate(record.next_follow_up)],
                  ["Created", new Date(record.created_at).toLocaleDateString()],
                ].map(([label, value]) => (
                  <div key={label} className="min-w-0">
                    <dt className="text-xs text-muted-foreground">{label}</dt>
                    <dd className="mt-1 break-words">{value || "—"}</dd>
                  </div>
                ))}
              </dl>
            </CardContent>
          </Card>
          {record.notes && (
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Brief / notes</CardTitle>
              </CardHeader>
              <CardContent className="whitespace-pre-wrap break-words text-sm">
                {record.notes}
              </CardContent>
            </Card>
          )}
        </TabsContent>
        <TabsContent value="history" className="space-y-5">
          <Card><CardContent className="pt-6">
          <form
            className="space-y-3"
            onSubmit={async (event) => {
              event.preventDefault();
              const form = event.currentTarget;
              const data = new FormData(form);
              setBusy(true);
              setError("");
              try {
                await crmAPI(`/${record.id}/activities`, {
                  kind: activity,
                  body: String(data.get("body")),
                  link: String(data.get("link") || ""),
                });
                form.reset();
                onChanged();
              } catch (error) {
                setError(
                  error instanceof Error
                    ? error.message
                    : "Could not log activity",
                );
              } finally {
                setBusy(false);
              }
            }}
          >
            <Label htmlFor="activity-type">Log an activity</Label>
            <Select
              value={activity}
              onValueChange={setActivity}
              disabled={busy}
            >
              <SelectTrigger id="activity-type">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {[
                  ["note", "Note"],
                  ["whatsapp", "WhatsApp conversation"],
                  ["call", "Call"],
                  ["proposal", "Proposal"],
                ].map(([value, label]) => (
                  <SelectItem key={value} value={value}>
                    {label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Label htmlFor="activity-body">What happened?</Label>
            <Textarea
              id="activity-body"
              name="body"
              required
              maxLength={5000}
              disabled={busy}
              placeholder="Summarise the conversation, call outcome or proposal…"
            />
            <Label htmlFor="activity-link">Related link (optional)</Label>
            <Input
              id="activity-link"
              name="link"
              type="url"
              maxLength={2000}
              disabled={busy}
              placeholder="https://…"
            />
            <Button size="sm" disabled={busy}>
              {busy && <Loader2 className="animate-spin" />}Save activity
            </Button>
          </form>
          </CardContent></Card>
          <p className="text-xs text-muted-foreground">
            Latest 500 entries
            {record.origin_lead_id
              ? " · includes the original lead’s history"
              : ""}
          </p>
          {activities.map((item, index) => (
            <div key={item.id} className="space-y-3">
              <article className="space-y-2">
                <div className="flex flex-wrap items-center gap-2">
                  <Badge variant="outline" className="capitalize">
                    {item.kind}
                  </Badge>
                  <span className="text-xs text-muted-foreground">
                    {new Date(item.created_at).toLocaleString()}
                  </span>
                </div>
                <p className="whitespace-pre-wrap break-words text-sm">
                  {item.body}
                </p>
                {item.link && (
                  <Button
                    asChild
                    variant="link"
                    size="sm"
                    className="h-auto px-0"
                  >
                    <a
                      href={item.link}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Open related link
                      <ExternalLink />
                    </a>
                  </Button>
                )}
                <p className="text-xs text-muted-foreground">{item.actor}</p>
              </article>
              {index < activities.length - 1 && <Separator />}
            </div>
          ))}
        </TabsContent>
      </Tabs>
      <Dialog
        open={confirm}
        onOpenChange={(open) => {
          if (!busy) setConfirm(open);
        }}
      >
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Convert {record.name} to a client?</DialogTitle>
            <DialogDescription>
              This marks the lead as won, creates a linked client, and keeps all
              conversation and proposal history.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button
              variant="outline"
              disabled={busy}
              onClick={() => setConfirm(false)}
            >
              Cancel
            </Button>
            <Button
              disabled={busy}
              onClick={async () => {
                setBusy(true);
                setError("");
                try {
                  const result = await crmAPI<{ id: string }>(
                    `/${record.id}/convert`,
                    {},
                  );
                  setConfirm(false);
                  onConverted(result.id);
                } catch (error) {
                  setError(
                    error instanceof Error
                      ? error.message
                      : "Conversion failed",
                  );
                  setConfirm(false);
                } finally {
                  setBusy(false);
                }
              }}
            >
              {busy && <Loader2 className="animate-spin" />}Confirm conversion
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
