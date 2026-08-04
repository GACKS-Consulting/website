"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { easeOut } from "@/lib/motion";

// Floating booking button for article pages. It stays off screen until the
// reader actually starts the piece — the first time the lede scrolls into view
// it introduces itself once with the full label, holds for a beat, then
// collapses to a circle for the rest of the read. Hovering or focusing it opens
// the label again; reaching the booking section hides it, since down there it
// would only be covering the form it points at.

/** How long the one-time introduction stays open. */
const LABEL_HOLD_MS = 5200;

type DemoFabProps = {
  /** Element that means "the reader has started" — the article lede. */
  triggerId?: string;
  /** Booking section to scroll to, and to hide against once it's on screen. */
  targetId?: string;
};

export function DemoFab({
  triggerId = "article-lede",
  targetId = "book-a-demo",
}: DemoFabProps = {}) {
  const reduceMotion = useReducedMotion();
  const [started, setStarted] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const [atBooking, setAtBooking] = useState(false);
  // Guards the "once" in "introduce itself once" across re-renders.
  const introduced = useRef(false);

  useEffect(() => {
    const trigger = document.getElementById(triggerId);
    if (!trigger) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setStarted(true);
        if (!introduced.current) {
          introduced.current = true;
          setExpanded(true);
        }
        observer.disconnect();
      },
      { rootMargin: "0px 0px -15% 0px" },
    );

    observer.observe(trigger);
    return () => observer.disconnect();
  }, [triggerId]);

  useEffect(() => {
    const target = document.getElementById(targetId);
    if (!target) return;

    const observer = new IntersectionObserver(
      ([entry]) => setAtBooking(entry.isIntersecting),
      { rootMargin: "-20% 0px" },
    );

    observer.observe(target);
    return () => observer.disconnect();
  }, [targetId]);

  // Auto-collapse. Runs for the intro and for any hover that left it open.
  useEffect(() => {
    if (!expanded) return;
    const timer = window.setTimeout(() => setExpanded(false), LABEL_HOLD_MS);
    return () => window.clearTimeout(timer);
  }, [expanded]);

  const duration = reduceMotion ? 0 : 0.34;

  return (
    <AnimatePresence>
      {started && !atBooking && (
        <motion.div
          initial={{ opacity: 0, y: 20, scale: 0.85 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.85 }}
          transition={{ duration, ease: easeOut }}
          className="fixed right-5 bottom-5 z-40 sm:right-8 sm:bottom-8"
        >
          <Link
            href={`#${targetId}`}
            aria-label="Book your free demo"
            onMouseEnter={() => setExpanded(true)}
            onFocus={() => setExpanded(true)}
            onClick={(event) => {
              setExpanded(false);
              const target = document.getElementById(targetId);
              if (!target || reduceMotion) return;
              event.preventDefault();
              target.scrollIntoView({ behavior: "smooth", block: "start" });
              // Keep the URL shareable even though we scrolled by hand.
              window.history.replaceState(null, "", `#${targetId}`);
            }}
            className="flex items-center gap-2.5 rounded-full bg-[#111] p-3.5 font-geist text-sm font-semibold tracking-[-0.01em] text-white shadow-[0px_14px_34px_-12px_rgba(17,17,17,0.75)] transition-colors hover:bg-[#1B46F4] focus:outline-none focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-offset-2 focus-visible:outline-[#111]"
          >
            <CalendarIcon />

            <AnimatePresence initial={false}>
              {expanded && (
                <motion.span
                  key="label"
                  initial={{ width: 0, opacity: 0 }}
                  animate={{ width: "auto", opacity: 1 }}
                  exit={{ width: 0, opacity: 0 }}
                  transition={{ duration, ease: easeOut }}
                  className="overflow-hidden whitespace-nowrap"
                >
                  {/* pr keeps the pill from hugging the last letter */}
                  <span className="pr-1.5">
                    Click me to book your{" "}
                    <span className="font-serif font-normal italic tracking-normal text-[#FFE733]">
                      free
                    </span>{" "}
                    demo
                  </span>
                </motion.span>
              )}
            </AnimatePresence>
          </Link>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function CalendarIcon() {
  return (
    <svg
      aria-hidden
      viewBox="0 0 24 24"
      className="size-5 shrink-0 text-[#FFE733]"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.9}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect x="3" y="5" width="18" height="16" rx="3" />
      <path d="M8 3v4M16 3v4M3 10h18M9.5 15.5l1.8 1.8 3.2-3.4" />
    </svg>
  );
}
