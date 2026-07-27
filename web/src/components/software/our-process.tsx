import type { ComponentType } from "react";
import { Reveal, RevealItem } from "@/components/ui/reveal";

type Step = {
  number: string;
  title: string;
  body: string;
  Icon: ComponentType;
};

const steps: Step[] = [
  {
    number: "01",
    title: "Discover",
    body: "We learn your workflows, pain points and goals — no assumptions, no templates.",
    Icon: CompassIcon,
  },
  {
    number: "02",
    title: "Design",
    body: "We map the system architecture, data model and interfaces before writing code.",
    Icon: PenIcon,
  },
  {
    number: "03",
    title: "Develop",
    body: "We build in short cycles, testing and refining the software together with you.",
    Icon: CodeIcon,
  },
  {
    number: "04",
    title: "Deploy",
    body: "We launch, monitor and support the system as your business grows into it.",
    Icon: RocketIcon,
  },
];

export function OurProcess() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-12 sm:py-16">
      <Reveal className="text-center">
        <p className="font-sans text-xs font-bold tracking-[0.16em] text-[#111]/45 uppercase">
          Our process
        </p>
        <h2 className="mx-auto mt-4 max-w-2xl font-sans text-[clamp(2rem,4vw,3rem)] leading-[1.1] font-medium tracking-[-0.03em] text-[#111]">
          Handling every build with care
        </h2>
      </Reveal>

      <Reveal stagger className="mt-10 flex flex-col">
        {steps.map((step, index) => (
          <RevealItem
            key={step.number}
            className="relative flex items-start gap-6 py-6 sm:gap-10"
          >
            {/* Dashed connector behind the icon column. Each row paints a
                full-height segment at the icon's center; adjacent rows join into
                one continuous line, and the raised circles mask it where they
                overlap — leaving dashes only in the gaps between steps. */}
            <span
              aria-hidden
              className="pointer-events-none absolute inset-y-0 left-7 border-l-2 border-dashed border-gray-300 sm:left-8"
            />
            <span
              className={`relative z-10 flex size-14 shrink-0 items-center justify-center rounded-full text-white sm:size-16 ${
                index % 2 === 1 ? "bg-[#1B46F4]" : "bg-[#111]"
              }`}
            >
              <step.Icon />
            </span>
            <div className="flex-1">
              <h3 className="font-sans text-[clamp(1.5rem,2.5vw,2rem)] font-medium tracking-[-0.03em] text-[#111]">
                {step.title}
              </h3>
              <p className="mt-2 max-w-xl font-geist text-lg leading-[1.5] tracking-[-0.02em] text-[#111]/[0.78]">
                {step.body}
              </p>
            </div>
            <span
              aria-hidden
              className="hidden font-serif text-[100px] leading-none tracking-[-0.05em] text-gray-200 italic sm:block"
            >
              {step.number}
            </span>
          </RevealItem>
        ))}
      </Reveal>
    </section>
  );
}

const iconProps = {
  width: 26,
  height: 26,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.75,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
};

function CompassIcon() {
  return (
    <svg {...iconProps}>
      <circle cx="12" cy="12" r="10" />
      <polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76" />
    </svg>
  );
}

function PenIcon() {
  return (
    <svg {...iconProps}>
      <path d="M12 19l7-7 3 3-7 7-3-3z" />
      <path d="M18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5z" />
      <path d="M2 2l7.586 7.586" />
      <circle cx="11" cy="11" r="2" />
    </svg>
  );
}

function CodeIcon() {
  return (
    <svg {...iconProps}>
      <polyline points="16 18 22 12 16 6" />
      <polyline points="8 6 2 12 8 18" />
    </svg>
  );
}

function RocketIcon() {
  return (
    <svg {...iconProps}>
      <path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z" />
      <path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z" />
      <path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0" />
      <path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5" />
    </svg>
  );
}
