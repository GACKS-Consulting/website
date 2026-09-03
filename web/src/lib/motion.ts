// Shared motion entry point. Re-exports the split modules so consumers can
// import everything from "@/lib/motion" while each concern lives in its own file:
//   - easing.ts        → the ease-out timing primitive (mirrors --ease-out in CSS)
//   - variants.ts      → reusable enter variants (fadeUp, fadeUpStagger, hero headline)
//   - orchestration.ts → top-level scene orchestrators (sceneStagger)
export { easeOut } from "./motion/easing";
export {
  fadeUp,
  fadeUpStagger,
  wordReveal,
  wordRevealStagger,
  badgePop,
  fadeUpAfter,
} from "./motion/variants";
export { sceneStagger } from "./motion/orchestration";
