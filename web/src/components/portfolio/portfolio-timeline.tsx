"use client";

import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useTransform,
} from "framer-motion";
import Image from "next/image";
import { useLocale } from "next-intl";
import { useT } from "@/lib/i18n";
import { easeOut } from "@/lib/motion";
import { ImagePlaceholder } from "@/components/ui/image-placeholder";
import { TagChips } from "@/components/v2/tag-chips";

type Shot = {
  src: string;
  width: number;
  height: number;
};

type Project = {
  name: string;
  blurb: string;
  tags: string[];
  description: string;
  /** Carousel screens. Rendered at a uniform height, width follows the ratio. */
  shots?: Shot[];
};

type Year = {
  year: string;
  projects: Project[];
};

const timeline: Year[] = [
  {
    year: "2026",
    projects: [
      {
        name: "Fishly",
        blurb: "End to End Seafood Platform",
        tags: ["ERP", "Mobile", "Web Dashboard", "AI Integration"],
        description:
          "Fishly is a supply-chain and procurement platform that brings inventory, orders, purchase orders, invoicing, deliveries, suppliers, customers, fleet and warehouse management into one place. Real-time routing, analytics and intelligent procurement tools give teams clearer visibility and faster, more confident decisions.",
        // Dashboards and phone screens alternate so the strip does not run four
        // wide landscape shots together before reaching the mobile ones.
        shots: [
          { src: "/portfolio/fishly-1.png", width: 5996, height: 3748 },
          { src: "/portfolio/fishly-2.png", width: 2952, height: 5804 },
          { src: "/portfolio/fishly-3.png", width: 5972, height: 3732 },
          { src: "/portfolio/fishly-4.png", width: 2952, height: 5812 },
          { src: "/portfolio/fishly-6.png", width: 5880, height: 3676 },
          { src: "/portfolio/fishly-5.png", width: 2632, height: 5424 },
          { src: "/portfolio/fishly-7.png", width: 6012, height: 3760 },
        ],
      },
      {
        name: "Buzz",
        blurb: "Energy insights for better habits",
        tags: ["Energy", "Mobile", "Web Dashboard", "AI Integration"],
        description:
          "Buzz helps people and organisations understand, track and improve their energy use. Clear insights and practical actions make it easier to reduce waste, make smarter decisions and build more sustainable habits over time.",
        shots: [
          { src: "/portfolio/buzz-1.png", width: 1560, height: 3688 },
          { src: "/portfolio/buzz-2.png", width: 1560, height: 3376 },
          { src: "/portfolio/buzz-3.png", width: 1560, height: 3376 },
        ],
      },
      {
        name: "Gently",
        blurb: "Mental health companion app",
        tags: ["Mobile", "AI Chat", "Emotion Detection", "React Native"],
        description:
          "Gently is a mobile mental health support app that combines mood tracking, journaling, community chat, AI support, and emotion detection to help users understand and manage their wellbeing.",
        shots: [
          { src: "/portfolio/gently-1.png", width: 402, height: 874 },
          { src: "/portfolio/gently-2.png", width: 390, height: 844 },
          { src: "/portfolio/gently-3.png", width: 390, height: 844 },
        ],
      },
      {
        name: "AgreeCult",
        blurb: "AI CRM for agriculture",
        tags: ["Salesforce", "Agentforce", "Data Cloud", "AI Agent"],
        description:
          "An AI-powered CRM and smart farming assistant built on the Salesforce ecosystem to help agricultural businesses manage customers, orders, deliveries, and farming recommendations.",
        shots: [
          { src: "/portfolio/agreecult-1.png", width: 1400, height: 1117 },
          { src: "/portfolio/agreecult-2.png", width: 1400, height: 592 },
          { src: "/portfolio/agreecult-3.png", width: 676, height: 1200 },
        ],
      },
      {
        name: "TripAlly",
        blurb: "All-in-one travel planner",
        tags: ["Mobile", "Bookings", "AI Planner", "Maps"],
        description:
          "TripAlly is a travel app that helps people organize their trips from start to finish. Users can look for places to stay, plan where they want to go, chat with others, and save memories from their journeys. It also has a separate area for managing bookings, properties, and messages, so the whole travel experience stays in one place and is easier to handle.",
        shots: [
          { src: "/portfolio/tripally-1.png", width: 390, height: 844 },
          { src: "/portfolio/tripally-2.png", width: 390, height: 844 },
          { src: "/portfolio/tripally-3.png", width: 390, height: 849 },
        ],
      },
      {
        name: "MauGuard",
        blurb: "Infrastructure reporting for Mauritius",
        tags: ["Mobile", "Web Dashboard", "Mapbox", "Civic Tech"],
        description:
          "MauGuard turns everyday commuters into a reporting network for broken infrastructure. Spot a pothole, faulty wire or flooding, take a picture, and a report is created and sent to the right authority. On the other side, a dashboard groups incidents by utility and computes optimised repair routes for CWA, CEB and RDA crews.",
        shots: [
          { src: "/portfolio/mauguard-0.png", width: 1345, height: 703 },
          { src: "/portfolio/mauguard-1.png", width: 390, height: 844 },
          { src: "/portfolio/mauguard-2.png", width: 390, height: 844 },
          { src: "/portfolio/mauguard-3.png", width: 390, height: 844 },
          { src: "/portfolio/mauguard-4.png", width: 390, height: 844 },
          { src: "/portfolio/mauguard-5.png", width: 390, height: 844 },
          { src: "/portfolio/mauguard-6.png", width: 390, height: 844 },
          { src: "/portfolio/mauguard-7.png", width: 390, height: 844 },
          { src: "/portfolio/mauguard-8.png", width: 390, height: 844 },
        ],
      },
      {
        name: "Servis",
        blurb: "On-demand services marketplace",
        tags: ["Mobile", "Marketplace", "Bookings", "Reviews"],
        description:
          "Servis connects clients and freelancers through a streamlined hiring experience. Users can explore services and opportunities, view profiles, post or apply for jobs, manage chats and schedules, and access AI-assisted support in one secure app.",
        shots: [
          { src: "/portfolio/servis-1.png", width: 432, height: 886 },
          { src: "/portfolio/servis-2.png", width: 363, height: 785 },
          { src: "/portfolio/servis-3.png", width: 360, height: 781 },
        ],
      },
    ],
  },
];

// The carousel fills whatever height the card has left, so a project with a
// longer description gets a slightly shorter strip rather than one that crowds
// the bottom of the slot — every card then ends on the same gap. This value is
// only the nominal height used to estimate the marquee's duration; the rendered
// height comes from the flex row (see ProjectCard).
const SHOT_HEIGHT = 440;

// Breathing room under the carousel, reserved by the strip's own margin so
// `flex-1` cannot eat it. Every pixel here comes straight off the screens, so
// it buys just enough separation from the next section and no more.
const SHOT_BOTTOM_GAP = 32;

// Gap between carousel screens, in px (matches the `gap-3.5` utility).
const SHOT_GAP = 14;

// Carousel travel speed. Duration is derived per project from the track width
// so a nine-screen strip drifts at the same pace as a three-screen one.
const MARQUEE_PX_PER_SECOND = 40;

function marqueeSeconds(shots: Shot[]) {
  const trackWidth = shots.reduce(
    (total, shot) =>
      total + (shot.width / shot.height) * SHOT_HEIGHT + SHOT_GAP,
    0,
  );

  return Math.round(trackWidth / MARQUEE_PX_PER_SECOND);
}

// Gap under the rule that tops the timeline. The rule keeps its place in the
// flow on every step (only its colour changes), so this is spent whichever
// project is showing and has to come out of the slot below.
const TOP_RULE_GAP = 24;

// Each project occupies an equal-height slot so the sliding track steps evenly.
// It has to fit inside the pinned viewport, which a fixed 760px did not on a
// laptop: whatever ran past the bottom was cut off by the panel's
// overflow-hidden and the card lost its gap. Capped at the artboard's height,
// then bounded by what the viewport actually has, less the section's pt-20
// (80px), the rule above the grid, and a small buffer. The track is translated
// in percentages (see trackY), so a viewport-relative slot steps just as evenly.
// Pinned panel sits just under the 64px header, with 24px of breathing room.
const SLOT_HEIGHT = `min(760px, calc(100vh - ${64 + 24 + TOP_RULE_GAP + 1 + 24}px))`;

// The artboard has one year band; the stepped behaviour walks its projects.
const { year, projects: baseProjects } = timeline[0];

/** The software projects, for counts elsewhere (portfolio header). */
export const softwareProjects = baseProjects;

// French blurb, tags and description, keyed by project name.
const fr: Record<string, { blurb: string; tags: string[]; description: string }> = {
  Fishly: {
    blurb: "Plateforme de fruits de mer de bout en bout",
    tags: ["ERP", "Mobile", "Tableau de bord web", "Intégration IA"],
    description:
      "Fishly est une plateforme de chaîne d’approvisionnement et d’achats qui réunit en un seul endroit l’inventaire, les commandes, les bons de commande, la facturation, les livraisons, les fournisseurs, les clients, la flotte et la gestion des entrepôts. Le routage en temps réel, les analyses et des outils d’achat intelligents offrent aux équipes une meilleure visibilité et des décisions plus rapides et plus sûres.",
  },
  Buzz: {
    blurb: "Des données énergétiques pour de meilleures habitudes",
    tags: ["Énergie", "Mobile", "Tableau de bord web", "Intégration IA"],
    description:
      "Buzz aide les particuliers et les organisations à comprendre, suivre et améliorer leur consommation d’énergie. Des analyses claires et des actions concrètes facilitent la réduction du gaspillage, la prise de meilleures décisions et l’adoption d’habitudes plus durables au fil du temps.",
  },
  Gently: {
    blurb: "Application compagnon pour la santé mentale",
    tags: ["Mobile", "Chat IA", "Détection des émotions", "React Native"],
    description:
      "Gently est une application mobile de soutien à la santé mentale qui combine suivi de l’humeur, journal, discussion communautaire, soutien par IA et détection des émotions pour aider les utilisateurs à comprendre et à gérer leur bien-être.",
  },
  AgreeCult: {
    blurb: "CRM IA pour l’agriculture",
    tags: ["Salesforce", "Agentforce", "Data Cloud", "Agent IA"],
    description:
      "Un CRM et assistant agricole intelligent basé sur l’IA, construit sur l’écosystème Salesforce pour aider les entreprises agricoles à gérer leurs clients, commandes, livraisons et recommandations de culture.",
  },
  TripAlly: {
    blurb: "Planificateur de voyages tout-en-un",
    tags: ["Mobile", "Réservations", "Planificateur IA", "Cartes"],
    description:
      "TripAlly est une application de voyage qui aide à organiser ses voyages de A à Z. Les utilisateurs peuvent chercher où séjourner, planifier leurs destinations, discuter avec d’autres voyageurs et conserver les souvenirs de leurs voyages. Elle dispose aussi d’un espace distinct pour gérer les réservations, les hébergements et les messages : toute l’expérience de voyage reste au même endroit et se gère plus facilement.",
  },
  MauGuard: {
    blurb: "Signalement des infrastructures à Maurice",
    tags: ["Mobile", "Tableau de bord web", "Mapbox", "Civic tech"],
    description:
      "MauGuard transforme les usagers du quotidien en un réseau de signalement des infrastructures défectueuses. Repérez un nid-de-poule, un câble défectueux ou une inondation, prenez une photo, et un signalement est créé et envoyé à l’autorité compétente. De l’autre côté, un tableau de bord regroupe les incidents par service public et calcule des itinéraires de réparation optimisés pour les équipes de la CWA, de la CEB et de la RDA.",
  },
  Servis: {
    blurb: "Place de marché de services à la demande",
    tags: ["Mobile", "Place de marché", "Réservations", "Avis"],
    description:
      "Servis met en relation clients et freelances grâce à une expérience de recrutement simplifiée. Les utilisateurs peuvent explorer des services et des opportunités, consulter des profils, publier ou postuler à des offres, gérer leurs discussions et leurs plannings, et accéder à une assistance par IA dans une seule application sécurisée.",
  },
};

/** The projects with their text in the visitor's language. */
function useProjects(): Project[] {
  const locale = useLocale();
  return useMemo(
    () => (locale === "fr" ? baseProjects.map((p) => ({ ...p, ...(fr[p.name] ?? {}) })) : baseProjects),
    [locale],
  );
}

// How long one step takes. Input is swallowed for this long so a single wheel
// gesture advances exactly one project.
const STEP_MS = 700;

const DESKTOP_QUERY = "(min-width: 768px)";

function subscribeToDesktop(onChange: () => void) {
  const query = window.matchMedia(DESKTOP_QUERY);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
}


/**
 * `fillSlot` is on only for the pinned layout, where the card sits in a slot of
 * known height. There the media absorbs whatever the copy leaves over, so every
 * card ends on the same gap no matter how long its description runs or how tall
 * a fixed-ratio placeholder would like to be. The stacked layout has no such
 * height to divide up — percentage heights against an auto-height parent would
 * resolve to nothing — so it keeps the natural, intrinsic sizing.
 */
function ProjectCard({
  project,
  fillSlot = false,
}: {
  project: Project;
  fillSlot?: boolean;
}) {
  const t = useT();
  const shots = project.shots;

  return (
    <div className={fillSlot ? "flex h-full flex-col" : undefined}>
      <div className="flex items-center justify-between gap-6">
        <h3 className="text-[28px] leading-[1.1] font-medium tracking-[-0.025em] text-fg sm:text-[36px]">
          {project.name}
        </h3>
      </div>

      <TagChips items={project.tags} className="mt-4" />

      <p className="mt-4 max-w-[720px] text-[16px] leading-relaxed text-muted">
        {project.description}
      </p>

      {shots ? (
        // Auto-sliding carousel. Two identical copies sit side by side, so
        // translating the track -50% loops seamlessly (same trick as the
        // industries marquee). The gap lives inside each copy, including a
        // trailing one, so the seam spacing matches. Movement stops under
        // prefers-reduced-motion (globals.css).
        // When filling, `min-h-0` is what lets this shrink past the intrinsic
        // height of the images inside it — a flex item otherwise refuses to go
        // under its content and the strip pushes out of the slot again.
        <div
          className={
            fillSlot
              ? "mt-6 min-h-0 flex-1 overflow-hidden"
              : "mt-6 overflow-hidden"
          }
          style={fillSlot ? { marginBottom: SHOT_BOTTOM_GAP } : undefined}
        >
          <div
            className={`marquee-track flex w-max ${fillSlot ? "h-full" : ""}`}
            style={{
              animation: `marquee ${marqueeSeconds(shots)}s linear infinite`,
            }}
          >
            {[0, 1].map((copy) => (
              <div
                key={copy}
                aria-hidden={copy === 1}
                className={`flex shrink-0 gap-3.5 pr-3.5 ${fillSlot ? "h-full" : ""}`}
              >
                {shots.map((shot) => (
                  // No background fill: some screens (e.g. the MauGuard
                  // dashboard) are transparent PNGs and should sit on the page.
                  <Image
                    key={shot.src}
                    src={shot.src}
                    alt={t(`${project.name} screen`, `Écran de ${project.name}`)}
                    width={shot.width}
                    height={shot.height}
                    quality={95}
                    // A shot is laid out by height, so its rendered width is
                    // just its ratio times the row. Spelling that out keeps the
                    // browser off the full-size source — some of these are
                    // 6000px exports and it would otherwise assume 100vw.
                    sizes={`${Math.round(SHOT_HEIGHT * (shot.width / shot.height))}px`}
                    className={`w-auto shrink-0 rounded-[12px] object-contain ${
                      fillSlot ? "h-full" : ""
                    }`}
                    style={fillSlot ? undefined : { height: SHOT_HEIGHT }}
                  />
                ))}
              </div>
            ))}
          </div>
        </div>
      ) : (
        // Same deal for the placeholders: their aspect ratio is driven by the
        // column's width, so on a wide screen they grew taller than the slot
        // and were cut off. Filling, they take the leftover height instead.
        <div
          className={
            fillSlot
              ? "mt-6 grid min-h-0 flex-1 grid-cols-1 gap-3.5 sm:grid-cols-[1fr_0.32fr]"
              : "mt-6 grid grid-cols-1 gap-3.5 sm:grid-cols-[1fr_0.32fr]"
          }
          style={fillSlot ? { marginBottom: SHOT_BOTTOM_GAP } : undefined}
        >
          <ImagePlaceholder
            label={project.name}
            className={`rounded-[12px] bg-surface ring-1 ring-line ${
              fillSlot ? "h-full" : "aspect-[654/368]"
            }`}
          />
          <ImagePlaceholder
            label=""
            className={`rounded-[12px] bg-surface ring-1 ring-line ${
              fillSlot ? "h-full" : "aspect-[207/368] sm:aspect-auto"
            }`}
          />
        </div>
      )}
    </div>
  );
}

/**
 * Left rail. `active` drives which dot is filled; the black progress line grows
 * from the top of the rail down to the active dot's centre.
 */
function TimelineRail({
  active,
  onSelect,
  animated,
  scrollHeight,
}: {
  active: number;
  onSelect: (index: number) => void;
  animated: boolean;
  /**
   * Pinned only. Bounds the rail to the panel and lets the list scroll inside
   * it — the full list is taller than a laptop viewport, so without this the
   * last projects sit below the fold and the panel's overflow-hidden eats them.
   */
  scrollHeight?: string;
}) {
  const projects = useProjects();
  const listRef = useRef<HTMLUListElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const dotRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const [progress, setProgress] = useState(0);

  // Measure the active dot's centre so the progress line stops exactly on it.
  // Re-measured on resize because the blurbs re-wrap at narrow widths.
  useEffect(() => {
    const measure = () => {
      const dot = dotRefs.current[active];
      if (!dot) return;
      setProgress(dot.offsetTop + dot.offsetHeight / 2);
    };

    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [active]);

  // Keep the active project on screen as the stepper advances. Scrolled by
  // hand rather than scrollIntoView: the page's own scroll is what drives the
  // stepper, and scrollIntoView would walk up and move that too.
  useEffect(() => {
    const scroller = scrollRef.current;
    const item = dotRefs.current[active]?.closest("li") as HTMLElement | null;
    if (!scroller || !item) return;
    if (scroller.scrollHeight <= scroller.clientHeight) return;

    const target = item.offsetTop - (scroller.clientHeight - item.offsetHeight) / 2;
    scroller.scrollTo({
      top: Math.max(0, target),
      behavior: animated ? "smooth" : "auto",
    });
  }, [active, animated]);

  return (
    <div
      className="relative flex gap-6 md:flex-col md:gap-0"
      style={scrollHeight ? { height: scrollHeight } : undefined}
    >
      {/* Divider between the rail and the project cards. */}
      <div
        aria-hidden="true"
        className="absolute inset-y-0 right-0 hidden w-px bg-line md:block"
      />

      <p className="font-mono text-sm text-faint md:mb-8">
        {year}
      </p>

      {/* Scrolls only when bounded (pinned). The scrollbar is hidden because the
          rail is driven by the stepper, not by dragging it. */}
      <div
        ref={scrollRef}
        className={`relative flex-1 ${
          scrollHeight
            ? "min-h-0 overflow-y-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
            : ""
        }`}
      >
        {/* Spine: full-height track, plus a black fill up to the active dot. */}
        <div
          aria-hidden="true"
          className="absolute inset-y-0 left-[9px] hidden w-px -translate-x-1/2 bg-line-strong md:block"
        />
        <motion.div
          aria-hidden="true"
          className="absolute top-0 left-[9px] hidden w-px -translate-x-1/2 bg-brand-display md:block"
          animate={{ height: progress }}
          transition={
            animated ? { duration: 0.45, ease: easeOut } : { duration: 0 }
          }
        />

        <ul ref={listRef} className="relative flex flex-col gap-10">
          {projects.map((project, index) => {
            const isActive = index === active;

            return (
              <li key={project.name}>
                <button
                  type="button"
                  onClick={() => onSelect(index)}
                  className="flex gap-3 text-left"
                  aria-current={isActive ? "true" : undefined}
                >
                  <motion.span
                    ref={(node) => {
                      dotRefs.current[index] = node;
                    }}
                    aria-hidden="true"
                    className={`mt-1 size-[18px] shrink-0 rounded-full border ${
                      isActive
                        ? "border-brand-display bg-brand-display"
                        : "border-line-strong bg-canvas"
                    }`}
                    animate={{ scale: isActive ? 1 : 0.86 }}
                    transition={
                      animated
                        ? { duration: 0.35, ease: easeOut }
                        : { duration: 0 }
                    }
                  />
                  <div>
                    <p
                      className={`text-[19px] font-medium tracking-[-0.015em] transition-colors duration-300 ease-out ${
                        isActive ? "text-fg" : "text-faint"
                      }`}
                    >
                      {project.name}
                    </p>
                    <p
                      className={`mt-1 text-sm transition-colors duration-300 ease-out ${
                        isActive ? "text-muted" : "text-faint/70"
                      }`}
                    >
                      {project.blurb}
                    </p>
                  </div>
                </button>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}

export function PortfolioTimeline() {
  const projects = useProjects();
  const reduceMotion = useReducedMotion();
  const containerRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  // Pinning is desktop-only: hijacking scroll on touch devices feels broken,
  // and it's skipped entirely for reduced-motion users. Server-renders as false
  // so the plain stacked list is what ships in the HTML.
  const isDesktop = useSyncExternalStore(
    subscribeToDesktop,
    () => window.matchMedia(DESKTOP_QUERY).matches,
    () => false,
  );
  const pinned = !reduceMotion && isDesktop;

  // Progress through the pinned container (0 → 1), fed by the scroll listener
  // below. The card track is bound to it, so the smooth scroll between steps
  // renders as a slide rather than a cut.
  const progress = useMotionValue(0);
  const trackY = useTransform(
    progress,
    [0, 1],
    ["0%", `-${((baseProjects.length - 1) / baseProjects.length) * 100}%`],
  );

  // Latest index, readable from the (non-reactive) wheel/key listeners.
  const activeRef = useRef(0);
  // While a step is animating we swallow further input, so one gesture moves
  // exactly one project and trackpad momentum can't run through the whole list.
  const lockedRef = useRef(false);
  const stepEndsAtRef = useRef(0);
  const unlockTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const armUnlock = useCallback((delay: number) => {
    if (unlockTimerRef.current) clearTimeout(unlockTimerRef.current);
    unlockTimerRef.current = setTimeout(() => {
      lockedRef.current = false;
    }, delay);
  }, []);

  // Scroll the window to a step. The track transform is scroll-linked, so the
  // smooth scroll *is* the slide animation.
  const goToStep = useCallback(
    (index: number) => {
      const el = containerRef.current;
      if (!el || !pinned) {
        setActive(index);
        activeRef.current = index;
        return;
      }

      const travel = el.offsetHeight - window.innerHeight;
      const containerTop = window.scrollY + el.getBoundingClientRect().top;
      const top =
        containerTop + (travel * index) / Math.max(baseProjects.length - 1, 1);

      activeRef.current = index;
      setActive(index);

      lockedRef.current = true;
      stepEndsAtRef.current = Date.now() + STEP_MS;
      armUnlock(STEP_MS);

      window.scrollTo({ top, behavior: "smooth" });
    },
    [pinned, armUnlock],
  );

  // One wheel gesture (or arrow/page key) = one project. At either end we let
  // the event through untouched so the page scrolls away normally.
  useEffect(() => {
    if (!pinned) return;

    const isEngaged = () => {
      const el = containerRef.current;
      if (!el) return false;

      const travel = el.offsetHeight - window.innerHeight;
      const scrolled = -el.getBoundingClientRect().top;
      return scrolled >= -1 && scrolled <= travel + 1;
    };

    const step = (direction: number, event: Event) => {
      // Swallow everything mid-step, including at the ends, so the tail of a
      // trackpad flick can't leak past the project it just landed on.
      if (lockedRef.current) {
        event.preventDefault();
        armUnlock(Math.max(150, stepEndsAtRef.current - Date.now()));
        return;
      }

      const next = activeRef.current + direction;
      // Past the first/last project: release, so the page keeps scrolling.
      if (next < 0 || next > baseProjects.length - 1) return;

      event.preventDefault();
      goToStep(next);
    };

    const onWheel = (event: WheelEvent) => {
      if (!isEngaged() || Math.abs(event.deltaY) < 2) return;
      step(event.deltaY > 0 ? 1 : -1, event);
    };

    const onKeyDown = (event: KeyboardEvent) => {
      if (!isEngaged()) return;

      const down = ["ArrowDown", "PageDown", " "].includes(event.key);
      const up = ["ArrowUp", "PageUp"].includes(event.key);
      if (!down && !up) return;

      step(down ? 1 : -1, event);
    };

    window.addEventListener("wheel", onWheel, { passive: false });
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [pinned, goToStep, armUnlock]);

  // Drives the slide, and keeps the rail in sync when the user drags the
  // scrollbar. Progress updates on every frame, including mid-step, while the
  // active index is held steady during a step we initiated.
  useEffect(() => {
    if (!pinned) return;

    const onScroll = () => {
      const el = containerRef.current;
      if (!el) return;

      const travel = el.offsetHeight - window.innerHeight;
      if (travel <= 0) return;

      const ratio = Math.min(
        Math.max(-el.getBoundingClientRect().top / travel, 0),
        1,
      );
      progress.set(ratio);

      if (lockedRef.current) return;

      const index = Math.round(ratio * (baseProjects.length - 1));
      activeRef.current = index;
      setActive(index);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [pinned, progress]);

  useEffect(
    () => () => {
      if (unlockTimerRef.current) clearTimeout(unlockTimerRef.current);
    },
    [],
  );

  // Fallback: plain stacked list (mobile, reduced motion, and pre-hydration).
  if (!pinned) {
    return (
      <section className="mx-auto w-full max-w-[1200px] px-4 sm:px-6">
        <div className="py-4">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-[240px_1fr] md:gap-12 lg:grid-cols-[260px_1fr]">
            <TimelineRail
              active={active}
              onSelect={setActive}
              animated={false}
            />

            <div className="flex flex-col gap-16">
              {projects.map((project) => (
                <ProjectCard key={project.name} project={project} />
              ))}
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <div
      ref={containerRef}
      className="relative"
      style={{ height: `${baseProjects.length * 100}vh` }}
    >
      <div className="sticky top-16 flex h-[calc(100vh-4rem)] items-start overflow-hidden">
        {/* Pinned, the panel drops the centred 1440 column and runs the full
            width instead, so the rail sits against the left edge rather than
            floating in from it. Everything the centring used to spend on side
            margins goes to the screens. */}
        <section className="mx-auto w-full max-w-[1200px] px-4 pt-6 sm:px-6">
          <div>
            {/* Rule above the first project only — it reads as the top edge of
                the timeline, not as a divider repeated over every card. The
                element stays in the flow whatever the step, and only its colour
                changes, so the cards below it never shift as you advance. */}
            <div
              aria-hidden="true"
              className={`h-px transition-colors duration-300 ease-out ${
                "bg-transparent"
              }`}
              style={{ marginBottom: TOP_RULE_GAP }}
            />

            {/* The rail keeps the artboard's 383px only once there is room for
                it; on a laptop that column is width the screens need more, so
                it steps down and hands the difference to the media. */}
            <div className="grid grid-cols-1 gap-10 md:grid-cols-[240px_1fr] md:gap-12 lg:grid-cols-[260px_1fr]">
              <TimelineRail
                active={active}
                onSelect={goToStep}
                animated
                scrollHeight={SLOT_HEIGHT}
              />

              {/* A viewport onto a vertical track: scrolling slides the track
                  so the next project rises into place, rather than cross-fading. */}
              <div
                className="relative overflow-hidden"
                style={{ height: SLOT_HEIGHT }}
              >
                <motion.div style={{ y: trackY }}>
                  {projects.map((project) => (
                    <div
                      key={project.name}
                      className="overflow-hidden"
                      style={{ height: SLOT_HEIGHT }}
                    >
                      <ProjectCard project={project} fillSlot />
                    </div>
                  ))}
                </motion.div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
