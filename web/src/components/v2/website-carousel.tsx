"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion, useScroll, useSpring } from "framer-motion";
import { useT } from "@/lib/i18n";
import type { LiveSite } from "@/lib/work";
import { BrowserFrame, cx } from "./ui";

// Live client sites as a carousel. Native scroll-snap does the heavy lifting
// (touch swipe, trackpads, keyboard), with arrow buttons, mouse drag and a
// progress bar on top. Cards stay real links to the live sites.
//
// It advances one card every few seconds and loops, pausing while someone is
// hovering, focusing, dragging or touching it, when it is off-screen or the
// tab is hidden, and never running for people who prefer reduced motion.

const AUTOPLAY_MS = 4000;

export function WebsiteCarousel({ sites }: { sites: LiveSite[] }) {
  const t = useT();
  const track = useRef<HTMLUListElement>(null);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);
  const drag = useRef({ active: false, moved: false, x: 0, left: 0 });
  const paused = useRef({ hover: false, focus: false, touch: false, offscreen: true });
  const lastInteraction = useRef(0);

  const { scrollXProgress } = useScroll({ container: track });
  const progress = useSpring(scrollXProgress, { stiffness: 300, damping: 40, restDelta: 0.001 });

  const sync = useCallback(() => {
    const el = track.current;
    if (!el) return;
    setAtStart(el.scrollLeft <= 4);
    setAtEnd(el.scrollLeft + el.clientWidth >= el.scrollWidth - 4);
  }, []);

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    sync();
    el.addEventListener("scroll", sync, { passive: true });
    window.addEventListener("resize", sync);
    return () => {
      el.removeEventListener("scroll", sync);
      window.removeEventListener("resize", sync);
    };
  }, [sync]);

  const step = useCallback((direction: 1 | -1, loop = false) => {
    const el = track.current;
    const card = el?.querySelector("li");
    if (!el || !card) return;
    const atLastStop = el.scrollLeft + el.clientWidth >= el.scrollWidth - 4;
    if (loop && direction === 1 && atLastStop) {
      el.scrollTo({ left: 0, behavior: "smooth" });
      return;
    }
    el.scrollBy({ left: direction * (card.clientWidth + 12), behavior: "smooth" });
  }, []);

  // Manual use pushes the next automatic step back by a full interval.
  const touched = () => {
    lastInteraction.current = Date.now();
  };

  useEffect(() => {
    const el = track.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const observer = new IntersectionObserver(([entry]) => {
      paused.current.offscreen = !entry.isIntersecting;
    }, { threshold: 0.4 });
    observer.observe(el);

    const timer = window.setInterval(() => {
      const p = paused.current;
      if (p.hover || p.focus || p.touch || p.offscreen || drag.current.active || document.hidden) return;
      if (Date.now() - lastInteraction.current < AUTOPLAY_MS) return;
      step(1, true);
    }, AUTOPLAY_MS);

    return () => {
      observer.disconnect();
      window.clearInterval(timer);
    };
  }, [step]);

  // Mouse drag (touch already scrolls natively).
  const onPointerDown = (e: React.PointerEvent) => {
    touched();
    if (e.pointerType !== "mouse" || !track.current) return;
    drag.current = { active: true, moved: false, x: e.clientX, left: track.current.scrollLeft };
  };
  const onPointerMove = (e: React.PointerEvent) => {
    const el = track.current;
    if (!drag.current.active || !el) return;
    const dx = e.clientX - drag.current.x;
    if (Math.abs(dx) > 4 && !drag.current.moved) {
      drag.current.moved = true;
      el.style.scrollSnapType = "none";
      el.style.cursor = "grabbing";
    }
    if (drag.current.moved) el.scrollLeft = drag.current.left - dx;
  };
  const endDrag = () => {
    const el = track.current;
    if (!drag.current.active || !el) return;
    drag.current.active = false;
    el.style.cursor = "";
    if (drag.current.moved) {
      // Let snapping settle the card back onto a stop.
      const left = el.scrollLeft;
      el.style.scrollSnapType = "";
      el.scrollLeft = left;
    }
  };

  return (
    <div>
      <ul
        ref={track}
        aria-label={t("Live client websites", "Sites web clients en ligne")}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerLeave={(e) => {
          endDrag();
          if (e.pointerType === "mouse") paused.current.hover = false;
        }}
        onPointerEnter={(e) => {
          if (e.pointerType === "mouse") paused.current.hover = true;
        }}
        onTouchStart={() => {
          paused.current.touch = true;
          touched();
        }}
        onTouchEnd={() => {
          paused.current.touch = false;
          touched();
        }}
        onWheel={touched}
        onFocus={() => {
          paused.current.focus = true;
        }}
        onBlur={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget as Node)) paused.current.focus = false;
        }}
        onClickCapture={(e) => {
          // A drag that ends over a link must not open it.
          if (drag.current.moved) {
            e.preventDefault();
            e.stopPropagation();
            drag.current.moved = false;
          }
        }}
        className="flex snap-x snap-mandatory gap-3 overflow-x-auto px-4 pt-1 pb-2 select-none [scrollbar-width:none] sm:px-6 scroll-px-4 sm:scroll-px-6 xl:scroll-px-[calc((100vw-1200px)/2+1.5rem)] xl:px-[calc((100vw-1200px)/2+1.5rem)] [&::-webkit-scrollbar]:hidden"
      >
        {sites.map((site) => (
          <li key={site.slug} className="w-[82vw] max-w-[440px] shrink-0 snap-start sm:w-[440px]">
            <a
              href={site.url}
              target="_blank"
              rel="noopener noreferrer"
              draggable={false}
              aria-label={`${site.name}, ${site.kind}. ${t("Visit the live site (opens in a new tab)", "Visiter le site en ligne (s’ouvre dans un nouvel onglet)")}`}
              className="group block"
            >
              <BrowserFrame url={site.url.replace("https://", "")}>
                <Image
                  src={site.shot.src}
                  alt={site.shot.alt}
                  width={site.shot.width}
                  height={site.shot.height}
                  draggable={false}
                  sizes="440px"
                  className="pointer-events-none aspect-[16/10] w-full object-cover object-top"
                />
              </BrowserFrame>
              <div className="mt-4 flex items-start justify-between gap-4">
                <div>
                  <p className="text-[15px] font-medium text-fg">{site.name}</p>
                  <p className="mt-0.5 text-[13px] text-faint">{site.kind}</p>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{site.oneLiner}</p>
                </div>
                {/* Hidden until hover or keyboard focus; always shown on touch screens, which cannot hover. */}
                <span className="shrink-0 text-sm text-fg opacity-0 transition-opacity duration-150 group-hover:opacity-100 group-focus-visible:opacity-100 [@media(hover:none)]:opacity-100">
                  {t("Visit", "Visiter")} ↗
                </span>
              </div>
            </a>
          </li>
        ))}
      </ul>

      <div className="mx-auto mt-8 flex max-w-[1200px] items-center gap-6 px-4 sm:px-6">
        <div className="relative h-px flex-1 overflow-hidden bg-line-strong">
          <motion.div style={{ scaleX: progress }} className="absolute inset-0 origin-left bg-fg" />
        </div>
        <div className="flex gap-2">
          <CarouselButton label={t("Previous site", "Site précédent")} disabled={atStart} onClick={() => { touched(); step(-1); }} direction="left" />
          <CarouselButton label={t("Next site", "Site suivant")} disabled={atEnd} onClick={() => { touched(); step(1); }} direction="right" />
        </div>
      </div>
    </div>
  );
}

function CarouselButton({
  label,
  disabled,
  onClick,
  direction,
}: {
  label: string;
  disabled: boolean;
  onClick: () => void;
  direction: "left" | "right";
}) {
  return (
    <button
      type="button"
      aria-label={label}
      disabled={disabled}
      onClick={onClick}
      className={cx(
        "grid size-10 place-items-center rounded-lg bg-surface-2 text-fg shadow-[var(--highlight)] ring-1 ring-line transition-[opacity,background-color] duration-150 hover:bg-surface disabled:opacity-40",
      )}
    >
      <svg viewBox="0 0 16 16" className="size-4" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden>
        {direction === "left" ? <path d="M10 3.5 5.5 8l4.5 4.5" /> : <path d="M6 3.5 10.5 8 6 12.5" />}
      </svg>
    </button>
  );
}
