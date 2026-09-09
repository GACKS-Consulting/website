"use client";

import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import Image from "next/image";
import { useReducedMotion } from "framer-motion";
import { Reveal } from "@/components/ui/reveal";
import { WipeArrow, WipeButton } from "@/components/ui/wipe-button";

// Live client sites only — anything on this row has to survive a click. The
// deeper software and app builds (Fishly, MauGuard, Buzz…) are case studies on
// /portfolio/software rather than links, so they stay there and this stays
// honest: every card opens the real thing.

type Work = {
  name: string;
  /** Shown as the small blue line above the name. */
  kind: string;
  /** Bare hostname — doubles as the browser-chrome address and the link. */
  domain: string;
  url: string;
  blurb: string;
  /**
   * 16:10 viewport capture of the live site, on the R2 asset bucket
   * (host allow-listed in next.config.mjs under images.remotePatterns).
   */
  src: string;
};

const works: Work[] = [
  {
    name: "Astra Prime",
    kind: "Construction website",
    domain: "astraprime.vercel.app",
    url: "https://astraprime.vercel.app/",
    blurb:
      "Container homes, electrical services, solar panels and painting, brought together in one company website.",
    src: "https://assets.gacksconsulting.com/website-carousel/astraprime.webp",
  },
  {
    name: "Chill Travel & Tours",
    kind: "Booking website",
    domain: "chill.mu",
    url: "https://chill.mu",
    blurb:
      "Holiday packages with live flight search and multi-city trips, in English and French.",
    src: "https://assets.gacksconsulting.com/website-carousel/chill.webp",
  },
  {
    name: "Star Candle & Soap",
    kind: "Online store",
    domain: "starcandlesoap.com",
    url: "https://starcandlesoap.com",
    blurb:
      "A full storefront for handmade hair care, soaps and candles, delivered across Mauritius.",
    src: "https://assets.gacksconsulting.com/website-carousel/starcandlesoap.webp",
  },
  {
    name: "TripAlly",
    kind: "Product launch site",
    domain: "tripally.framer.website",
    url: "https://tripally.framer.website",
    blurb:
      "The front door for an AI trip-planning platform, for both travellers and property owners.",
    src: "https://assets.gacksconsulting.com/website-carousel/tripally.webp",
  },
  {
    name: "Servis",
    kind: "App landing page",
    domain: "servis.framer.website",
    url: "https://servis.framer.website",
    blurb:
      "A Mauritian marketplace putting electricians, plumbers and carpenters a tap away.",
    src: "https://assets.gacksconsulting.com/website-carousel/servis.webp",
  },
];

type Intro = {
  eyebrow: string;
  heading: ReactNode;
  /** Optional button, set opposite the heading. */
  action?: { label: string; href: string };
};

type PortfolioCarouselProps = {
  /**
   * Section introduction, including its action button. Pass `null` on a page
   * whose own hero already says this — /portfolio would otherwise print two
   * "-Portfolio" eyebrows in a row and offer a button back to itself.
   */
  intro?: Intro | null;
  placement?: "section" | "hero";
};

const DEFAULT_INTRO: Intro = {
  eyebrow: "-Portfolio",
  heading: (
    <>
      Don&rsquo;t take our word for it.{" "}
      {/* Block, not a natural wrap: the sentence break is the whole rhythm of
          the line, and letting it reflow puts "for it. Visit" together. */}
      <span className="block font-serif italic tracking-[-0.02em] text-[#1B46F4]">
        Visit them.
      </span>
    </>
  ),
  action: { label: "View the website portfolio", href: "/portfolio" },
};

const AUTOPLAY_MS = 5200;

// One slide's share of the track, per breakpoint. It lives in a CSS variable
// because the track's travel is `calc(var(--step) * -index)`: that keeps the
// responsive slide count in CSS, where media queries already live, instead of
// duplicating the breakpoints in JS and reading them back with matchMedia.
const STEP_VAR = "[--step:100%] sm:[--step:50%] lg:[--step:33.3333%]";

function Arrow({ className = "" }: { className?: string }) {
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

function VisitArrow() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="size-[1em] transition-transform duration-300 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
    >
      <path d="M5 15 15 5" />
      <path d="M7.5 5H15v7.5" />
    </svg>
  );
}

function WorkCard({ work, priority = false }: { work: Work; priority?: boolean }) {
  return (
    <a
      href={work.url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Visit the live ${work.name} website at ${work.domain}`}
      className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[#111]/10 bg-white transition-colors duration-300 ease-out hover:border-[#1B46F4]/40 focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111]"
    >
      {/* Browser chrome. It is what tells a visitor the image is a real,
          reachable site rather than a mockup, so the address is the client's
          own domain and it flips to brand blue on hover. */}
      <div className="flex items-center gap-2.5 border-b border-[#111]/8 bg-[#FBFBFA] px-3.5 py-2.5">
        <div aria-hidden="true" className="flex shrink-0 gap-1.5">
          <span className="size-2 rounded-full bg-[#111]/12" />
          <span className="size-2 rounded-full bg-[#111]/12" />
          <span className="size-2 rounded-full bg-[#111]/12" />
        </div>

        <span className="min-w-0 flex-1 truncate rounded-md bg-white px-2.5 py-1 font-geist text-[0.6875rem] tracking-[-0.02em] text-[#111]/45 transition-colors duration-300 ease-out group-hover:bg-[#1B46F4] group-hover:text-white">
          {work.domain}
        </span>

        {/* Always on, not hover-only: touch has no hover, and this cue is the
            whole point of the section. */}
        <span className="inline-flex shrink-0 items-center gap-1 font-geist text-[0.6875rem] font-semibold tracking-[-0.03em] text-[#1B46F4]/55 transition-colors duration-300 ease-out group-hover:text-[#1B46F4]">
          Visit
          <VisitArrow />
        </span>
      </div>

      {/* The captures are 1440×900 viewport shots, so a 16/10 window shows each
          home page exactly as it loads — no crop. */}
      <div className="relative aspect-[16/10] overflow-hidden">
        <Image
          src={work.src}
          alt={`Home page of the ${work.name} website built by GACKS`}
          fill
          quality={85}
          priority={priority}
          sizes="(min-width: 1024px) 432px, (min-width: 640px) 46vw, 88vw"
          className="object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.025]"
        />
      </div>

      <div className="flex flex-1 flex-col p-5">
        <p className="font-geist text-[0.8125rem] font-semibold tracking-[-0.03em] text-[#1B46F4]">
          {work.kind}
        </p>
        <h3 className="mt-1.5 font-sans text-2xl font-medium tracking-[-0.045em] text-[#111]">
          {work.name}
        </h3>
        <p className="mt-2.5 font-geist text-[0.9375rem] leading-relaxed text-[#111]/60">
          {work.blurb}
        </p>
      </div>
    </a>
  );
}

export function PortfolioGrid() {
  return (
    <section aria-label="Website portfolio" className="bg-[#fbfbfa] py-12 sm:py-16">
      <div className="mx-auto max-w-[1312px] px-6 sm:px-12 lg:px-0">
        <ul className="grid grid-cols-1 gap-x-4 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
          {works.map((work) => (
            <li key={work.domain} className="min-w-0">
              <WorkCard work={work} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function PortfolioCarousel({
  intro = DEFAULT_INTRO,
  placement = "section",
}: PortfolioCarouselProps = {}) {
  const reduceMotion = useReducedMotion();
  const [rawIndex, setRawIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [inView, setInView] = useState(false);
  // How many slides fit right now. Measured off the DOM rather than read back
  // from matchMedia, so the breakpoints stay defined once, in STEP_VAR. 0 means
  // "not measured yet" — the ResizeObserver fires on observe, so that lasts a
  // frame, and it is what keeps the dot count from flickering 4 → 2 on load.
  const [visible, setVisible] = useState(0);
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  // The last index that still fills the row. Beyond it there is nothing left to
  // show, which is the whole point of a finite track: it stops.
  const maxIndex = Math.max(0, works.length - Math.max(visible, 1));

  useEffect(() => {
    const viewport = viewportRef.current;
    const track = trackRef.current;
    if (!viewport || !track) return;

    const measure = () => {
      const slide = track.firstElementChild;
      if (!slide) return;
      const slideWidth = slide.getBoundingClientRect().width;
      const viewportWidth = viewport.getBoundingClientRect().width;
      if (!slideWidth || !viewportWidth) return;
      setVisible(Math.max(1, Math.round(viewportWidth / slideWidth)));
    };

    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(viewport);
    return () => ro.disconnect();
  }, []);

  // Clamped on the way out rather than corrected in an effect: widening the
  // window can leave the stored index past the new last position (index 3 on
  // mobile, then rotated to a 3-up layout), and deriving it here keeps that
  // impossible to observe instead of fixing it a render late.
  const index = Math.min(rawIndex, maxIndex);

  const step = useCallback(
    (delta: number) => {
      setRawIndex(Math.min(Math.max(index + delta, 0), maxIndex));
    },
    [index, maxIndex],
  );

  // Autoplay. Keyed on `index` so it restarts after every move, manual ones
  // included — otherwise a click could be followed instantly by a timer tick.
  //
  // Forward only, and it stops at the last slide: the track is finite, so there
  // is nothing to wrap to. Bouncing back off the end was the other option, but
  // that leaves the prev/next buttons toggling their own disabled state every
  // few seconds on an idle page, which reads as a glitch.
  useEffect(() => {
    if (reduceMotion || paused || !inView) return;
    if (index >= maxIndex) return;

    const id = window.setTimeout(
      () => setRawIndex(Math.min(index + 1, maxIndex)),
      AUTOPLAY_MS,
    );
    return () => window.clearTimeout(id);
  }, [index, paused, inView, reduceMotion, maxIndex]);

  // Only run the timer while the row is actually on screen.
  useEffect(() => {
    const el = viewportRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.25 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const atStart = index <= 0;
  const atEnd = index >= maxIndex;
  const controlClass =
    "grid size-11 place-items-center rounded-lg border border-[#111]/12 bg-white text-[#111] transition-colors duration-300 ease-out enabled:hover:border-[#1B46F4] enabled:hover:bg-[#1B46F4] enabled:hover:text-white disabled:cursor-not-allowed disabled:opacity-35 focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111]";

  return (
    <section
      // Without an intro the section is sitting directly under a page hero, so
      // the full airy padding just stacks two big empty bands on each other.
      aria-label="Website portfolio"
      className={`${placement === "hero" ? "bg-white" : "bg-[#fbfbfa]"} ${
        placement === "hero" ? "pt-8 pb-12 sm:pt-10 sm:pb-16" : intro ? "py-20 sm:py-28 lg:py-32" : "py-12 sm:py-16"
      }`}
    >
      <div className="mx-auto max-w-[1312px] px-6 sm:px-12 lg:px-0">
        {intro ? (
          <Reveal>
            <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between sm:gap-10">
              <div>
                <p className="font-sans text-sm font-bold tracking-[0.1em] text-[#111]/45 uppercase">
                  {intro.eyebrow}
                </p>
                <h2 className="mt-4 max-w-[780px] font-sans text-[clamp(2.25rem,4.5vw,4rem)] leading-[0.91] font-medium tracking-[-0.055em] text-[#111]">
                  {intro.heading}
                </h2>
              </div>

              {intro.action ? (
                <WipeButton
                  href={intro.action.href}
                  wipeColor="#1B46F4"
                  wipeTextColor="#ffffff"
                  className="shrink-0 self-start rounded-lg bg-[#111] px-5 py-3 font-geist text-base font-semibold tracking-[-0.04em] text-white sm:self-auto"
                >
                  {intro.action.label}
                  <WipeArrow />
                </WipeButton>
              ) : null}
            </div>
          </Reveal>
        ) : null}

        <Reveal className={intro ? "mt-12" : ""}>
          <div
            role="group"
            aria-roledescription="carousel"
            aria-label="Live client websites built by GACKS"
            // Autoplay yields to anyone actually looking at the row: hovering,
            // or tabbing into a card.
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
            onFocusCapture={() => setPaused(true)}
            onBlurCapture={() => setPaused(false)}
          >
            <div ref={viewportRef} className="-mx-2 overflow-hidden">
              <div
                ref={trackRef}
                className={`flex ${STEP_VAR} ${
                  reduceMotion
                    ? ""
                    : "transition-transform duration-[700ms] ease-[cubic-bezier(0.22,1,0.36,1)]"
                }`}
                style={{
                  transform: `translateX(calc(var(--step) * ${-index}))`,
                }}
              >
                {works.map((work, workIndex) => (
                  <div
                    key={work.domain}
                    // The gap lives inside each slide as padding, which is what
                    // keeps a slide exactly one --step wide and the track's
                    // travel exact. A flex `gap` would desynchronise slide
                    // width from step width.
                    className="shrink-0 basis-(--step) px-2"
                  >
                    <WorkCard work={work} priority={placement === "hero" && workIndex === 0} />
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-8 flex items-center justify-between gap-6">
              {/* One dot per scroll position, not per card: at 3-up four cards
                  make two positions, and four dots there would promise two
                  stops that do not exist. Hidden until measured. */}
              <div className="flex items-center gap-2">
                {visible > 0
                  ? Array.from({ length: maxIndex + 1 }).map((_, i) => (
                      <button
                        key={i}
                        type="button"
                        onClick={() => setRawIndex(i)}
                        aria-label={`Go to slide ${i + 1} of ${maxIndex + 1}`}
                        aria-current={i === index || undefined}
                        className={`h-1.5 rounded-full transition-all duration-300 ease-out focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111] ${
                          i === index
                            ? "w-7 bg-[#1B46F4]"
                            : "w-1.5 bg-[#111]/15 hover:bg-[#111]/30"
                        }`}
                      />
                    ))
                  : null}
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => step(-1)}
                  disabled={atStart}
                  aria-label="Previous projects"
                  className={controlClass}
                >
                  <Arrow className="rotate-180" />
                </button>
                <button
                  type="button"
                  onClick={() => step(1)}
                  disabled={atEnd}
                  aria-label="Next projects"
                  className={controlClass}
                >
                  <Arrow />
                </button>
              </div>
            </div>
          </div>
        </Reveal>

      </div>
    </section>
  );
}
