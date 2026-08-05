"use client";

import { useEffect, useState, type FormEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { TextField, TextAreaField } from "@/components/ui/text-field";
import { CountryCodeSelect } from "@/components/ui/country-code-select";
import { SelectField } from "@/components/ui/select-field";
import { WipeButton } from "@/components/ui/wipe-button";
import { easeOut, fadeUp, fadeUpStagger } from "@/lib/motion";

type Status = "idle" | "submitting" | "success" | "error";

const services = [
  { value: "", label: "Choose a service" },
  { value: "website", label: "Website" },
  { value: "design", label: "Design" },
  { value: "software", label: "Software" },
  { value: "automation", label: "Automation" },
];

const timeframes = [
  { value: "", label: "Choose a timeframe" },
  { value: "2-weeks", label: "Within 2 weeks" },
  { value: "1-month", label: "Within a month" },
  { value: "2-months", label: "Within 2 months" },
  { value: "3-months-plus", label: "3 months or more" },
];

const monthlyBudgetOptions = ["MUR 2,000", "MUR 5,000", "MUR 7,500", "MUR 10,000+"];
const oneTimeBudgetOptions = ["MUR 10,000", "MUR 20,000", "MUR 50,000", "MUR 100,000+"];

export function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState<string | null>(null);
  const [service, setService] = useState("");
  const [budgetIndex, setBudgetIndex] = useState(1);
  const [billingPreference, setBillingPreference] = useState<"monthly" | "one-time">("monthly");

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => {
      const requestedService = new URLSearchParams(window.location.search).get("service");
      if (services.some((option) => option.value === requestedService)) {
        setService(requestedService ?? "");
      }
    });
    return () => window.cancelAnimationFrame(frame);
  }, []);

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
              label="Full Name *"
              name="fullName"
              placeholder="John Smith"
              autoComplete="name"
              required
              disabled={submitting}
            />
          </motion.div>

          <motion.div variants={fadeUp}>
            <p className="mb-2 text-xs font-medium text-[#5e6366]">
              Email or phone number <span className="text-[#1B46F4]">*</span>
            </p>
            <TextField
              label="Email"
              name="email"
              type="email"
              placeholder="info@gacksconsulting.com"
              autoComplete="email"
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
          <motion.div variants={fadeUp} className="order-last">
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

          <motion.div variants={fadeUp}>
            <SelectField
              label="What service do you need?"
              name="service"
              options={services}
              value={service}
              onChange={(event) => setService(event.target.value)}
              disabled={submitting}
            />
          </motion.div>

          <motion.div variants={fadeUp}>
            <BudgetField
              budgetIndex={budgetIndex}
              onBudgetChange={setBudgetIndex}
              billingPreference={billingPreference}
              onBillingPreferenceChange={setBillingPreference}
              disabled={submitting}
            />
          </motion.div>

          <motion.div variants={fadeUp}>
            <SelectField
              label="When do you need it?"
              name="timeframe"
              options={timeframes}
              disabled={submitting}
            />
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

function BudgetField({
  budgetIndex,
  onBudgetChange,
  billingPreference,
  onBillingPreferenceChange,
  disabled,
}: {
  budgetIndex: number;
  onBudgetChange: (index: number) => void;
  billingPreference: "monthly" | "one-time";
  onBillingPreferenceChange: (preference: "monthly" | "one-time") => void;
  disabled: boolean;
}) {
  const isMonthly = billingPreference === "monthly";
  const budgetOptions = isMonthly ? monthlyBudgetOptions : oneTimeBudgetOptions;
  const budgetProgress = (budgetIndex / (budgetOptions.length - 1)) * 100;

  return (
    <fieldset disabled={disabled} className="rounded-xl border border-[#cfd3d4] bg-[#fcfcfc] p-4 disabled:opacity-60">
      <legend className="px-1 text-sm font-semibold tracking-tight text-[#2b2f32]">
        Your expected budget
      </legend>
      <div className="mt-1.5 inline-flex rounded-md border border-[#dde2e5] bg-white p-0.5">
        <button
          type="button"
          onClick={() => onBillingPreferenceChange("monthly")}
          aria-pressed={isMonthly}
          className={`rounded-[5px] px-2.5 py-1 text-xs font-medium transition-colors ${
            isMonthly ? "bg-[#eef1ff] text-[#1B46F4]" : "text-[#767b7e] hover:text-[#111]"
          }`}
        >
          Monthly
        </button>
        <button
          type="button"
          onClick={() => onBillingPreferenceChange("one-time")}
          aria-pressed={!isMonthly}
          className={`rounded-[5px] px-2.5 py-1 text-xs font-medium transition-colors ${
            !isMonthly ? "bg-[#eef1ff] text-[#1B46F4]" : "text-[#767b7e] hover:text-[#111]"
          }`}
        >
          One-time project
        </button>
      </div>
      <input
        type="hidden"
        name="billingPreference"
        value={isMonthly ? "Monthly partnership" : "One-time project"}
      />
      <input type="hidden" name="budget" value={budgetOptions[budgetIndex]} />

      <div className="mt-4">
        <div>
          <p className="text-[11px] font-medium tracking-[0.08em] text-[#5e6366] uppercase">
            {isMonthly ? "Monthly investment" : "Project investment"}
          </p>
          <p className="mt-1 text-2xl font-semibold tracking-[-0.04em] text-[#111]">
            {budgetOptions[budgetIndex]}
          </p>
        </div>
      </div>
      <input
        aria-label="Expected budget"
        type="range"
        min="0"
        max={budgetOptions.length - 1}
        step="1"
        value={budgetIndex}
        onChange={(event) => onBudgetChange(Number(event.target.value))}
        style={{
          background: `linear-gradient(to right, #1B46F4 0%, #1B46F4 ${budgetProgress}%, #dfe4ff ${budgetProgress}%, #dfe4ff 100%)`,
        }}
        className="mt-4 h-2 w-full cursor-pointer appearance-none rounded-full accent-[#1B46F4]"
      />
      <div className="grid grid-cols-4 text-[10px] font-medium text-[#5e6366]">
        {budgetOptions.map((option, index) => (
          <span key={option} className={index === budgetOptions.length - 1 ? "text-right" : ""}>
            {option.replace("MUR ", "")}
          </span>
        ))}
      </div>
    </fieldset>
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
