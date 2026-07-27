import type { ComponentType } from "react";
import { Reveal, RevealItem } from "@/components/ui/reveal";

type Value = {
  title: string;
  body: string;
  Icon: ComponentType;
};

const values: Value[] = [
  {
    title: "Business Focused",
    body: "We work closely with our customers to create accurate solutions.",
    Icon: CompassIcon,
  },
  {
    title: "Built to Last",
    body: "We ship products that hold up: maintainable, reliable, and made to grow with you.",
    Icon: ShieldIcon,
  },
  {
    title: "Genuine Impact",
    body: "We measure our work by the difference it makes to your business, not lines of code.",
    Icon: ZapIcon,
  },
];

export function OurValues() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-20 sm:py-28">
      <Reveal className="text-center">
        <p className="font-sans text-xs font-bold tracking-[0.16em] text-[#111]/45 uppercase">
          Our values
        </p>
        <h2 className="mx-auto mt-4 max-w-3xl font-sans text-[clamp(2rem,4vw,3rem)] leading-[1.1] font-medium tracking-[-0.03em] text-[#111]">
          We believe our work &amp; methodologies should always reflect the
          following
        </h2>
      </Reveal>

      <Reveal
        stagger
        className="mt-16 grid grid-cols-1 gap-10 sm:grid-cols-3 sm:gap-0 sm:divide-x sm:divide-gray-200"
      >
        {values.map((value) => (
          <RevealItem
            key={value.title}
            className="flex items-start gap-3 sm:px-8 sm:first:pl-0 sm:last:pr-0"
          >
            <span className="mt-0.5 shrink-0 text-[#1B46F4]">
              <value.Icon />
            </span>
            <div>
              <h3 className="font-sans text-2xl font-medium tracking-[-0.02em] text-[#111]">
                {value.title}
              </h3>
              <p className="mt-1.5 font-geist text-base leading-relaxed text-[#111]/75">
                {value.body}
              </p>
            </div>
          </RevealItem>
        ))}
      </Reveal>
    </section>
  );
}

const iconProps = {
  width: 28,
  height: 28,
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

function ShieldIcon() {
  return (
    <svg {...iconProps}>
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      <path d="m9 12 2 2 4-4" />
    </svg>
  );
}

function ZapIcon() {
  return (
    <svg {...iconProps}>
      <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
    </svg>
  );
}
