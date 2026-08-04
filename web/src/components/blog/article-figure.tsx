"use client";

import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

// Image slot for the article. Until real artwork lands it renders a branded
// placeholder carrying the *brief* for the shot — what to photograph or
// screenshot — plus the alt text it will ship with, so nobody has to reverse
// engineer either later.
//
// Motion: the frame lifts in once, and the inner plate drifts a few percent
// against the scroll for parallax. Both are ScrollTrigger-driven and both are
// dropped under prefers-reduced-motion.

type ArticleFigureProps = {
  /** What the finished image should show. Doubles as the placeholder label. */
  brief: string;
  /** Alt text the shipped image will use. Also announced by the placeholder. */
  alt: string;
  caption?: string;
  /** Tailwind aspect ratio utility for the frame. */
  aspect?: string;
  /** Break out of the prose column on wide screens. */
  wide?: boolean;
};

export function ArticleFigure({
  brief,
  alt,
  caption,
  aspect = "aspect-[16/9]",
  wide = false,
}: ArticleFigureProps) {
  const rootRef = useRef<HTMLElement>(null);
  const plateRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const root = rootRef.current;
      const plate = plateRef.current;
      if (!root || !plate) return;
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      const enter = gsap.from(root, {
        y: 28,
        opacity: 0,
        duration: 0.7,
        ease: "power3.out",
        scrollTrigger: { trigger: root, start: "top 88%", once: true },
      });

      const drift = gsap.fromTo(
        plate,
        { yPercent: -3 },
        {
          yPercent: 3,
          ease: "none",
          scrollTrigger: {
            trigger: root,
            start: "top bottom",
            end: "bottom top",
            scrub: 0.4,
          },
        },
      );

      return () => {
        enter.scrollTrigger?.kill();
        enter.kill();
        drift.scrollTrigger?.kill();
        drift.kill();
      };
    },
    { scope: rootRef },
  );

  return (
    <figure
      ref={rootRef}
      // Capped for the same reason as ArticleImage — see the note there.
      className={`my-12 ${wide ? "lg:-mx-8" : ""}`}
    >
      <div
        className={`relative ${aspect} w-full overflow-hidden rounded-2xl border border-[#e6e9ec] bg-[#f6f7f8]`}
      >
        {/* Faint brand grid so an empty slot still looks designed. */}
        <div
          aria-hidden
          className="absolute inset-0 opacity-[0.55]"
          style={{
            backgroundImage:
              "linear-gradient(to right, rgba(27,70,244,0.07) 1px, transparent 1px), linear-gradient(to bottom, rgba(27,70,244,0.07) 1px, transparent 1px)",
            backgroundSize: "34px 34px",
          }}
        />

        <div
          ref={plateRef}
          className="absolute inset-0 flex flex-col items-center justify-center gap-3 px-8 text-center"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-[#1B46F4]/20 bg-white px-3 py-1 font-geist text-[11px] font-semibold tracking-[-0.01em] text-[#1B46F4] uppercase">
            <ImageIcon />
            Image placeholder
          </span>
          <p className="max-w-md font-geist text-sm leading-relaxed font-medium text-[#111]/70">
            {brief}
          </p>
          <p className="max-w-md font-geist text-xs leading-relaxed text-[#111]/40">
            alt: “{alt}”
          </p>
        </div>
      </div>

      {caption ? (
        <figcaption className="mt-3 px-1 font-geist text-sm leading-relaxed text-[#111]/45">
          {caption}
        </figcaption>
      ) : null}
    </figure>
  );
}

function ImageIcon() {
  return (
    <svg
      aria-hidden
      viewBox="0 0 24 24"
      className="size-3.5"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect x="3" y="4" width="18" height="16" rx="2" />
      <circle cx="8.5" cy="9.5" r="1.5" />
      <path d="m21 16-5-5L5 20" />
    </svg>
  );
}
