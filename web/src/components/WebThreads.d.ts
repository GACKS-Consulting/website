import type { ReactElement } from "react";

export type WebThreadsProps = {
  /** Dominant thread colour (~50% of threads). */
  color1?: string;
  /** Secondary (~28%). */
  color2?: string;
  /** Accent (~22%). */
  color3?: string;
  /**
   * Per-colour coverage weight, [color1, color2, color3]. A dark accent needs
   * far less coverage than a saturated one to carry the same visual weight on a
   * light page — at parity it reads as a drop shadow of the thread beside it.
   * Pass a module-level constant: a fresh array literal re-runs the effect and
   * rebuilds the GL context on every render.
   */
  colorWeights?: [number, number, number];
  /** Drift rate. ~1.0 is one wave crest per second; 0.2 is a slow breathe. */
  speed?: number;
  /** 1–24. Values above 24 are clamped (shader loop bound). */
  threadCount?: number;
  /** Wave cycles across the full width. */
  frequency?: number;
  /** Half-height of the fan at its widest, in fractions of canvas height. */
  spread?: number;
  /** Pinch sharpness at the fan origin. 1 = linear, higher = tighter. */
  taper?: number;
  /** Vertical centre of the fan, 0 (bottom) to 1 (top). */
  position?: number;
  /** Where the fan pinches. "none" gives parallel threads. */
  fanMode?: "none" | "center" | "left" | "right";
  /** Halo width in fractions of canvas height. 0 disables it. */
  glow?: number;
  /** How fast threads fade along their length away from the pinch. */
  falloff?: number;
  /** Core line weight. 1.0 ≈ a 1.4px hairline at 900px tall. */
  thickness?: number;
  /** Peak coverage of a thread, 0–1. On a light background this is opacity. */
  brightness?: number;
  /** Overall opacity multiplier. */
  opacity?: number;
  /** Mirror the fan exactly about the pinch. */
  mirror?: boolean;
  /** Travelling brightness modulation along each thread. */
  shimmer?: boolean;
  /** Per-pixel grain, applied to thread coverage only (never the background). */
  grain?: boolean;
  grainIntensity?: number;
  /** Pointer bends the fan vertically. */
  mouseInteraction?: boolean;
  mouseStrength?: number;
  /** Backing-store scale. 1 keeps hairlines crisp; lower it to save fill rate. */
  renderScale?: number;
  maxDpr?: number;
  targetFps?: number;
  className?: string;
};

export default function WebThreads(props: WebThreadsProps): ReactElement;
