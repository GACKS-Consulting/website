"use client";

import { useState, type FormEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { TextField, TextAreaField } from "@/components/ui/text-field";
import { CountryCodeSelect } from "@/components/ui/country-code-select";
import { WipeButton } from "@/components/ui/wipe-button";
import { easeOut, fadeUp, fadeUpStagger } from "@/lib/motion";

type Status = "idle" | "submitting" | "success" | "error";

export function ContactForm() {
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
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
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
        "Something went wrong on our end. Email us at info@gacksconsulting.com and we'll pick it up.",
      );
      setStatus("error");
    }
  }

  const submitting = status === "submitting";

  return (
    <motion.div
      variants={fadeUpStagger}
      className="w-full rounded-lg border border-[#dde2e5] bg-white p-6 shadow-[0px_4px_8px_rgba(0,0,0,0.07)] sm:p-8"
    >
      <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-8">
        <motion.h2
          variants={fadeUp}
          className="text-xl font-semibold tracking-tight text-[#2b2f32]"
        >
          Contact Form
        </motion.h2>

        <div className="flex flex-col gap-5">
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
              label="Email"
              name="email"
              type="email"
              placeholder="info@gacksconsulting.com"
              autoComplete="email"
              required
              disabled={submitting}
            />
          </motion.div>

          <motion.div variants={fadeUp} className="flex gap-2">
            <CountryCodeSelect />

            <TextField
              className="flex-1"
              label="Phone Number"
              name="phone"
              type="tel"
              placeholder="58018214"
              autoComplete="tel"
              disabled={submitting}
            />
          </motion.div>

          <motion.div variants={fadeUp}>
            <TextAreaField
              label="Message"
              name="message"
              rows={3}
              placeholder="I need to start a project...."
              required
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
              className="inline-flex w-full rounded-xl bg-[#111] py-4 text-center font-bold tracking-tight text-white transition-opacity disabled:cursor-not-allowed disabled:opacity-60"
            >
              {submitting ? "Sending..." : "Sign Up"}
            </WipeButton>
          </motion.div>

          <AnimatePresence mode="wait">
            {status === "success" && (
              <Feedback key="success" tone="success">
                Thanks — we&apos;ve got your message. We&apos;ll be in touch within one
                business day.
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
      className={`text-sm ${tone === "success" ? "text-[#2b2f32]" : "text-[#b42318]"}`}
    >
      {children}
    </motion.p>
  );
}
