"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import { motion, type Variants } from "framer-motion";
import { Reveal, RevealItem } from "@/components/ui/reveal";
import { WipeArrow } from "@/components/ui/wipe-button";
import { easeOut } from "@/lib/motion";

// Four 360×458 cards sit edge-to-edge across the 1440 artboard (4 × 360 =
// 1440), so the row is full-bleed rather than living inside the 1312 content
// column. Each card keeps that aspect ratio and its artwork is placed as a
// percentage of the card box — that is what makes the screenshots overflow and
// clip exactly as they do in Figma.

export type ServiceCard = {
  /** Defaults to the card's 1-based position, zero-padded ("01", "02", …). */
  number?: string;
  /** Destination for the full card. */
  href?: string;
  title: ReactNode;
  /** Optional supporting line under the title. */
  body?: ReactNode;
  /**
   * Resting card colour. Defaults to "light". "light-static-bg" opts a card
   * out of the hover treatment entirely — background and text stay put.
   */
  tone?: "light" | "blue" | "light-static-bg";
  /**
   * Artwork for the card. Position it with `absolute` + percentage insets —
   * the wrapper is `inset-0` on the card box, so percentages resolve against
   * the 360×458 card exactly as they do on the Figma artboard.
   */
  art: ReactNode;
};

type ServicesSectionProps = {
  /** Small uppercase label above the heading. */
  eyebrow: string;
  heading: ReactNode;
  /** Supporting line opposite the heading. Omit for a heading-only header. */
  description?: ReactNode;
  /**
   * Vertical breathing room. "default" is the airy homepage rhythm; "tight"
   * matches the denser stacking of the /websites artboard.
   */
  spacing?: "default" | "tight";
  /** Render the full-bleed card row without the usual section introduction. */
  cardsOnly?: boolean;
  services: ServiceCard[];
};

// Hover: the card flips to a deeper colour and the artwork lifts, tilts and
// grows a touch — the movement is what sells it, the colour alone reads as a
// flat swap. Cards that already rest on brand blue deepen instead of flipping.
const tones = {
  light: {
    card: {
      rest: { backgroundColor: "#FBFBFA", borderColor: "#E3E4E4" },
      hover: { backgroundColor: "#1B46F4", borderColor: "#1B46F4" },
    } satisfies Variants,
    number: "text-[#111] group-hover:text-white",
    title: "text-[#111] group-hover:text-white",
    body: "text-[#111]/50 group-hover:text-[#F6F8FF]",
    arrow: "text-white",
  },
  "light-static-bg": {
    card: {
      rest: { backgroundColor: "#FBFBFA", borderColor: "#E3E4E4" },
      hover: { backgroundColor: "#FBFBFA", borderColor: "#E3E4E4" },
    } satisfies Variants,
    number: "text-[#111]",
    title: "text-[#111]",
    body: "text-[#111]/50",
    arrow: "text-[#111]",
  },
  blue: {
    card: {
      rest: { backgroundColor: "#1B46F4", borderColor: "#E3E4E4" },
      hover: { backgroundColor: "#1739CC", borderColor: "#1739CC" },
    } satisfies Variants,
    number: "text-white",
    title: "text-white",
    body: "text-[#F6F8FF]",
    arrow: "text-white",
  },
} as const;

const artHover: Variants = {
  rest: { y: 0, rotate: 0, scale: 1 },
  hover: { y: -22, rotate: -1.5, scale: 1.03 },
};

const hoverTransition = { duration: 0.45, ease: easeOut };

function ServiceCardLink({
  href,
  label,
  children,
}: {
  href?: string;
  label: string;
  children: ReactNode;
}) {
  if (!href) return children;

  return (
    <Link href={href} aria-label={label} className="block h-full">
      {children}
    </Link>
  );
}

export function ServicesSection({
  eyebrow,
  heading,
  description,
  spacing = "default",
  cardsOnly = false,
  services,
}: ServicesSectionProps) {
  return (
    <section
      className={`bg-white ${
        cardsOnly
          ? "pt-[4.7rem]"
          : spacing === "tight"
            ? "py-12 sm:py-16"
            : "py-24 lg:py-32"
      }`}
    >
      {!cardsOnly ? (
        <Reveal className="mx-auto max-w-[1440px] px-6 lg:px-16">
          <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="font-sans text-sm font-bold tracking-[0.1em] text-[#111]/45 uppercase">
                {eyebrow}
              </p>
              <h2 className="mt-3 max-w-[421px] font-sans text-[clamp(2rem,3.33vw,3rem)] leading-[1.05] font-medium tracking-[-0.05em] text-[#111]">
                {heading}
              </h2>
            </div>
            {description ? (
              <p className="max-w-[343px] font-geist text-[clamp(1rem,1.25vw,1.125rem)] leading-relaxed tracking-[-0.03em] text-[#111]/50 lg:text-right">
                {description}
              </p>
            ) : null}
          </div>
        </Reveal>
      ) : null}

      {/* Mobile keeps the cards on one swipeable row: each card is 80% of the
          viewport so the next one always peeks in from the right, and the
          gradient below fades that edge so the row reads as scrollable rather
          than clipped. From sm up it snaps back to the Figma grid. */}
      <div className="relative">
        <Reveal
          stagger
          className={`${cardsOnly ? "mt-0" : "mt-16"} flex snap-x snap-mandatory scroll-px-6 gap-3 overflow-x-auto px-6 scrollbar-none sm:grid sm:grid-cols-2 sm:gap-0 sm:overflow-visible sm:px-0 lg:grid-cols-4 [&::-webkit-scrollbar]:hidden`}
        >
          {services.map((service, index) => {
            const number = service.number ?? String(index + 1).padStart(2, "0");
            const tone = tones[service.tone ?? "light"];

            return (
              <RevealItem
                key={number}
                className="aspect-[360/458] w-[80%] shrink-0 snap-start sm:w-auto sm:shrink"
              >
                <ServiceCardLink
                  href={service.href}
                  label={`Learn more about ${
                    typeof service.title === "string"
                      ? service.title
                      : `service ${number}`
                  }`}
                >
                  <motion.div
                    initial="rest"
                    animate="rest"
                    whileHover="hover"
                    variants={tone.card}
                    transition={hoverTransition}
                    className="group relative h-full w-full overflow-hidden rounded-2xl border sm:rounded-none"
                  >
                  <div className="relative z-10 px-[8.6%] pt-[7.2%]">
                    <div className="flex items-start justify-between">
                      <div>
                        <p
                          className={`font-sans text-[clamp(1.125rem,1.39vw,1.25rem)] leading-[0.795] font-bold tracking-[-0.04em] transition-colors duration-300 ease-out ${tone.number}`}
                        >
                          {number}
                        </p>
                        <h3
                          className={`mt-[4.8%] font-sans text-[clamp(1.5rem,2.22vw,2rem)] leading-[0.937] font-medium tracking-[-0.04em] transition-colors duration-300 ease-out ${tone.title}`}
                        >
                          {service.title}
                        </h3>
                      </div>
                      <span
                        aria-hidden="true"
                        className={`text-lg opacity-0 transition-opacity duration-300 ease-out group-hover:opacity-100 ${tone.arrow}`}
                      >
                        <WipeArrow />
                      </span>
                    </div>

                    {/* 283 of the 360 card in Figma; the wrapper's content box is
                        already 82.8% of the card, so 95% of it lands on 78.6%. */}
                    {service.body ? (
                      <p
                        className={`mt-5 max-w-[95%] font-geist text-[clamp(0.9375rem,1.18vw,1.0625rem)] leading-normal tracking-[-0.03em] transition-colors duration-300 ease-out ${tone.body}`}
                      >
                        {service.body}
                      </p>
                    ) : null}
                  </div>

                  {/* inset-0 so the artwork keeps resolving its percentages against
                      the card box — the wrapper only exists to carry the transform. */}
                  <motion.div
                    variants={artHover}
                    transition={hoverTransition}
                    className="absolute inset-0"
                  >
                    {service.art}
                  </motion.div>
                  </motion.div>
                </ServiceCardLink>
              </RevealItem>
            );
          })}
        </Reveal>

        {/* Right-edge fade: the only static cue that the row keeps going. */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 w-10 bg-linear-to-l from-white to-transparent sm:hidden"
        />
      </div>
    </section>
  );
}
