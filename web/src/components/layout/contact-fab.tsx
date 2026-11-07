"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { easeOut } from "@/lib/motion";
import { whatsappUrl } from "@/lib/site";

// Site-wide floating contact button. A beat after the page settles it opens
// once to show its label, holds long enough to be read, then collapses to a
// circle and stays out of the way. Hovering or focusing it opens the label
// again.
//
// "Once" is per browsing session — a sessionStorage flag stops it re-announcing
// on every client-side navigation, which is the difference between an
// affordance and a nag.
//
// Deliberately absent from /blog/*, where DemoFab already owns this corner with
// a more specific call to action.

const REVEALED_KEY = "gacks:contact-fab-revealed";

/** Delay before the one-time reveal, and how long the label stays out. */
const REVEAL_DELAY_MS = 1400;
const LABEL_HOLD_MS = 4200;

export function ContactFab() {
  const pathname = usePathname();
  const reduceMotion = useReducedMotion();
  const [expanded, setExpanded] = useState(false);

  // v2 pages (currently just the homepage) carry WhatsApp in the header.
  const hidden = ["/", "/about", "/contact", "/blog", "/websites", "/software", "/design"].includes(pathname) || pathname.startsWith("/portfolio") || pathname.startsWith("/blog");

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
        href={whatsappUrl()}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with GACKS Consulting on WhatsApp"
        onMouseEnter={() => setExpanded(true)}
        onFocus={() => setExpanded(true)}
        onClick={() => setExpanded(false)}
        className="flex items-center gap-3 rounded-full bg-[#25D366] p-4 font-geist text-base font-semibold tracking-[-0.01em] text-white shadow-[0px_16px_38px_-12px_rgba(37,211,102,0.7)] transition-colors hover:bg-[#20BD5A] focus:outline-none focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-offset-2 focus-visible:outline-[#128C4A]"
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
                Chat on{" "}
                <span className="font-normal tracking-normal text-white">
                  WhatsApp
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
    <span className="grid size-6 shrink-0 place-items-center" aria-hidden>
      <svg
        viewBox="0 0 24 24"
        className="block size-full text-white"
        fill="none"
      >
        <path
          d="M20.5 11.9a8.5 8.5 0 0 1-12.6 7.45L3.5 20.5l1.18-4.27A8.5 8.5 0 1 1 20.5 11.9Z"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M8.5 7.5c.4-.4 1-.3 1.3.2l1 1.8c.2.4.1.9-.2 1.2l-.8.8a9.2 9.2 0 0 0 2.7 2.7l.8-.8c.3-.3.8-.4 1.2-.2l1.8 1c.5.3.6.9.2 1.3l-.7.7c-.7.7-1.8.9-2.7.5a13.4 13.4 0 0 1-5.8-5.8c-.4-.9-.2-2 .5-2.7l.7-.7Z"
          fill="currentColor"
        />
      </svg>
    </span>
  );
}
