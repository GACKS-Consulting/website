"use client";

import { Fragment, useEffect, useState } from "react";
import { motion, MotionConfig } from "framer-motion";
import Image from "next/image";
import {
  badgePop,
  fadeUpAfter,
  wordReveal,
  wordRevealStagger,
} from "@/lib/motion";
import { GetInTouchButton } from "@/components/ui/get-in-touch-button";
import { ViewOurWorksButton } from "@/components/ui/view-our-works-button";
import {
  HeroBadge,
  badgeTilt,
  type BadgeKind,
} from "@/components/home/hero-badges";
import WebThreads from "@/components/WebThreads";

// Behind the copy, WebThreads paints a fan of brand-coloured filaments that
// pinches at the centre of the section and blooms out to both edges. It lives at
// -z-10 inside this section's own stacking context (hence `isolate`), above the
// white background and below every bit of copy.
//
// Two nested masks keep it out of the way of the words, and the order matters —
// each element carries exactly one mask, because `mask-composite` for combining
// two on a single element is still uneven across browsers:
//
//   outer → fades the field out before the section's bottom edge, so it dissolves
//           into white rather than butting into the Services section.
//   inner → punches a soft elliptical hole over the copy column. The fan's pinch
//           point sits inside that hole, which is the whole trick: you see the
//           rays spreading away on both sides and never the busy origin.

// The field is desktop-only. On a phone the copy column is the full width, so
// the hole would swallow the entire effect and the GPU cost would buy nothing.
const DESKTOP_QUERY = "(min-width: 768px)";

const BOTTOM_FADE =
  "linear-gradient(to bottom, black 0%, black 74%, transparent 100%)";

// Sized against the actual copy block, not by eye: opaque across the headline,
// subhead and buttons, ramping to clear by the time it reaches the band below
// them. Any larger and it swallows the field entirely — an earlier pass at
// 50%/34% left nothing but wisps in the corners.
const COPY_HOLE =
  "radial-gradient(ellipse 50% 34% at 50% 38%, transparent 0%, transparent 60%, black 100%)";

// Coverage per thread colour: blue, yellow, ink. Ink is held right down — at
// anything near parity a near-black filament stops reading as a brand accent and
// starts reading as a drop shadow of the blue arc beside it, which is exactly how
// it looked at 1.0. The same weighting hero-pixel-field.tsx settled on.
//
// Module-level so the reference is stable; an inline literal would tear down and
// rebuild the WebGL context on every render.
const THREAD_WEIGHTS: [number, number, number] = [0.9, 1, 0.3];

// The headline as segments so each one can be revealed on its own clock. Badges
// sit *before* the noun they mark, which is how the reference reads ("hundreds
// of [Aa] fonts") and it keeps punctuation attached to its word.
//
// Only the strings carry the accessible name, so the <h1> still reads as one
// clean sentence to a screen reader; every tile is aria-hidden.
type Segment = string | { badge: BadgeKind };

const HEADLINE: Segment[] = [
  "One",
  "team",
  "for",
  "your",
  { badge: "brand" },
  "brand,",
  "your",
  { badge: "website" },
  "website,",
  "and",
  "the",
  { badge: "software" },
  "software",
  "behind",
  "them.",
];

// Absolute delays, tuned to land each block just as the headline's cascade
// finishes (15 segments × 0.05s stagger + 0.08s lead ≈ 0.83s).
const SUBHEAD_IN = 0.62;
const BUTTONS_IN = 0.78;
const TRUSTED_IN = 0.94;

export function HomeHero() {
  const [showThreads, setShowThreads] = useState(false);

  useEffect(() => {
    const desktop = window.matchMedia(DESKTOP_QUERY);
    const update = () => setShowThreads(desktop.matches);

    update();
    desktop.addEventListener("change", update);
    return () => desktop.removeEventListener("change", update);
  }, []);

  return (
    <section className="relative isolate overflow-hidden bg-white pt-[10.4rem] pb-12 sm:pt-[11.5rem] sm:pb-20">
      {showThreads ? (
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 -z-10"
          style={{ maskImage: BOTTOM_FADE, WebkitMaskImage: BOTTOM_FADE }}
        >
          <div
            className="h-full w-full"
            style={{ maskImage: COPY_HOLE, WebkitMaskImage: COPY_HOLE }}
          >
            <WebThreads
              color1="#1B46F4"
              color2="#FACC15"
              color3="#0A090B"
              colorWeights={THREAD_WEIGHTS}
              speed={0.085}
              threadCount={7}
              frequency={1.6}
              // A centre fan converges to a knot on the centre line, and that
              // knot is the one thing that must not land on the copy or the
              // CTA — parked below the buttons it read as a grey smudge across
              // both. So it sits high, buried inside the lens, and what shows
              // is only the arcs blooming out of it to the sides and below.
              spread={0.46}
              taper={1.15}
              position={0.62}
              fanMode="center"
              glow={0.022}
              falloff={0.25}
              thickness={1.5}
              brightness={1}
              opacity={1}
              mirror
              shimmer={false}
              grain
              grainIntensity={0.04}
              mouseInteraction
              mouseStrength={0.25}
            />
          </div>
        </div>
      ) : null}

      <MotionConfig reducedMotion="user">
        <div className="mx-auto max-w-[1240px] px-6 text-center">
          <motion.h1
            variants={wordRevealStagger}
            initial="hidden"
            animate="visible"
            className="mx-auto font-sans text-[clamp(2.7rem,4.45vw,4rem)] leading-[0.863] font-bold tracking-[-0.05em] text-[#111]"
          >
            {HEADLINE.map((segment, index) => (
              <Fragment key={index}>
                {typeof segment === "string" ? (
                  // inline-block so the rise and the blur have a box to act on;
                  // a bare inline span would ignore both.
                  <motion.span variants={wordReveal} className="inline-block">
                    {segment}
                  </motion.span>
                ) : (
                  <motion.span
                    variants={badgePop}
                    custom={badgeTilt[segment.badge]}
                    className="inline-block"
                  >
                    <HeroBadge kind={segment.badge} />
                  </motion.span>
                )}
                {index < HEADLINE.length - 1 ? " " : null}
              </Fragment>
            ))}
          </motion.h1>

          <motion.p
            variants={fadeUpAfter(SUBHEAD_IN)}
            initial="hidden"
            animate="visible"
            className="mx-auto mt-7 max-w-[592px] font-sans text-[clamp(1rem,1.25vw,1.125rem)] leading-normal font-medium tracking-[-0.01em] text-[#111]/75"
          >
            Instead of hiring a designer, a developer, and someone to fix it
            later, work with GACKS.
          </motion.p>

          <motion.div
            variants={fadeUpAfter(BUTTONS_IN)}
            initial="hidden"
            animate="visible"
            className="mt-5 flex flex-wrap items-center justify-center gap-[13px]"
          >
            <GetInTouchButton />
            <ViewOurWorksButton label="View our Portfolio" />
          </motion.div>

          <motion.div
            variants={fadeUpAfter(TRUSTED_IN)}
            initial="hidden"
            animate="visible"
            className="mt-[4.25rem] flex items-center justify-center gap-5 sm:gap-6"
          >
            <span className="font-sans text-sm font-medium tracking-[-0.02em] text-[#111]/50">
              Trusted by
            </span>
            <Image
              src="/home/trusted-client-01.png"
              alt="GACKS client"
              width={117}
              height={32}
              className="h-8 w-auto object-contain"
            />
            <Image
              src="/home/trusted-client-02.png"
              alt="GACKS client"
              width={84}
              height={28}
              className="h-7 w-auto object-contain"
            />
            <Image
              src="/home/trusted-client-03.png"
              alt="GACKS client"
              width={86}
              height={38}
              className="h-8 w-auto object-contain"
            />
          </motion.div>
        </div>
      </MotionConfig>
    </section>
  );
}
