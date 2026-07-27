import Image from "next/image";
import Link from "next/link";
import { Reveal, RevealItem } from "@/components/ui/reveal";

type Tier = {
  name: string;
  blurb: string;
  features: string[];
  theme: "light" | "dark" | "blue";
};

const tiers: Tier[] = [
  {
    name: "Single Module",
    blurb: "One workflow, fully digitized according to your need and ready to use.",
    features: [
      "One core module built end-to-end",
      "Up to 3 user roles",
      "Basic reporting",
      "2 rounds of revisions",
    ],
    theme: "light",
  },
  {
    name: "Full Platform",
    blurb: "A connected system across several parts of your business.",
    features: [
      "Multiple connected modules",
      "Role-based access for every team",
      "Custom dashboards & reporting",
      "Third-party integrations",
      "Priority support",
    ],
    theme: "dark",
  },
  {
    name: "Enterprise",
    blurb: "A bespoke system built around a complex operation.",
    features: [
      "Bespoke architecture",
      "Unlimited modules & integrations",
      "Dedicated support & SLAs",
      "Cloud or on-premise deployment",
      "Ongoing maintenance",
    ],
    theme: "blue",
  },
];

const themes = {
  light: {
    outer: "bg-white border-gray-200",
    inner: "bg-gray-100 border-black/10",
    marker: "text-[#1B46F4]",
    title: "text-[#1B1B1B]",
    blurb: "text-[#1B1B1B]/70",
    feature: "text-[#1B1B1B]",
    divider: "bg-black/10",
    check: "text-[#1B46F4]",
  },
  dark: {
    outer: "bg-[#202020] border-white/10",
    inner: "bg-[#262626] border-white/[0.14]",
    marker: "text-white",
    title: "text-white",
    blurb: "text-white/70",
    feature: "text-white",
    divider: "bg-white/10",
    check: "text-white",
  },
  blue: {
    outer: "bg-[#2241BA] border-white/10",
    inner: "bg-[#1B46F4] border-white/[0.14]",
    marker: "text-white",
    title: "text-white",
    blurb: "text-white/70",
    feature: "text-white",
    divider: "bg-white/15",
    check: "text-[#FFE733]",
  },
} as const;

export function Packages() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-12 sm:py-16">
      <Reveal>
        <p className="font-sans text-xs font-bold tracking-[0.16em] text-[#111]/45 uppercase">
          Our packages
        </p>
        <h2 className="mt-3 font-sans text-[clamp(2rem,4vw,3rem)] leading-[1.1] font-medium tracking-[-0.03em] text-[#111]">
          Several ways you can get started
        </h2>
      </Reveal>

      <Reveal stagger className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
        {tiers.map((tier) => {
          const t = themes[tier.theme];
          return (
            <RevealItem
              key={tier.name}
              className={`rounded-xl border p-2 ${t.outer}`}
            >
              <div
                className={`flex h-full flex-col gap-8 rounded-lg border p-6 ${t.inner}`}
              >
                <div>
                  <span className={t.marker}>
                    <MarkerIcon />
                  </span>
                  <h3
                    className={`mt-2 font-sans text-2xl font-bold tracking-[-0.04em] ${t.title}`}
                  >
                    {tier.name}
                  </h3>
                  <p
                    className={`mt-2 font-geist text-base tracking-[-0.02em] ${t.blurb}`}
                  >
                    {tier.blurb}
                  </p>
                </div>

                <ul className="flex flex-col gap-2">
                  {tier.features.map((feature, i) => (
                    <li key={feature}>
                      {i > 0 ? (
                        <span
                          aria-hidden
                          className={`mb-2 block h-px w-full ${t.divider}`}
                        />
                      ) : null}
                      <div className="flex items-center gap-1.5">
                        <span className={`shrink-0 ${t.check}`}>
                          <CheckIcon />
                        </span>
                        <span
                          className={`font-geist text-lg tracking-[-0.03em] ${t.feature}`}
                        >
                          {feature}
                        </span>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </RevealItem>
          );
        })}
      </Reveal>

      <Reveal className="mt-6">
        <div className="relative overflow-hidden rounded-2xl bg-[#1B46F4] px-8 py-12 sm:px-14 sm:py-14">
          {/* 3D GACKS logo art bleeding off the top/right edge of the banner. */}
          <Image
            src="/software/cta-art.png"
            alt=""
            width={1670}
            height={942}
            className="pointer-events-none absolute top-1/2 right-[-8%] hidden w-[58%] max-w-none -translate-y-1/2 select-none lg:block"
          />

          <div className="relative z-10">
            <h3 className="max-w-md font-sans text-[clamp(1.875rem,3vw,3rem)] leading-[1.05] font-medium tracking-[-0.03em] text-white">
              Need something specific?
            </h3>
            <p className="mt-5 max-w-sm font-geist text-lg tracking-[-0.02em] text-white/95">
              Contact us and let&apos;s get started on your project in a matter
              of days.
            </p>
            <Link
              href="/contact"
              className="mt-8 inline-flex items-center gap-2 rounded-lg bg-[#FFE733] px-5 py-3 font-geist text-lg font-semibold tracking-[-0.02em] text-[#111] transition duration-150 ease-out hover:bg-yellow-300 active:scale-[0.97]"
            >
              Start a Project
              <span aria-hidden="true">↗</span>
            </Link>
          </div>
        </div>
      </Reveal>
    </section>
  );
}

function MarkerIcon() {
  return (
    <svg
      width={30}
      height={30}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0z" />
      <circle cx="12" cy="10" r="3" />
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg
      width={22}
      height={22}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <polyline points="20 6 9 17 4 12" />
    </svg>
  );
}
