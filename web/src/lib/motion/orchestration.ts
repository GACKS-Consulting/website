import type { Variants } from "framer-motion";

// Top-level orchestrator: reveal hero, then the form card.
export const sceneStagger: Variants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.12, delayChildren: 0.05 },
  },
};
