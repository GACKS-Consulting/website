"use client";

import { useState, type FormEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { TextField, TextAreaField } from "@/components/ui/text-field";
import { SelectField } from "@/components/ui/select-field";
import { CountryCodeSelect } from "@/components/ui/country-code-select";
import { WipeButton } from "@/components/ui/wipe-button";
import { easeOut, fadeUp, fadeUpStagger } from "@/lib/motion";

// Books the 15-minute demo. Posts to /api/demo, which forwards to the same
// Google Apps Script (and therefore the same Leads sheet) as the contact form
// with source="blog-meta-ads-demo", so these can be reported on separately.

type Status = "idle" | "submitting" | "success" | "error";

/** Default focus list. Articles pass their own via `focusOptions`. */
const DEFAULT_FOCUS = [
  "Running Meta Ads but leads aren't tracked",
  "Leads arrive by email and get lost",
  "No CRM yet — need one set up",
  "WordPress site needs rebuilding for conversions",
  "Not advertising yet — starting from zero",
];

const TIME_OPTIONS = [
  { value: "", label: "Whenever suits you" },
  { value: "Morning (08:00–12:00)", label: "Morning (08:00–12:00)" },
  { value: "Afternoon (12:00–17:00)", label: "Afternoon (12:00–17:00)" },
  { value: "Evening (17:00–20:00)", label: "Evening (17:00–20:00)" },
];

type DemoFormProps = {
  /** Tags the row in the Leads sheet so demo sources can be reported on. */
  source?: string;
  /** Headline of the Message column — say which article this came from. */
  topic?: string;
  blurb?: string;
  focusOptions?: string[];
  notesPlaceholder?: string;
};

export function DemoForm({
  source = "blog-demo",
  topic = "website enquiry",
  blurb = "No pitch deck. We look at your site and your ad account, show you exactly where leads are leaking, and tell you what it takes to fix it. If we're not the right fit, we'll say so.",
  focusOptions = DEFAULT_FOCUS,
  notesPlaceholder = "We spend about MUR 40k/month on Meta and have no idea what converts...",
}: DemoFormProps) {
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "submitting") return;

    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form));

    setStatus("submitting");
    setError(null);

    try {
      const response = await fetch("/api/demo", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, source, topic }),
      });
      const result = await response.json().catch(() => ({ ok: false }));

      if (!response.ok || !result.ok) {
        throw new Error(result.error ?? "request_failed");
      }

      form.reset();
      setStatus("success");
    } catch (err) {
      console.error(err);
      setError(
        "Something went wrong on our end. Email info@gacksconsulting.com or WhatsApp +230 5801 8214 and we'll book you in directly.",
      );
      setStatus("error");
    }
  }

  const submitting = status === "submitting";

  return (
    <motion.div
      variants={fadeUpStagger}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-80px" }}
      className="w-full"
    >
      <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-7">
        <motion.div variants={fadeUp}>
          <h3 className="font-sans text-[1.5rem] leading-tight font-medium tracking-[-0.035em] text-[#111]">
            Book your{" "}
            <span className="font-serif font-normal italic tracking-normal text-[#1B46F4]">
              free
            </span>{" "}
            demo
          </h3>
          <p className="mt-2 max-w-md font-geist text-sm leading-relaxed text-[#5e6366]">
            {blurb}
          </p>
        </motion.div>

        <div className="grid gap-4 sm:grid-cols-2">
          <motion.div variants={fadeUp}>
            <TextField
              label="Full Name"
              name="fullName"
              placeholder="John Smith"
              autoComplete="name"
              required
              disabled={submitting}
            />
          </motion.div>

          <motion.div variants={fadeUp}>
            <TextField
              label="Work Email"
              name="email"
              type="email"
              placeholder="you@yourcompany.com"
              autoComplete="email"
              required
              disabled={submitting}
            />
          </motion.div>

          <motion.div variants={fadeUp} className="flex gap-2">
            <CountryCodeSelect />
            <TextField
              className="min-w-0 flex-1"
              label="WhatsApp / Phone"
              name="phone"
              type="tel"
              placeholder="58018214"
              autoComplete="tel"
              disabled={submitting}
            />
          </motion.div>

          <motion.div variants={fadeUp}>
            <TextField
              label="Website"
              name="website"
              type="url"
              placeholder="https://yourcompany.com"
              autoComplete="url"
              disabled={submitting}
            />
          </motion.div>

          <motion.div variants={fadeUp} className="sm:col-span-2">
            <SelectField
              label="What should we look at first?"
              name="focus"
              options={[
                { value: "", label: "Select the closest one" },
                ...focusOptions.map((value) => ({ value, label: value })),
              ]}
              disabled={submitting}
            />
          </motion.div>

          <motion.div variants={fadeUp} className="sm:col-span-2">
            <SelectField
              label="Preferred time (your local time)"
              name="preferredTime"
              options={TIME_OPTIONS}
              disabled={submitting}
            />
          </motion.div>

          <motion.div variants={fadeUp} className="sm:col-span-2">
            <TextAreaField
              label="Anything else? (optional)"
              name="notes"
              rows={2}
              placeholder={notesPlaceholder}
              disabled={submitting}
            />
          </motion.div>

          {/* Honeypot — hidden from people, catnip for bots. */}
          <input
            type="text"
            name="company"
            tabIndex={-1}
            autoComplete="off"
            aria-hidden="true"
            className="absolute h-0 w-0 overflow-hidden opacity-0"
          />
        </div>

        <div className="flex flex-col gap-3">
          <motion.div variants={fadeUp}>
            <WipeButton
              type="submit"
              disabled={submitting}
              wipeColor="#1B46F4"
              wipeTextColor="#ffffff"
              className="inline-flex w-full rounded-lg bg-[#111] py-4 text-center font-geist font-semibold tracking-[-0.02em] text-white transition-opacity disabled:cursor-not-allowed disabled:opacity-60"
            >
              {submitting ? "Booking..." : "Book my free demo"}
            </WipeButton>
          </motion.div>

          <motion.p
            variants={fadeUp}
            className="text-center font-geist text-xs leading-relaxed text-[#abafb1]"
          >
            Free, no obligation, no card. We reply within one business day. Your
            details go to our team only
          </motion.p>

          <AnimatePresence mode="wait">
            {status === "success" && (
              <Feedback key="success" tone="success">
                Booked — we&apos;ve got your request. Someone from the team will
                email you within one business day with a time and a link.
              </Feedback>
            )}
            {status === "error" && error && (
              <Feedback key="error" tone="error">
                {error}
              </Feedback>
            )}
          </AnimatePresence>
        </div>
      </form>
    </motion.div>
  );
}

function Feedback({
  tone,
  children,
}: {
  tone: "success" | "error";
  children: React.ReactNode;
}) {
  return (
    <motion.p
      initial={{ opacity: 0, y: -4 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -4 }}
      transition={{ duration: 0.18, ease: easeOut }}
      role="status"
      className={`rounded-lg border px-4 py-3 font-geist text-sm leading-relaxed ${
        tone === "success"
          ? "border-[#1B46F4]/20 bg-[#1B46F4]/5 text-[#111]"
          : "border-[#b42318]/20 bg-[#b42318]/5 text-[#b42318]"
      }`}
    >
      {children}
    </motion.p>
  );
}
