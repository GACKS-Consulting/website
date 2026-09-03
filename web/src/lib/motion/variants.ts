import type { Variants } from "framer-motion";
import { easeOut } from "./easing";

// A single item: fade + rise. Enter feels responsive via ease-out.
export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 12 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: easeOut },
  },
};

// Same fade + rise, but also cascades its children on the way in.
export const fadeUpStagger: Variants = {
  hidden: { opacity: 0, y: 12 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: easeOut,
      staggerChildren: 0.05,
      delayChildren: 0.08,
    },
  },
};

// --- Hero headline -------------------------------------------------------

// One headline segment: rises out of a soft blur. The blur is what carries the
// reveal — a 15-segment cascade on travel alone reads as a slot machine, and
// the same cascade with defocus reads as type settling.
export const wordReveal: Variants = {
  hidden: { opacity: 0, y: "45%", filter: "blur(5px)" },
  visible: {
    opacity: 1,
    y: "0%",
    filter: "blur(0px)",
    transition: { duration: 0.7, ease: easeOut },
  },
};

// Container for the above. Sits on the <h1> itself.
export const wordRevealStagger: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.05, delayChildren: 0.08 } },
};

// Inline headline badge. Springs in with a twist so it lands a beat after the
// word it belongs to rather than sliding in alongside it. `custom` carries the
// tile's resting tilt, which keeps the angle in the animation target instead of
// a second, nested transform.
export const badgePop: Variants = {
  hidden: { opacity: 0, scale: 0.35, rotate: -22 },
  visible: (tilt = 0) => ({
    opacity: 1,
    scale: 1,
    rotate: tilt,
    transition: { type: "spring", stiffness: 380, damping: 17, mass: 0.7 },
  }),
};

/**
 * fadeUp on an absolute clock. The hero orchestrates by explicit delay rather
 * than nested `staggerChildren`: the headline's own cascade runs about 0.85s,
 * and stacking stagger arithmetic two levels deep to land after it is
 * unreadable and breaks the moment any copy changes length.
 */
export function fadeUpAfter(delay: number): Variants {
  return {
    hidden: { opacity: 0, y: 14 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: easeOut, delay },
    },
  };
}
