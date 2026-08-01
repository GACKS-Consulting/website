import type { ReactElement } from "react";

type AnimationValues = Record<string, string | number>;

export type SplitTextProps = {
  text: string;
  className?: string;
  delay?: number;
  duration?: number;
  ease?: string;
  splitType?: "chars" | "words" | "lines" | "chars,words" | "words,lines";
  from?: AnimationValues;
  to?: AnimationValues;
  threshold?: number;
  rootMargin?: string;
  textAlign?: "left" | "center" | "right";
  tag?: string;
  "aria-hidden"?: boolean | "true" | "false";
  onLetterAnimationComplete?: () => void;
};

export default function SplitText(props: SplitTextProps): ReactElement;
