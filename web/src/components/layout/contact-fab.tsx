"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { easeOut } from "@/lib/motion";

// Site-wide floating contact button. A beat after the page settles it opens
// once to show its label, holds long enough to be read, then collapses to a
// circle and stays out of the way. Hovering or focusing it opens the label
// again.
//
// "Once" is per browsing session — a sessionStorage flag stops it re-announcing
// on every client-side navigation, which is the difference between an
// affordance and a nag.
//
// Deliberately absent from two places: /contact, where it would link to the
// page you are already on, and /blog/*, where DemoFab already owns this corner
// with a more specific call to action.

const REVEALED_KEY = "gacks:contact-fab-revealed";

/** Delay before the one-time reveal, and how long the label stays out. */
const REVEAL_DELAY_MS = 1400;
const LABEL_HOLD_MS = 4200;

export function ContactFab() {
  const pathname = usePathname();
  const reduceMotion = useReducedMotion();
  const [expanded, setExpanded] = useState(false);

  const hidden = pathname === "/contact" || pathname.startsWith("/blog");

  useEffect(() => {
    if (hidden) return;

    // sessionStorage throws in some privacy modes; the button still works
    // without it, it just re-announces on the next navigation.
    try {
      if (sessionStorage.getItem(REVEALED_KEY) === "1") return;
    } catch {
      /* no-op */
    }

    const timer = window.setTimeout(() => {
      setExpanded(true);
      try {
        sessionStorage.setItem(REVEALED_KEY, "1");
      } catch {
        /* no-op */
      }
    }, REVEAL_DELAY_MS);

    return () => window.clearTimeout(timer);
  }, [hidden]);

  // Auto-collapse. Covers the intro and any hover that left it open.
  useEffect(() => {
    if (!expanded) return;
    const timer = window.setTimeout(() => setExpanded(false), LABEL_HOLD_MS);
    return () => window.clearTimeout(timer);
  }, [expanded]);

  if (hidden) return null;

  const duration = reduceMotion ? 0 : 0.34;

  return (
    <motion.div
      initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 20, scale: 0.85 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ delay: 0.6, duration: 0.45, ease: easeOut }}
      // Below the header (z-50) so the sticky nav always wins.
      className="fixed right-5 bottom-5 z-40 sm:right-8 sm:bottom-8"
    >
      <Link
        href="/contact"
        aria-label="Get in touch"
        onMouseEnter={() => setExpanded(true)}
        onFocus={() => setExpanded(true)}
        onClick={() => setExpanded(false)}
        className="flex items-center gap-2.5 rounded-full bg-[#111] p-3.5 font-geist text-sm font-semibold tracking-[-0.01em] text-white shadow-[0px_14px_34px_-12px_rgba(17,17,17,0.75)] transition-colors hover:bg-[#1B46F4] focus:outline-none focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-offset-2 focus-visible:outline-[#111]"
      >
        <ChatIcon />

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
                Let&apos;s{" "}
                <span className="font-serif font-normal italic tracking-normal text-[#FFE733]">
                  talk
                </span>
              </span>
            </motion.span>
          )}
        </AnimatePresence>
      </Link>
    </motion.div>
  );
}

function ChatIcon() {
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
      <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5Z" />
    </svg>
  );
}
