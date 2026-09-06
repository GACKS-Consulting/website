"use client";
import { useState } from "react";
import { Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectTrigger,
  SelectContent,
  SelectItem,
  SelectValue,
} from "@/components/ui/select";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { crmAPI, stages, type CRMKind, type CRMRecord } from "@/lib/crm";

export function RecordForm({
  kind,
  record,
  onSaved,
  onCancel,
}: {
  kind: CRMKind;
  record?: CRMRecord;
  onSaved: (id: string) => void;
  onCancel: () => void;
}) {
  const [stage, setStage] = useState(
    record?.stage || (kind === "client" ? "won" : "new"),
  );
  const [currency, setCurrency] = useState(record?.currency || "MUR");
  const [busy, setBusy] = useState(false),
    [error, setError] = useState("");
  const prefix = record?.id || "new-record";
  const textField = (
    name: string,
    label: string,
    value: string,
    options: {
      type?: string;
      required?: boolean;
      maxLength?: number;
      placeholder?: string;
    } = {},
  ) => (
    <div className="space-y-2">
      <Label htmlFor={`${prefix}-${name}`}>{label}</Label>
      <Input
        id={`${prefix}-${name}`}
        name={name}
        defaultValue={value}
        disabled={busy}
        {...options}
      />
    </div>
  );
  return (
    <form
      className="space-y-5"
      onSubmit={async (event) => {
        event.preventDefault();
        const form = new FormData(event.currentTarget);
        setBusy(true);
        setError("");
        const field = (name: string) => String(form.get(name) || "").trim();
        try {
          const value = field("value");
          if (!/^\d*(\.\d{1,2})?$/.test(value))
            throw Error("Use a value with at most two decimal places.");
          const result = await crmAPI<{ id: string }>(
            record ? `/${record.id}` : "",
            {
              kind,
              name: field("name"),
              company: field("company"),
              phone: field("phone"),
              email: field("email"),
              source: field("source"),
              campaign: field("campaign"),
              interest: field("interest"),
              value_minor: Math.round(Number(value || 0) * 100),
              currency,
              stage,
              lost_reason: field("lost_reason"),
              next_follow_up: field("next_follow_up"),
              notes: field("notes"),
              version: record?.version || 0,
            },
          );
          onSaved(result.id);
        } catch (error) {
          setError(
            error instanceof Error ? error.message : "Could not save record",
          );
          setBusy(false);
        }
      }}
    >
      {error && (
        <Alert variant="destructive">
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}
      <div className="grid gap-4 sm:grid-cols-2">
        {textField("name", "Contact name", record?.name || "", {
          required: true,
          maxLength: 160,
        })}
        {textField("company", "Company", record?.company || "", {
          maxLength: 160,
        })}
        {textField("phone", "WhatsApp / phone", record?.phone || "", {
          type: "tel",
          maxLength: 40,
          placeholder: "+230 …",
        })}
        {textField("email", "Email", record?.email || "", {
          type: "email",
          maxLength: 254,
        })}
        {textField("source", "Source / channel", record?.source ?? "WhatsApp", {
          maxLength: 100,
          placeholder: "Meta ads → WhatsApp",
        })}
        {textField("campaign", "Ad campaign", record?.campaign || "", {
          maxLength: 200,
        })}
        {textField("interest", "Service / interest", record?.interest || "", {
          maxLength: 200,
          placeholder: "Website, branding, software…",
        })}
        {textField(
          "next_follow_up",
          "Next follow-up",
          record?.next_follow_up?.slice(0, 10) || "",
          { type: "date" },
        )}
        {textField(
          "value",
          "Estimated value",
          record ? String(record.value_minor / 100) : "",
          { type: "text", placeholder: "0.00" },
        )}
        <div className="space-y-2">
          <Label htmlFor={`${prefix}-currency`}>Currency</Label>
          <Select value={currency} onValueChange={setCurrency} disabled={busy}>
            <SelectTrigger id={`${prefix}-currency`}>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {["MUR", "USD", "EUR", "GBP", "AED"].map((value) => (
                <SelectItem value={value} key={value}>
                  {value}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        {kind === "lead" && (
          <div className="space-y-2 sm:col-span-2">
            <Label htmlFor={`${prefix}-stage`}>Pipeline stage</Label>
            <Select value={stage} onValueChange={setStage} disabled={busy}>
              <SelectTrigger id={`${prefix}-stage`}>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {stages
                  .filter((item) => item.value !== "won")
                  .map((item) => (
                    <SelectItem value={item.value} key={item.value}>
                      {item.label}
                    </SelectItem>
                  ))}
              </SelectContent>
            </Select>
          </div>
        )}
      </div>
      {stage === "lost" && (
        <div className="space-y-2">
          <Label htmlFor={`${prefix}-reason`}>Why did this lead fail?</Label>
          <Textarea
            id={`${prefix}-reason`}
            name="lost_reason"
            required
            maxLength={1000}
            defaultValue={record?.lost_reason || ""}
            disabled={busy}
            placeholder="Budget, timing, no response…"
          />
        </div>
      )}
      <div className="space-y-2">
        <Label htmlFor={`${prefix}-notes`}>Brief / notes</Label>
        <Textarea
          id={`${prefix}-notes`}
          name="notes"
          maxLength={5000}
          defaultValue={record?.notes || ""}
          disabled={busy}
          placeholder="What do they need? What was discussed?"
        />
      </div>
      <p className="text-xs text-muted-foreground">
        Add at least a phone number or email. Saving records does not send
        messages.
      </p>
      <div className="flex justify-end gap-2">
        <Button
          type="button"
          variant="outline"
          onClick={onCancel}
          disabled={busy}
        >
          Cancel
        </Button>
        <Button disabled={busy}>
          {busy && <Loader2 className="animate-spin" />}
          {record ? "Save changes" : `Create ${kind}`}
        </Button>
      </div>
    </form>
  );
}
