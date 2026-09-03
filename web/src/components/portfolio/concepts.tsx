"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Reveal, RevealItem } from "@/components/ui/reveal";
import { easeOut } from "@/lib/motion";

// Concept work — Figma directions that were not shipped, kept separate from the
// built projects above so nothing here reads as a delivered site. Note the mix:
// some are speculative, but others (TripAlly, Deluxe Interiors, Freshly Dropped)
// are alternative directions for briefs that shipped differently, so the copy
// cannot claim these are all our own unbuilt ideas.
//
// Tiles are uniform and cropped; the lightbox is where a frame is actually
// legible, which is why every tile opens one.
//
// To add a concept:
//   1. Convert the Figma PNG export to WebP and upload it to the asset bucket
//      under /concept/ (see public/portfolio/concepts/README.md).
//   2. Add an entry below, with its real pixel size. Order here is page order.
// The section renders nothing while this list is empty.

type Concept = {
  /** Absolute URL on the R2 asset bucket (allow-listed in next.config.mjs). */
  src: string;
  /** Intrinsic pixel size. The lightbox lays these out by width and lets tall
   *  frames scroll, so it needs the real ratio rather than a fixed box. */
  width: number;
  height: number;
  title: string;
  /** Sector label on the tile. */
  category: string;
  /** Optional second line, shown in the lightbox caption only. */
  note?: string;
};

// Ordered so dark and light frames alternate down the three-column grid rather
// than clumping — six dark mockups in a row reads as a mistake.
const concepts: Concept[] = [
  {
    src: "https://assets.gacksconsulting.com/concept/aether.webp",
    width: 1440,
    height: 2871,
    title: "Aether",
    category: "Smart home SaaS",
    note: "Home automation and security, pitched on calm rather than gadgetry.",
  },
  {
    src: "https://assets.gacksconsulting.com/concept/capalyze.webp",
    width: 1440,
    height: 1428,
    title: "Capalyze",
    category: "AI analytics",
    note: "A redesign for an AI agent that answers data questions in charts.",
  },
  {
    src: "https://assets.gacksconsulting.com/concept/spectra.webp",
    width: 1920,
    height: 2465,
    title: "Spectra",
    category: "Cybersecurity",
    note: "Enterprise security, with the threat surface laid out as one story.",
  },
  {
    src: "https://assets.gacksconsulting.com/concept/frill.webp",
    width: 1440,
    height: 943,
    title: "Frill",
    category: "AI meeting notes",
    note: "Note-taking that gets out of the way of the conversation.",
  },
  {
    src: "https://assets.gacksconsulting.com/concept/opsly.webp",
    width: 1440,
    height: 1080,
    title: "Opsly",
    category: "Operations platform",
    note: "Tasks, incidents and handovers for teams that run on checklists.",
  },
  {
    src: "https://assets.gacksconsulting.com/concept/freshly-dropped.webp",
    width: 1440,
    height: 3880,
    title: "Freshly Dropped",
    category: "Meal planning app",
    note: "Recipe boxes and a companion app, sold on the joy of the food.",
  },
  {
    src: "https://assets.gacksconsulting.com/concept/tripally-landing.webp",
    width: 1440,
    height: 6024,
    title: "TripAlly Landing",
    category: "Travel platform",
    note: "The first full-length landing concept for the AI trip planner.",
  },
  {
    src: "https://assets.gacksconsulting.com/concept/deluxe-interiors.webp",
    width: 1440,
    height: 4138,
    title: "Deluxe Interiors",
    category: "Interior design",
    note: "An editorial treatment for an award-winning studio's portfolio.",
  },
  {
    src: "https://assets.gacksconsulting.com/concept/reply-guard.webp",
    width: 1440,
    height: 1080,
    title: "ReplyGuard",
    category: "Support QA",
    note: "Every support reply reviewed before it reaches the customer.",
  },
  {
    src: "https://assets.gacksconsulting.com/concept/brew-house.webp",
    width: 1440,
    height: 1003,
    title: "Brew House",
    category: "Coffee shop",
    note: "A neighbourhood roastery, led with the room rather than the menu.",
  },
  {
    src: "https://assets.gacksconsulting.com/concept/tripally-refresh.webp",
    width: 1440,
    height: 2026,
    title: "TripAlly Refresh",
    category: "Travel platform",
    note: "A second pass at the same brief, opening on the destination.",
  },
];

// Below this width-to-height ratio a frame is a full-page mockup rather than a
// single screen, so the lightbox says it scrolls.
const TALL_RATIO = 0.9;

const TILE_ASPECT = "aspect-[4/3]";

/** Frames are dense, so the caption carries the only text that has to be read. */
function Lightbox({
  concepts: items,
  index,
  onClose,
  onStep,
}: {
  concepts: Concept[];
  index: number;
  onClose: () => void;
  onStep: (delta: number) => void;
}) {
  const reduceMotion = useReducedMotion();
  const panelRef = useRef<HTMLDivElement>(null);
  const concept = items[index];

  // Escape closes, arrows walk the set. Bound to the document rather than the
  // panel so it works before focus lands and after a click on the backdrop.
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
      if (event.key === "ArrowRight") onStep(1);
      if (event.key === "ArrowLeft") onStep(-1);
    };

    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [onClose, onStep]);

  // The page behind is a pinned scroll experience, so letting it move while the
  // overlay is up would step the timeline underneath.
  useEffect(() => {
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, []);

  useEffect(() => {
    panelRef.current?.focus();
  }, []);

  const transition = { duration: reduceMotion ? 0 : 0.28, ease: easeOut };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={transition}
      onClick={onClose}
      className="fixed inset-0 z-100 flex flex-col items-center justify-center gap-6 bg-[#0A090B]/94 p-4 backdrop-blur-sm sm:p-8"
    >
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-label={`${concept.title} — concept design`}
        tabIndex={-1}
        // Clicks inside the panel must not fall through to the backdrop.
        onClick={(event) => event.stopPropagation()}
        className="flex min-h-0 w-full max-w-[1100px] flex-1 flex-col items-center justify-center gap-5 focus:outline-none"
      >
        <motion.div
          key={concept.src}
          initial={{ opacity: 0, scale: reduceMotion ? 1 : 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={transition}
          className="min-h-0 w-full flex-1 overflow-y-auto overscroll-contain rounded-xl bg-white"
        >
          <Image
            src={concept.src}
            alt={`${concept.title} concept design by GACKS`}
            width={concept.width}
            height={concept.height}
            sizes="(min-width: 1100px) 1100px, 92vw"
            // Straight off the bucket. A 1440×6024 source is an expensive
            // transform for the VPS to run (see the note in next.config.mjs),
            // and here we want the full frame anyway, so there is nothing to
            // gain by resizing it.
            unoptimized
            // Deliberately not `priority`: the overlay only mounts on click, so
            // a preload hint would fetch a half-megabyte frame during initial
            // page load and put it in the running for LCP.
            className="h-auto w-full"
          />
        </motion.div>

        <div className="flex w-full shrink-0 flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
          <div>
            <p className="font-geist text-xs font-semibold tracking-[0.1em] text-white/45 uppercase">
              {concept.category}
            </p>
            <h3 className="mt-1.5 font-sans text-2xl font-medium tracking-[-0.04em] text-white">
              {concept.title}
            </h3>
            {concept.note ? (
              <p className="mt-1.5 max-w-[52ch] font-geist text-sm leading-relaxed text-white/55">
                {concept.note}
              </p>
            ) : null}
            {concept.width / concept.height < TALL_RATIO ? (
              <p className="mt-1.5 font-geist text-xs text-white/40">
                Scroll the frame to see the full page.
              </p>
            ) : null}
          </div>

          <div className="flex items-center gap-3">
            <p className="font-geist text-sm tabular-nums text-white/45">
              {String(index + 1).padStart(2, "0")} / {String(items.length).padStart(2, "0")}
            </p>
            <button
              type="button"
              onClick={() => onStep(-1)}
              aria-label="Previous concept"
              className="grid size-10 place-items-center rounded-lg border border-white/20 text-white transition-colors hover:border-white hover:bg-white hover:text-[#111] focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <Chevron className="rotate-180" />
            </button>
            <button
              type="button"
              onClick={() => onStep(1)}
              aria-label="Next concept"
              className="grid size-10 place-items-center rounded-lg border border-white/20 text-white transition-colors hover:border-white hover:bg-white hover:text-[#111] focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <Chevron />
            </button>
          </div>
        </div>
      </div>

      <button
        type="button"
        onClick={onClose}
        aria-label="Close"
        className="absolute top-4 right-4 grid size-10 place-items-center rounded-lg text-white/70 transition-colors hover:bg-white/10 hover:text-white focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:top-6 sm:right-6"
      >
        <svg
          aria-hidden="true"
          viewBox="0 0 20 20"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          className="size-5"
        >
          <path d="M5 5l10 10M15 5L5 15" />
        </svg>
      </button>
    </motion.div>
  );
}

function Chevron({ className = "" }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`size-4 ${className}`}
    >
      <path d="M7.5 4.5 13 10l-5.5 5.5" />
    </svg>
  );
}

export function Concepts() {
  const [open, setOpen] = useState<number | null>(null);
  const tileRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const close = useCallback(() => {
    setOpen((current) => {
      // Hand focus back to the tile that opened the overlay.
      if (current !== null) tileRefs.current[current]?.focus();
      return null;
    });
  }, []);

  const step = useCallback((delta: number) => {
    setOpen((current) => {
      if (current === null) return current;
      const next = (current + delta + concepts.length) % concepts.length;
      return next;
    });
  }, []);

  if (concepts.length === 0) return null;

  return (
    <section className="bg-[#fbfbfa] py-20 sm:py-28">
      <div className="mx-auto w-full max-w-[1440px] px-6 sm:px-12 lg:px-16">
        <Reveal>
          <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="font-sans text-sm font-bold tracking-[0.1em] text-[#111]/45 uppercase">
                -Concepts
              </p>
              <h2 className="mt-4 max-w-[640px] font-sans text-[clamp(2rem,3.33vw,3rem)] leading-[1.05] font-medium tracking-[-0.05em] text-[#111]">
                Ideas we&rsquo;d love to{" "}
                <span className="font-serif italic tracking-[-0.02em] text-[#1B46F4]">
                  build.
                </span>
              </h2>
            </div>

            <p className="max-w-[343px] font-geist text-[clamp(1rem,1.25vw,1.125rem)] leading-relaxed tracking-[-0.03em] text-[#111]/50 lg:text-right">
              Directions we explored in Figma and never shipped — some from
              client briefs, some purely ours. Tap any frame to see the full
              page.
            </p>
          </div>
        </Reveal>

        <Reveal
          stagger
          className="mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-3"
        >
          {concepts.map((concept, index) => (
            <RevealItem key={concept.src}>
              <button
                type="button"
                ref={(node) => {
                  tileRefs.current[index] = node;
                }}
                onClick={() => setOpen(index)}
                aria-label={`View the ${concept.title} concept full size`}
                className="group block w-full cursor-zoom-in overflow-hidden rounded-2xl border border-[#111]/10 bg-white text-left transition-colors duration-300 ease-out hover:border-[#1B46F4]/40 focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111]"
              >
                <div className={`relative ${TILE_ASPECT} overflow-hidden`}>
                  {/* Optimized, not unoptimized: a tile is ~448px wide and the
                      sources are full-page mockups up to 549KB, so serving the
                      originals here would pull ~2.7MB for eleven thumbnails.
                      No `priority` anywhere in this section — it sits far below
                      the fold, so every tile must stay lazy and out of the LCP
                      candidate set. */}
                  <Image
                    src={concept.src}
                    alt={`${concept.title} concept design by GACKS`}
                    fill
                    quality={85}
                    sizes="(min-width: 1024px) 448px, (min-width: 640px) 46vw, 88vw"
                    loading="lazy"
                    className="object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                  />
                </div>

                <div className="flex items-center justify-between gap-4 px-5 py-4">
                  <div className="min-w-0">
                    <p className="font-geist text-xs font-semibold tracking-[0.08em] text-[#111]/40 uppercase">
                      {concept.category}
                    </p>
                    <h3 className="mt-1 truncate font-sans text-xl font-medium tracking-[-0.04em] text-[#111]">
                      {concept.title}
                    </h3>
                  </div>

                  <span
                    aria-hidden="true"
                    className="grid size-8 shrink-0 place-items-center rounded-lg border border-[#111]/10 text-[#111]/40 transition-colors duration-300 ease-out group-hover:border-[#1B46F4] group-hover:bg-[#1B46F4] group-hover:text-white"
                  >
                    <svg
                      viewBox="0 0 20 20"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="size-4"
                    >
                      <path d="M12 3h5v5M8 17H3v-5M17 3l-6 6M3 17l6-6" />
                    </svg>
                  </span>
                </div>
              </button>
            </RevealItem>
          ))}
        </Reveal>
      </div>

      <AnimatePresence>
        {open !== null ? (
          <Lightbox
            concepts={concepts}
            index={open}
            onClose={close}
            onStep={step}
          />
        ) : null}
      </AnimatePresence>
    </section>
  );
}
