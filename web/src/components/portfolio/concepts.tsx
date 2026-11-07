"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useT, type T } from "@/lib/i18n";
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

export type Concept = {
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
export const concepts: Concept[] = [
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

// French category and note, keyed by title. Titles are product names.
const fr: Record<string, { category: string; note: string }> = {
  Aether: { category: "SaaS de maison connectée", note: "Domotique et sécurité, présentées sous le signe du calme plutôt que de la gadgétisation." },
  Capalyze: { category: "Analyse par IA", note: "Une refonte pour un agent IA qui répond aux questions sur les données avec des graphiques." },
  Spectra: { category: "Cybersécurité", note: "Sécurité d’entreprise, avec la surface de menace racontée comme une seule histoire." },
  Frill: { category: "Notes de réunion par IA", note: "Une prise de notes qui s’efface devant la conversation." },
  Opsly: { category: "Plateforme d’opérations", note: "Tâches, incidents et passations pour les équipes qui fonctionnent avec des checklists." },
  "Freshly Dropped": { category: "Application de planification de repas", note: "Des box de recettes et une application compagnon, vendues sur le plaisir de manger." },
  "TripAlly Landing": { category: "Plateforme de voyage", note: "Le premier concept de page d’atterrissage complète pour le planificateur de voyages IA." },
  "Deluxe Interiors": { category: "Design d’intérieur", note: "Un traitement éditorial pour le portfolio d’un studio primé." },
  ReplyGuard: { category: "Contrôle qualité du support", note: "Chaque réponse du support est relue avant d’atteindre le client." },
  "Brew House": { category: "Café", note: "Une torréfaction de quartier, présentée par le lieu plutôt que par la carte." },
  "TripAlly Refresh": { category: "Plateforme de voyage", note: "Une deuxième approche du même brief, s’ouvrant sur la destination." },
};

/** The concept list with category and note in the visitor's language. */
export function getConcepts(t: T): Concept[] {
  return concepts.map((c) => {
    const f = fr[c.title];
    if (!f) return c;
    return { ...c, category: t(c.category, f.category), note: c.note ? t(c.note, f.note) : c.note };
  });
}

// Below this width-to-height ratio a frame is a full-page mockup rather than a
// single screen, so the lightbox says it scrolls.
const TALL_RATIO = 0.9;

const TILE_ASPECT = "aspect-[4/3]";

/** Frames are dense, so the caption carries the only text that has to be read. */
export function Lightbox({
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
  const t = useT();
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
        aria-label={t(`${concept.title} — concept design`, `${concept.title} — concept de design`)}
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
            alt={t(`${concept.title} concept design by GACKS`, `Concept de design ${concept.title} par GACKS`)}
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
            <p className="font-geist text-sm text-white/55">
              {concept.category}
            </p>
            <h3 className="mt-1.5 font-sans text-2xl font-medium tracking-[-0.02em] text-white">
              {concept.title}
            </h3>
            {concept.note ? (
              <p className="mt-1.5 max-w-[52ch] font-geist text-sm leading-relaxed text-white/55">
                {concept.note}
              </p>
            ) : null}
            {concept.width / concept.height < TALL_RATIO ? (
              <p className="mt-1.5 font-geist text-xs text-white/40">
                {t("Scroll the frame to see the full page.", "Faites défiler le cadre pour voir la page entière.")}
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
              aria-label={t("Previous concept", "Concept précédent")}
              className="grid size-10 place-items-center rounded-lg border border-white/20 text-white transition-colors hover:border-white hover:bg-white hover:text-[#111] focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <Chevron className="rotate-180" />
            </button>
            <button
              type="button"
              onClick={() => onStep(1)}
              aria-label={t("Next concept", "Concept suivant")}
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
        aria-label={t("Close", "Fermer")}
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
