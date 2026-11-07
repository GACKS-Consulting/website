"use client";

import { Link } from "@/i18n/navigation";
import { useEffect, useId, useRef, useState, type FormEvent, type KeyboardEvent, type ReactNode } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useT } from "@/lib/i18n";
import { useLocale } from "next-intl";
import { buttonClass, cx } from "./ui";

// The enquiry form on the /contact page. It posts to /api/contact, which forwards to the Leads sheet.

// The English text is what lands in the leads sheet; the French is display only.
export const budgets = [
  { value: "Under Rs 25,000", fr: "Moins de 25 000 Rs" },
  { value: "Rs 25,000 – 100,000", fr: "25 000 – 100 000 Rs" },
  { value: "Rs 100,000 – 500,000", fr: "100 000 – 500 000 Rs" },
  { value: "Over Rs 500,000", fr: "Plus de 500 000 Rs" },
  { value: "Not sure yet", fr: "Je ne sais pas encore" },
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
  submitLabel,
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
  const t = useT();
  const locale = useLocale();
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
          message: [organisation && `Company: ${organisation}`, locale === "fr" && "Written from the French site, reply in French", message].filter(Boolean).join("\n\n"),
          source,
          company: String(data.get("company") ?? ""), // honeypot
        }),
      });
      const result = await response.json().catch(() => ({}));
      if (!response.ok || !result.ok) {
        setStatus("error");
        setError(
          result.error === "validation_failed"
            ? t("Please add your name and a phone number or email address.", "Veuillez indiquer votre nom et un numéro de téléphone ou une adresse e-mail.")
            : t("Something went wrong. Please try again, or message us on WhatsApp.", "Une erreur s’est produite. Veuillez réessayer, ou écrivez-nous sur WhatsApp."),
        );
        return;
      }
      setStatus("idle");
      onSent(fullName.split(" ")[0] || fullName);
    } catch {
      setStatus("error");
      setError(t("We couldn't send that. Check your connection, or message us on WhatsApp.", "Nous n’avons pas pu envoyer ce message. Vérifiez votre connexion, ou écrivez-nous sur WhatsApp."));
    }
  }

  return (
    <form onSubmit={submit} className={cx("grid gap-4", className)} noValidate>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="grid gap-1.5 text-sm text-muted">
          {t("Your name", "Votre nom")}
          <input name="fullName" required autoComplete="name" className={fieldClass} />
        </label>
        <label className="grid gap-1.5 text-sm text-muted">
          {t("Phone or email", "Téléphone ou e-mail")}
          <input name="contact" required autoComplete="email" className={fieldClass} />
        </label>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="grid gap-1.5 text-sm text-muted">
          {t("Company", "Entreprise")} <span className="sr-only">({t("optional", "facultatif")})</span>
          <input name="organisation" autoComplete="organization" className={fieldClass} placeholder={t("Optional", "Facultatif")} />
        </label>
        <BudgetSelect />
      </div>
      <label className="grid gap-1.5 text-sm text-muted">
        {t("Tell us a little about it", "Parlez-nous un peu de votre projet")}
        <textarea name="message" rows={4} className={cx(fieldClass, "h-auto py-2.5")} placeholder={t("Optional", "Facultatif")} />
      </label>
      {/* Honeypot: hidden from people, tempting to bots. */}
      <input name="company" tabIndex={-1} autoComplete="off" aria-hidden className="absolute -left-[9999px] size-px opacity-0" />

      {error ? (
        <p role="alert" className="text-sm text-[#e5484d]">
          {error}
        </p>
      ) : null}

      <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
        {secondaryAction ?? (
          <p className="max-w-[300px] text-[13px] leading-snug text-faint">
            {t("We only use your details to reply to you. See our", "Nous n’utilisons vos coordonnées que pour vous répondre. Consultez notre")}{" "}
            <Link href="/privacy" className="text-muted underline decoration-line-strong underline-offset-2 hover:text-fg">
              {t("privacy policy", "politique de confidentialité")}
            </Link>
            .
          </p>
        )}
        <button
          type="submit"
          disabled={status === "sending"}
          data-analytics-label={`lead_submit:${source}:${serviceId}`}
          className={buttonClass("primary", "lg")}
        >
          {status === "sending" ? t("Sending…", "Envoi…") : (submitLabel ?? t("Send", "Envoyer"))}
        </button>
      </div>
    </form>
  );
}

/** Budget picker: a styled listbox in place of the native select, with the
 *  value posted through a hidden input. Arrow keys, Enter and Escape work. */
function BudgetSelect() {
  const t = useT();
  const locale = useLocale();
  const id = useId();
  const root = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);
  const [value, setValue] = useState("");
  const [active, setActive] = useState(0);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => {
      if (!root.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", onDown);
    return () => document.removeEventListener("mousedown", onDown);
  }, [open]);

  const choose = (b: string) => {
    setValue(b);
    setOpen(false);
  };

  const onKey = (e: KeyboardEvent<HTMLButtonElement>) => {
    if (e.key === "Escape") {
      setOpen(false);
      return;
    }
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault();
      if (!open) {
        setActive(Math.max(0, budgets.findIndex((b) => b.value === value)));
        setOpen(true);
        return;
      }
      setActive((i) => (i + (e.key === "ArrowDown" ? 1 : budgets.length - 1)) % budgets.length);
    }
    if ((e.key === "Enter" || e.key === " ") && open) {
      e.preventDefault();
      choose(budgets[active].value);
    }
  };

  return (
    <div ref={root} className="relative grid gap-1.5 text-sm text-muted">
      <span id={`${id}-label`}>{t("Budget", "Budget")}</span>
      <input type="hidden" name="budget" value={value} />
      <button
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-labelledby={`${id}-label ${id}-value`}
        onClick={() => {
          setActive(Math.max(0, budgets.findIndex((b) => b.value === value)));
          setOpen((o) => !o);
        }}
        onKeyDown={onKey}
        className={cx(fieldClass, "flex items-center justify-between gap-2 text-left", open && "border-brand")}
      >
        <span id={`${id}-value`} className={value ? "text-fg" : "text-faint"}>
          {value ? (locale === "fr" ? (budgets.find((b) => b.value === value)?.fr ?? value) : value) : t("Optional", "Facultatif")}
        </span>
        <svg
          viewBox="0 0 16 16"
          className={cx("size-4 shrink-0 text-faint transition-transform duration-150", open && "rotate-180")}
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden
        >
          <path d="m4 6 4 4 4-4" />
        </svg>
      </button>
      <AnimatePresence>
        {open ? (
          <motion.ul
            role="listbox"
            aria-labelledby={`${id}-label`}
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.12, ease: [0.2, 0, 0, 1] }}
            className="absolute inset-x-0 top-full z-20 mt-1.5 grid gap-0.5 rounded-[12px] bg-surface p-1 shadow-[0_12px_32px_-12px_rgba(0,0,0,0.35)] ring-1 ring-line-strong"
          >
            {budgets.map((budget, i) => {
              const b = budget.value;
              const selected = b === value;
              return (
                <li
                  key={b}
                  role="option"
                  aria-selected={selected}
                  onMouseEnter={() => setActive(i)}
                  onMouseDown={(e) => e.preventDefault()}
                  onClick={() => choose(b)}
                  className={cx(
                    "flex h-9 cursor-pointer items-center justify-between gap-2 rounded-[8px] px-2.5 text-sm transition-colors duration-100",
                    i === active ? "bg-surface-2 text-fg" : "text-muted",
                  )}
                >
                  <span className="tabular-nums">{locale === "fr" ? budget.fr : b}</span>
                  {selected ? (
                    <svg viewBox="0 0 16 16" className="size-4 text-brand-text" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                      <path d="m3.5 8.5 3 3 6-7" />
                    </svg>
                  ) : null}
                </li>
              );
            })}
          </motion.ul>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
