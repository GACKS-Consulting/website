"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type FormEvent,
  type ReactNode,
} from "react";
import { whatsappUrl } from "@/lib/site";
import { buttonClass, cx, type ButtonSize, type ButtonVariant } from "./ui";

// One entry point, two ways to reach us (plan §6). Any component can open the
// dialog with a pre-selected service; without JavaScript the trigger is a
// plain link to /contact?service=…

export const serviceOptions = [
  { id: "websites", label: "Website", whatsapp: "Hi GACKS, I'd like a website for my business." },
  { id: "asteli", label: "Asteli", whatsapp: "Hi GACKS, I'm interested in Asteli for my shop." },
  { id: "reservli", label: "Reservli", whatsapp: "Hi GACKS, I'd like to hear about Reservli for my business." },
  { id: "custom", label: "Custom software", whatsapp: "Hi GACKS, I'd like to discuss a custom software project." },
  { id: "design", label: "Design", whatsapp: "Hi GACKS, I'd like help with branding and design." },
  { id: "unsure", label: "Not sure yet", whatsapp: "Hi GACKS, I'd like to discuss a project." },
] as const;

export type ServiceId = (typeof serviceOptions)[number]["id"];

type Step = "choose" | "form" | "done";

type OpenOptions = { service?: ServiceId; step?: "choose" | "form" };

const Ctx = createContext<((options?: OpenOptions) => void) | null>(null);

export function useStartProject() {
  return useContext(Ctx);
}

const budgets = [
  "Under Rs 25,000",
  "Rs 25,000 – 100,000",
  "Rs 100,000 – 500,000",
  "Over Rs 500,000",
  "Not sure yet",
];

export function StartProjectProvider({ children }: { children: ReactNode }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [service, setService] = useState<ServiceId>("unsure");
  const [step, setStep] = useState<Step>("choose");
  const [status, setStatus] = useState<"idle" | "sending" | "error">("idle");
  const [error, setError] = useState("");
  const [name, setName] = useState("");

  const open = useCallback((options?: OpenOptions) => {
    setService(options?.service ?? "unsure");
    setStep(options?.step ?? "choose");
    setStatus("idle");
    setError("");
    dialogRef.current?.showModal();
  }, []);

  const close = () => dialogRef.current?.close();

  // Lock page scroll while the dialog is open.
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    const sync = () => {
      document.documentElement.style.overflow = dialog.open ? "hidden" : "";
    };
    const observer = new MutationObserver(sync);
    observer.observe(dialog, { attributes: true, attributeFilter: ["open"] });
    return () => observer.disconnect();
  }, []);

  const selected = serviceOptions.find((s) => s.id === service)!;
  const formFirst = service === "custom";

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
          service: selected.label,
          budget: String(data.get("budget") ?? ""),
          message: [organisation && `Company: ${organisation}`, message]
            .filter(Boolean)
            .join("\n\n"),
          source: "start-project-dialog",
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
      setName(fullName.split(" ")[0] || fullName);
      setStatus("idle");
      setStep("done");
    } catch {
      setStatus("error");
      setError("We couldn't send that. Check your connection, or message us on WhatsApp.");
    }
  }

  const whatsappCard = (
    <a
      href={whatsappUrl(selected.whatsapp)}
      target="_blank"
      rel="noopener noreferrer"
      data-analytics-label={`start_project_choice:whatsapp:${service}`}
      className="group flex flex-col rounded-[12px] bg-surface p-5 text-left ring-1 ring-line transition-[background-color,box-shadow] duration-150 hover:bg-surface-2 hover:ring-line-strong"
    >
      <span className="flex items-center gap-2 text-[15px] font-semibold text-fg">
        <WhatsAppIcon className="size-4 text-[#25D366]" />
        WhatsApp
      </span>
      <span className="mt-2 text-sm leading-relaxed text-muted">
        Fastest. We usually reply within working hours.
      </span>
      <span className="mt-4 text-sm font-medium text-fg">
        Message us <span aria-hidden>→</span>
      </span>
    </a>
  );

  const formCard = (
    <button
      type="button"
      onClick={() => setStep("form")}
      data-analytics-label={`start_project_choice:form:${service}`}
      className="group flex flex-col rounded-[12px] bg-surface p-5 text-left ring-1 ring-line transition-[background-color,box-shadow] duration-150 hover:bg-surface-2 hover:ring-line-strong"
    >
      <span className="flex items-center gap-2 text-[15px] font-semibold text-fg">
        <FormIcon className="size-4 text-brand-text" />
        Fill in a short form
        {formFirst ? (
          <span className="text-xs font-normal text-brand-text">
            Recommended
          </span>
        ) : null}
      </span>
      <span className="mt-2 text-sm leading-relaxed text-muted">
        Best for detailed or larger projects. We reply within one working day.
      </span>
      <span className="mt-4 text-sm font-medium text-fg">
        Start the form <span aria-hidden>→</span>
      </span>
    </button>
  );

  const field =
    "h-11 w-full rounded-lg border border-line-strong bg-surface px-3 text-[15px] text-fg placeholder:text-faint focus:border-brand focus:outline-none";

  return (
    <Ctx.Provider value={open}>
      {children}
      <dialog
        ref={dialogRef}
        aria-labelledby="start-project-title"
        onClick={(e) => {
          if (e.target === dialogRef.current) close();
        }}
        className="fixed inset-x-0 bottom-0 m-0 mt-auto max-h-[92dvh] w-full max-w-none overflow-y-auto rounded-t-2xl border border-line-strong bg-canvas p-0 text-fg backdrop:bg-black/60 backdrop:backdrop-blur-sm sm:inset-0 sm:m-auto sm:max-w-[600px] sm:rounded-2xl"
      >
        <div className="p-6 sm:p-8">
          <div className="flex items-start justify-between gap-4">
            <div>
              <h2 id="start-project-title" className="text-2xl font-semibold tracking-[-0.02em]">
                {step === "done" ? "Message sent" : "Start a project"}
              </h2>
              {step === "choose" ? (
                <p className="mt-1 text-sm text-muted">How would you like to reach us?</p>
              ) : null}
            </div>
            <button
              type="button"
              onClick={close}
              aria-label="Close"
              className="-mt-1 -mr-2 grid size-9 place-items-center rounded-lg text-muted hover:bg-surface-2 hover:text-fg"
            >
              <svg viewBox="0 0 16 16" className="size-4" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden>
                <path d="M3 3l10 10M13 3L3 13" />
              </svg>
            </button>
          </div>

          {step !== "done" ? (
            <fieldset className="mt-6">
              <legend className="text-sm text-muted">What do you need?</legend>
              <div className="mt-3 flex flex-wrap gap-2">
                {serviceOptions.map((option) => (
                  <button
                    key={option.id}
                    type="button"
                    aria-pressed={service === option.id}
                    onClick={() => setService(option.id)}
                    className={cx(
                      "h-8 rounded-md border px-3 text-[13px] transition-colors duration-150",
                      service === option.id
                        ? "border-fg bg-fg text-canvas"
                        : "border-line-strong text-muted hover:text-fg",
                    )}
                  >
                    {option.label}
                  </button>
                ))}
              </div>
            </fieldset>
          ) : null}

          {step === "choose" ? (
            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              {formFirst ? (
                <>
                  {formCard}
                  {whatsappCard}
                </>
              ) : (
                <>
                  {whatsappCard}
                  {formCard}
                </>
              )}
            </div>
          ) : null}

          {step === "form" ? (
            <form onSubmit={submit} className="mt-6 grid gap-4" noValidate>
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="grid gap-1.5 text-sm text-muted">
                  Your name
                  <input name="fullName" required autoComplete="name" className={field} />
                </label>
                <label className="grid gap-1.5 text-sm text-muted">
                  Phone or email
                  <input name="contact" required autoComplete="email" className={field} placeholder="5xxx xxxx or you@company.mu" />
                </label>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="grid gap-1.5 text-sm text-muted">
                  Company <span className="sr-only">(optional)</span>
                  <input name="organisation" autoComplete="organization" className={field} placeholder="Optional" />
                </label>
                <label className="grid gap-1.5 text-sm text-muted">
                  Budget
                  <select name="budget" defaultValue="" className={field}>
                    <option value="">Optional</option>
                    {budgets.map((b) => (
                      <option key={b}>{b}</option>
                    ))}
                  </select>
                </label>
              </div>
              <label className="grid gap-1.5 text-sm text-muted">
                Tell us a little about it
                <textarea name="message" rows={4} className={cx(field, "h-auto py-2.5")} placeholder="Optional" />
              </label>
              {/* Honeypot: hidden from people, tempting to bots. */}
              <input name="company" tabIndex={-1} autoComplete="off" aria-hidden className="absolute -left-[9999px] size-px opacity-0" />

              {error ? (
                <p role="alert" className="text-sm text-[#ff6b6b]">
                  {error}
                </p>
              ) : null}

              <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                <button type="button" onClick={() => setStep("choose")} className="text-sm text-muted hover:text-fg">
                  <span aria-hidden>←</span> Back
                </button>
                <button
                  type="submit"
                  disabled={status === "sending"}
                  data-analytics-label={`lead_submit:${service}`}
                  className={buttonClass("primary", "lg")}
                >
                  {status === "sending" ? "Sending…" : "Send"}
                </button>
              </div>
            </form>
          ) : null}

          {step === "done" ? (
            <div className="mt-4">
              <p className="text-[15px] leading-relaxed text-muted">
                Thanks{name ? `, ${name}` : ""}. We&apos;ll get back to you within one working day.
              </p>
              <a
                href={whatsappUrl(selected.whatsapp)}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-block text-sm font-medium text-brand-text"
              >
                Prefer WhatsApp? Message us →
              </a>
              <div className="mt-8">
                <button type="button" onClick={close} className={buttonClass("secondary", "md")}>
                  Close
                </button>
              </div>
            </div>
          ) : null}
        </div>
      </dialog>
    </Ctx.Provider>
  );
}

/** Any "Start a project" style button. A real link until JS takes over. */
export function StartProjectButton({
  service,
  step,
  location,
  variant = "primary",
  size = "md",
  className,
  children = "Start a project",
}: {
  service?: ServiceId;
  step?: "choose" | "form";
  location: string;
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
  children?: ReactNode;
}) {
  const open = useStartProject();
  return (
    <a
      href={`/contact${service ? `?service=${service}` : ""}`}
      onClick={(event) => {
        if (!open) return;
        event.preventDefault();
        open({ service, step });
      }}
      data-analytics-label={`start_project_open:${location}${service ? `:${service}` : ""}`}
      className={cx(buttonClass(variant, size, className), "group")}
    >
      {children}
      {children === "Start a project" ? (
        <svg viewBox="0 0 16 16" className="size-3.5 transition-transform duration-150 ease-out group-hover:translate-x-0.5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
          <path d="M3 8h10M9 4l4 4-4 4" />
        </svg>
      ) : null}
    </a>
  );
}

export function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden>
      <path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.64.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.6.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.21 3.08c.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.63.71.22 1.36.19 1.87.12.57-.09 1.76-.72 2-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35M12.05 21.5h-.01a9.43 9.43 0 0 1-4.8-1.31l-.35-.2-3.57.93.96-3.48-.23-.36a9.4 9.4 0 0 1-1.44-5.02c0-5.2 4.24-9.43 9.45-9.43a9.4 9.4 0 0 1 6.68 2.77 9.37 9.37 0 0 1 2.76 6.67c0 5.2-4.24 9.43-9.45 9.43m8.04-17.47A11.3 11.3 0 0 0 12.05.7C5.78.7.68 5.8.68 12.06c0 2 .52 3.96 1.52 5.68L.58 23.3l5.7-1.5a11.33 11.33 0 0 0 5.77 1.47h.01c6.27 0 11.37-5.1 11.37-11.37 0-3.04-1.18-5.9-3.33-8.04" />
    </svg>
  );
}

function FormIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" className={className} fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden>
      <rect x="2.5" y="1.5" width="11" height="13" rx="2" />
      <path d="M5 5h6M5 8h6M5 11h3.5" />
    </svg>
  );
}
