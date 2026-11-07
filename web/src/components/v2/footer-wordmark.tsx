"use client";

import { MotionConfig, motion } from "framer-motion";
import { useSyncExternalStore } from "react";

// The giant footer wordmark. On desktop each letter slides up into place, one
// after another, the first time the footer scrolls into view (as on the
// previous site). Phones and reduced motion get it static.

const DESKTOP = "(min-width: 1024px)";

function subscribe(onChange: () => void) {
  const mq = window.matchMedia(DESKTOP);
  mq.addEventListener("change", onChange);
  return () => mq.removeEventListener("change", onChange);
}

export function FooterWordmark() {
  const desktop = useSyncExternalStore(
    subscribe,
    () => window.matchMedia(DESKTOP).matches,
    () => false,
  );

  return (
    <MotionConfig reducedMotion="user">
      <motion.p
        // Remount once the desktop check settles so "hidden" applies from the start.
        key={desktop ? "desktop" : "static"}
        aria-hidden
        initial={desktop ? "hidden" : false}
        whileInView="shown"
        viewport={{ once: true, margin: "0px 0px -40px 0px" }}
        transition={{ staggerChildren: 0.09 }}
        className="-mb-[0.06em] -ml-[0.05em] flex items-end text-[clamp(80px,24vw,328px)] leading-[0.8] font-semibold tracking-[-0.06em] text-transparent select-none [-webkit-text-stroke:1px_var(--line-strong)] dark:text-fg/[0.06] dark:[-webkit-text-stroke:0]"
      >
        {"GACKS".split("").map((letter, i) => (
          <motion.span
            key={i}
            variants={{ hidden: { opacity: 0, y: "45%" }, shown: { opacity: 1, y: 0 } }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="inline-block transition-[color,-webkit-text-stroke-color] duration-500 ease-out hover:text-brand-display hover:[-webkit-text-stroke-color:var(--brand-display)] hover:duration-150"
          >
            {letter}
          </motion.span>
        ))}
        <motion.span
          variants={{ hidden: { opacity: 0, scale: 0 }, shown: { opacity: 1, scale: 1 } }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="mb-[0.07em] ml-[0.04em] inline-block size-[0.1em] shrink-0 rounded-[0.012em] bg-accent"
        />
      </motion.p>
    </MotionConfig>
  );
}
