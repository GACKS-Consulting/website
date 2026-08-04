import type { ReactNode } from "react";
import { DemoForm } from "@/components/blog/demo-form";
import { Reveal, RevealItem } from "@/components/ui/reveal";

// The article's conversion block: one card split down the middle — the pitch on
// a brand-blue panel, the booking form on white. It gets an id so in-body links
// ("book a 15-minute demo") can jump straight to it, and so the hero's CTA has
// a target.
//
// Every article passes its own promises, heading and form copy — the defaults
// below are the generic version, not the Meta Ads one.

const DEFAULT_PROMISES = [
  "A screen-share walkthrough of your site and your numbers",
  "Where you're losing leads — and what it takes to fix it",
  "A straight answer on cost and timeline before you spend anything",
];

const CALL_FACTS = [
  { icon: ClockIcon, label: "Free · 15 minutes · no obligation" },
  { icon: ScreenIcon, label: "Screen-share call — your site, your numbers" },
  { icon: GlobeIcon, label: "English or French · GMT+2 to GMT+4" },
];

type DemoCtaProps = {
  /** First line of the H2. */
  heading?: ReactNode;
  /** Second line, rendered in serif italic yellow. */
  headingAccent?: ReactNode;
  description?: string;
  promises?: string[];
  /** Passed straight through to the form — see DemoForm. */
  source?: string;
  topic?: string;
  formBlurb?: string;
  focusOptions?: string[];
  notesPlaceholder?: string;
};

export function DemoCta({
  heading = "See where your leads are",
  headingAccent = "actually going.",
  description = "A free fifteen minutes with the people who would do the work. We'll open your site and your numbers together and show you the gaps in plain language. No charge, no obligation.",
  promises = DEFAULT_PROMISES,
  source,
  topic,
  formBlurb,
  focusOptions,
  notesPlaceholder,
}: DemoCtaProps = {}) {
  return (
    <section
      id="book-a-demo"
      className="mx-auto max-w-[1312px] scroll-mt-24 px-6 py-16 sm:px-12 lg:py-24"
    >
      <div className="overflow-hidden rounded-3xl border border-[#dde2e5] bg-white shadow-[0px_28px_60px_-44px_rgba(17,17,17,0.55)]">
        <div className="grid lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1fr)]">
          {/* Pitch — flat brand blue, yellow accents */}
          <div className="bg-[#1B46F4] p-8 sm:p-12">
            <Reveal stagger className="flex h-full flex-col">
              <RevealItem>
                <h2 className="font-sans text-[clamp(2rem,3.2vw,2.75rem)] leading-[1] font-medium tracking-[-0.045em] text-white">
                  {heading}
                  <span className="block font-serif font-normal italic tracking-normal text-[#FFE733]">
                    {headingAccent}
                  </span>
                </h2>
              </RevealItem>

              <RevealItem>
                <p className="mt-5 max-w-md font-geist text-[1rem] leading-relaxed text-white/75">
                  {description}
                </p>
              </RevealItem>

              <RevealItem>
                <ul className="mt-8 space-y-3.5">
                  {promises.map((promise) => (
                    <li
                      key={promise}
                      className="relative max-w-md pl-7 font-geist text-[0.9375rem] leading-relaxed text-white/90"
                    >
                      <svg
                        aria-hidden
                        viewBox="0 0 24 24"
                        className="absolute top-[0.25em] left-0 size-[18px] text-[#FFE733]"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth={2.4}
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="m4 12.5 5 5L20 6.5" />
                      </svg>
                      {promise}
                    </li>
                  ))}
                </ul>
              </RevealItem>

              <RevealItem className="mt-auto">
                <ul className="mt-10 space-y-3.5 border-t border-white/15 pt-7">
                  {CALL_FACTS.map(({ icon: Icon, label }) => (
                    <li
                      key={label}
                      className="flex items-center gap-3 font-geist text-[0.9375rem] text-white/85"
                    >
                      <Icon />
                      {label}
                    </li>
                  ))}
                </ul>
              </RevealItem>
            </Reveal>
          </div>

          {/* Booking form */}
          <div className="bg-white p-8 sm:p-12">
            <DemoForm
              source={source}
              topic={topic}
              blurb={formBlurb}
              focusOptions={focusOptions}
              notesPlaceholder={notesPlaceholder}
            />
          </div>
        </div>
      </div>
    </section>
  );
}

const iconClass = "size-[18px] shrink-0 text-[#FFE733]";
const iconProps = {
  "aria-hidden": true,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.8,
  strokeLinecap: "round",
  strokeLinejoin: "round",
} as const;

function ClockIcon() {
  return (
    <svg {...iconProps} className={iconClass}>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </svg>
  );
}

function ScreenIcon() {
  return (
    <svg {...iconProps} className={iconClass}>
      <rect x="3" y="4" width="18" height="13" rx="2" />
      <path d="M9 21h6M12 17v4" />
    </svg>
  );
}

function GlobeIcon() {
  return (
    <svg {...iconProps} className={iconClass}>
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18M12 3a15 15 0 0 1 0 18a15 15 0 0 1 0-18" />
    </svg>
  );
}
