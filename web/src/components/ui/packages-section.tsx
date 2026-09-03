import type { ReactNode } from "react";
import { Reveal, RevealItem } from "@/components/ui/reveal";
import { CtaSection } from "@/components/ui/cta-section";

export type PackageTier = {
  name: string;
  blurb: string;
  price?: string;
  features: string[];
  theme: "light" | "dark" | "blue";
};

/** Props forwarded to the shared <CtaSection> banner; all optional. */
export type PackagesBanner = {
  heading?: ReactNode;
  description?: ReactNode;
  ctaLabel?: string;
  ctaHref?: string;
};

type PackagesSectionProps = {
  /** Small uppercase label above the heading. */
  eyebrow: string;
  heading: ReactNode;
  tiers: PackageTier[];
  /** Header alignment. Defaults to "left". */
  align?: "left" | "center";
  /** Shared blue CTA banner below the tiers. Omit to render the tiers alone. */
  banner?: PackagesBanner;
};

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

export function PackagesSection({
  eyebrow,
  heading,
  tiers,
  align = "left",
  banner,
}: PackagesSectionProps) {
  return (
    <>
      {/* The pricing anchor for every service page's hero button. Used once per
          page, so a fixed id is safe. scroll-mt clears the fixed header, which
          would otherwise sit on top of the heading you just jumped to. */}
      <section
        id="pricing"
        className="mx-auto max-w-6xl scroll-mt-24 px-6 py-12 sm:py-16"
      >
        <Reveal className={align === "center" ? "text-center" : undefined}>
          <p className="font-sans text-xs font-bold tracking-[0.16em] text-[#111]/45 uppercase">
            {eyebrow}
          </p>
          <h2 className="mt-3 font-sans text-[clamp(2rem,4vw,3rem)] leading-[1.1] font-medium tracking-[-0.03em] text-[#111]">
            {heading}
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
                    {tier.price ? (
                      <p
                        className={`mt-2 font-sans text-2xl font-bold tracking-[-0.04em] ${t.title}`}
                      >
                        {tier.price}
                      </p>
                    ) : null}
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
      </section>

      {banner ? <CtaSection {...banner} /> : null}
    </>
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
