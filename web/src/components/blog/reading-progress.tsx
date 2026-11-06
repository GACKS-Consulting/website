"use client";

import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

// A hairline that fills as you read the article body. Scrubbed by ScrollTrigger
// against the element `targetId` names, so it tracks the prose column rather
// than the whole document — the hero and the footer shouldn't count as reading.
//
// It scales a bar on the GPU (transform only, no layout), and it is skipped
// entirely under prefers-reduced-motion since a scrub-linked bar is, by
// definition, motion tied to scrolling.

export function ReadingProgress({ targetId }: { targetId: string }) {
  const barRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const bar = barRef.current;
    const target = document.getElementById(targetId);
    if (!bar || !target) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const tween = gsap.fromTo(
      bar,
      { scaleX: 0 },
      {
        scaleX: 1,
        ease: "none",
        scrollTrigger: {
          trigger: target,
          start: "top top+=64",
          end: "bottom bottom",
          scrub: 0.3,
        },
      },
    );

    return () => {
      tween.scrollTrigger?.kill();
      tween.kill();
    };
  }, [targetId]);

  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-x-0 top-0 z-[60] h-[2px]"
    >
      <div
        ref={barRef}
        className="h-full w-full origin-left scale-x-0 bg-brand-display"
      />
    </div>
  );
}
