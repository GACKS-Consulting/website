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
