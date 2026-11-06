"use client";

import { useEffect, useRef } from "react";
import { animate, useInView, useReducedMotion } from "framer-motion";

/**
 * Counts a figure like "25+", "120k" or "3,400" up from zero the first time
 * it scrolls into view. The final text is rendered on the server, so the
 * number is correct without JavaScript and for screen readers.
 */
export function CountUp({ value, className }: { value: string; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -10% 0px" });
  const reduceMotion = useReducedMotion();

  const match = value.match(/^(\D*)([\d,.]+)(.*)$/);

  // Once hydrated, start from zero so the count-up doesn't flash the final value first.
  useEffect(() => {
    const el = ref.current;
    if (el && match && !reduceMotion && !inView) el.textContent = `${match[1]}0${match[3]}`;
    // Only on mount.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    const el = ref.current;
    if (!el || !match || !inView || reduceMotion) return;
    const [, prefix, digits, suffix] = match;
    const target = Number(digits.replace(/,/g, ""));
    const decimals = digits.includes(".") ? digits.split(".")[1].length : 0;
    const format = new Intl.NumberFormat("en-US", {
      minimumFractionDigits: decimals,
      maximumFractionDigits: decimals,
      useGrouping: digits.includes(","),
    });
    const controls = animate(0, target, {
      duration: 1.4,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (v) => {
        el.textContent = `${prefix}${format.format(v)}${suffix}`;
      },
    });
    return () => controls.stop();
    // The match groups are derived from `value`.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [inView, reduceMotion, value]);

  return (
    <span ref={ref} className={className}>
      {value}
    </span>
  );
}
