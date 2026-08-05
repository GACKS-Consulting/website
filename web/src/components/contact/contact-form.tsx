"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { TextField, TextAreaField } from "@/components/ui/text-field";
import { CountryCodeSelect } from "@/components/ui/country-code-select";
import { FieldError } from "@/components/ui/field-error";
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

const MESSAGE_MAX = 2000;

// Same shape the API route checks, so the browser never sends something the
// server will only bounce back as a 400.
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

type FieldName = "fullName" | "email" | "phone" | "message" | "service" | "timeframe";
type Errors = Partial<Record<FieldName, string>>;

type Values = Record<FieldName, string>;

/** Order errors are surfaced in — matches how the fields read down the page. */
const fieldOrder: FieldName[] = [
  "fullName",
  "email",
  "phone",
  "message",
  "service",
  "timeframe",
];

function readValues(form: HTMLFormElement): Values {
  const data = new FormData(form);
  const get = (key: FieldName) => String(data.get(key) ?? "").trim();

  return {
    fullName: get("fullName"),
    email: get("email"),
    phone: get("phone"),
    message: get("message"),
    service: get("service"),
    timeframe: get("timeframe"),
  };
}

function validate(values: Values): Errors {
  const errors: Errors = {};

  if (!values.fullName) {
    errors.fullName = "Please enter your full name.";
  } else if (values.fullName.length < 2) {
    errors.fullName = "That name looks a little short.";
  }

  if (!values.email) {
    errors.email = "Please enter your email address.";
  } else if (!values.email.includes("@")) {
    errors.email = "An email address needs an @ — like you@company.com.";
  } else if (!emailPattern.test(values.email)) {
    errors.email = "That email doesn't look right. Check it and try again.";
  }

  const digits = values.phone.replace(/\D/g, "");
  if (!values.phone) {
    errors.phone = "Please enter your phone number.";
  } else if (!/^[\d\s()+.-]+$/.test(values.phone)) {
    errors.phone = "Use digits only — no letters.";
  } else if (digits.length < 6 || digits.length > 15) {
    errors.phone = "Enter a phone number between 6 and 15 digits.";
  }

  if (!values.message) {
    errors.message = "Tell us a little about what you need.";
  } else if (values.message.length < 10) {
    errors.message = "A sentence or two helps us reply properly.";
  } else if (values.message.length > MESSAGE_MAX) {
    errors.message = `Keep it under ${MESSAGE_MAX} characters.`;
  }

  if (!values.service) errors.service = "Pick the service you need.";
  if (!values.timeframe) errors.timeframe = "Let us know when you need it.";

  return errors;
}

/** Maps the API route's `fields` array back onto the inline messages. */
function errorsFromServer(fields: unknown): Errors {
  if (!Array.isArray(fields)) return {};

  const errors: Errors = {};
  for (const field of fields) {
    if (field === "fullName") errors.fullName = "Please enter your full name.";
    if (field === "email") errors.email = "That email doesn't look right.";
    if (field === "contact") errors.email = "Please enter your email address.";
  }
  return errors;
}

export function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState<string | null>(null);
  const [errors, setErrors] = useState<Errors>({});
  // Errors stay hidden until the first submit attempt, then update live.
  const [showErrors, setShowErrors] = useState(false);
  const [service, setService] = useState("");
  const [timeframe, setTimeframe] = useState("");
  const [budgetIndex, setBudgetIndex] = useState(1);
  const [billingPreference, setBillingPreference] = useState<"monthly" | "one-time">("monthly");
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => {
      const requestedService = new URLSearchParams(window.location.search).get("service");
      if (services.some((option) => option.value === requestedService)) {
        setService(requestedService ?? "");
      }
    });
    return () => window.cancelAnimationFrame(frame);
  }, []);

  function revalidate() {
    if (!showErrors || !formRef.current) return;
    setErrors(validate(readValues(formRef.current)));
  }

  function focusFirstInvalid(form: HTMLFormElement, nextErrors: Errors) {
    const first = fieldOrder.find((field) => nextErrors[field]);
    if (!first) return;

    const element = form.elements.namedItem(first);
    if (element instanceof HTMLElement) {
      element.focus();
      element.scrollIntoView({ block: "center", behavior: "smooth" });
    }
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "submitting") return;

    const form = event.currentTarget;
    const values = readValues(form);
    const nextErrors = validate(values);

    setShowErrors(true);
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length) {
      setStatus("idle");
      setError(null);
      focusFirstInvalid(form, nextErrors);
      return;
    }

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
        // The server runs the same checks — surface them inline rather than as
        // a generic failure the person can't act on.
        if (result.error === "validation_failed") {
          const serverErrors = errorsFromServer(result.fields);
          setErrors(serverErrors);
          setStatus("idle");
          focusFirstInvalid(form, serverErrors);
          return;
        }
        throw new Error(result.error ?? "request_failed");
      }

      form.reset();
      setService("");
      setTimeframe("");
      setErrors({});
      setShowErrors(false);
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
  const fieldError = (field: FieldName) => (showErrors ? errors[field] : undefined);

  return (
    <motion.div
      variants={fadeUpStagger}
      className="w-full rounded-lg border border-[#dde2e5] bg-white p-6 shadow-[0px_4px_8px_rgba(0,0,0,0.07)] sm:p-8"
    >
      <form
        ref={formRef}
        onSubmit={handleSubmit}
        onChange={revalidate}
        onBlur={revalidate}
        noValidate
        className="flex flex-col gap-8"
      >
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
              error={fieldError("fullName")}
            />
          </motion.div>

          <motion.div variants={fadeUp}>
            <TextField
              label="Email *"
              name="email"
              type="email"
              placeholder="info@gacksconsulting.com"
              autoComplete="email"
              required
              disabled={submitting}
              error={fieldError("email")}
            />
          </motion.div>

          <motion.div variants={fadeUp}>
            <div className="flex gap-2">
              <CountryCodeSelect />

              <TextField
                className="flex-1"
                label="Phone Number *"
                name="phone"
                type="tel"
                placeholder="58018214"
                autoComplete="tel"
                required
                disabled={submitting}
                invalid={Boolean(fieldError("phone"))}
                aria-describedby={fieldError("phone") ? "phone-error" : undefined}
              />
            </div>
            {fieldError("phone") && (
              <div className="mt-1.5">
                <FieldError id="phone-error">{fieldError("phone")}</FieldError>
              </div>
            )}
          </motion.div>

          <motion.div variants={fadeUp}>
            <TextAreaField
              label="Message *"
              name="message"
              rows={3}
              maxLength={MESSAGE_MAX}
              placeholder="I need to start a project...."
              required
              disabled={submitting}
              error={fieldError("message")}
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
              label="What service do you need? *"
              name="service"
              options={services}
              value={service}
              onChange={(event) => setService(event.target.value)}
              required
              disabled={submitting}
              error={fieldError("service")}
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
              label="When do you need it? *"
              name="timeframe"
              options={timeframes}
              value={timeframe}
              onChange={(event) => setTimeframe(event.target.value)}
              required
              disabled={submitting}
              error={fieldError("timeframe")}
            />
          </motion.div>

          <AnimatePresence mode="wait">
            {showErrors && Object.keys(errors).length > 0 && status !== "success" && (
              <Feedback key="invalid" tone="error">
                Please fix the highlighted fields and try again.
              </Feedback>
            )}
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
