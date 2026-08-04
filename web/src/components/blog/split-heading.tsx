"use client";

import { useRef, type ElementType, type ReactNode } from "react";
import { gsap } from "gsap";
import { SplitText } from "gsap/SplitText";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(SplitText, useGSAP);

// GSAP SplitText over arbitrary JSX. The footer's <SplitText> only takes a
// plain string, which rules out a headline with a serif-italic clause inside
// it — so this one splits whatever children it's given, nested spans and all.
//
// Splitting by lines (not chars) is deliberate for an H1 this long: 40-odd
// characters cascading in reads as a gimmick, three lines lifting in reads as
// typography. `autoSplit` re-splits on resize and on the font swap.

type SplitHeadingProps = {
  children: ReactNode;
  as?: ElementType;
  className?: string;
  /** Seconds between each line. */
  stagger?: number;
  delay?: number;
};

export function SplitHeading({
  children,
  as: Tag = "h1",
  className = "",
  stagger = 0.09,
  delay = 0.05,
}: SplitHeadingProps) {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const el = ref.current;
      if (!el) return;

      // Reduced motion: the copy is already in the DOM and styled, so there is
      // nothing to do but leave it alone.
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      const split = SplitText.create(el, {
        type: "lines",
        autoSplit: true,
        linesClass: "split-line",
        mask: "lines",
        onSplit: (self) =>
          gsap.from(self.lines, {
            yPercent: 110,
            opacity: 0,
            duration: 0.9,
            ease: "power3.out",
            stagger,
            delay,
          }),
      });

      return () => split.revert();
    },
    { scope: ref, dependencies: [stagger, delay] },
  );

  return (
    <Tag ref={ref} className={className}>
      {children}
    </Tag>
  );
}
