"use client";

import { useState, type FormEvent, type ReactNode } from "react";
import { buttonClass, cx } from "./ui";

// The enquiry form shared by the "Start a project" dialog and the /contact
// page. It posts to /api/contact, which forwards to the Leads sheet.

export const budgets = [
  "Under Rs 25,000",
  "Rs 25,000 – 100,000",
  "Rs 100,000 – 500,000",
  "Over Rs 500,000",
  "Not sure yet",
];

export type LeadSource = "start-project-dialog" | "contact-page";

export const fieldClass =
  "h-11 w-full rounded-lg border border-line-strong bg-surface px-3 text-[15px] text-fg placeholder:text-faint transition-colors duration-150 focus:border-brand focus:outline-none";

export function ProjectForm({
  serviceLabel,
  serviceId,
  source,
  onSent,
  secondaryAction,
  submitLabel = "Send",
  className,
}: {
  /** Human label stored in the sheet, e.g. "Website". */
  serviceLabel: string;
  serviceId: string;
  source: LeadSource;
  /** Called with the sender's first name once the lead is stored. */
  onSent: (firstName: string) => void;
  /** Shown left of the submit button, e.g. a Back link. */
  secondaryAction?: ReactNode;
  submitLabel?: string;
  className?: string;
}) {
  const [status, setStatus] = useState<"idle" | "sending" | "error">("idle");
  const [error, setError] = useState("");

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const contact = String(data.get("contact") ?? "").trim();
    const fullName = String(data.get("fullName") ?? "").trim();
    const organisation = String(data.get("organisation") ?? "").trim();
    const message = String(data.get("message") ?? "").trim();
    const isEmail = contact.includes("@");

    setStatus("sending");
    setError("");
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName,
          email: isEmail ? contact : "",
          phone: isEmail ? "" : contact,
          service: serviceLabel,
          budget: String(data.get("budget") ?? ""),
          message: [organisation && `Company: ${organisation}`, message].filter(Boolean).join("\n\n"),
          source,
          company: String(data.get("company") ?? ""), // honeypot
        }),
      });
      const result = await response.json().catch(() => ({}));
      if (!response.ok || !result.ok) {
        setStatus("error");
        setError(
          result.error === "validation_failed"
            ? "Please add your name and a phone number or email address."
            : "Something went wrong. Please try again, or message us on WhatsApp.",
        );
        return;
      }
      setStatus("idle");
      onSent(fullName.split(" ")[0] || fullName);
    } catch {
      setStatus("error");
      setError("We couldn't send that. Check your connection, or message us on WhatsApp.");
    }
  }

  return (
    <form onSubmit={submit} className={cx("grid gap-4", className)} noValidate>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="grid gap-1.5 text-sm text-muted">
          Your name
          <input name="fullName" required autoComplete="name" className={fieldClass} />
        </label>
        <label className="grid gap-1.5 text-sm text-muted">
          Phone or email
          <input name="contact" required autoComplete="email" className={fieldClass} placeholder="5xxx xxxx or you@company.mu" />
        </label>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="grid gap-1.5 text-sm text-muted">
          Company <span className="sr-only">(optional)</span>
          <input name="organisation" autoComplete="organization" className={fieldClass} placeholder="Optional" />
        </label>
        <label className="grid gap-1.5 text-sm text-muted">
          Budget
          <select name="budget" defaultValue="" className={fieldClass}>
            <option value="">Optional</option>
            {budgets.map((b) => (
              <option key={b}>{b}</option>
            ))}
          </select>
        </label>
      </div>
      <label className="grid gap-1.5 text-sm text-muted">
        Tell us a little about it
        <textarea name="message" rows={4} className={cx(fieldClass, "h-auto py-2.5")} placeholder="Optional" />
      </label>
      {/* Honeypot: hidden from people, tempting to bots. */}
      <input name="company" tabIndex={-1} autoComplete="off" aria-hidden className="absolute -left-[9999px] size-px opacity-0" />

      {error ? (
        <p role="alert" className="text-sm text-[#e5484d]">
          {error}
        </p>
      ) : null}

      <div className={cx("flex flex-wrap items-center gap-3 pt-2", secondaryAction ? "justify-between" : "justify-end")}>
        {secondaryAction}
        <button
          type="submit"
          disabled={status === "sending"}
          data-analytics-label={`lead_submit:${source}:${serviceId}`}
          className={buttonClass("primary", "lg")}
        >
          {status === "sending" ? "Sending…" : submitLabel}
        </button>
      </div>
    </form>
  );
}
