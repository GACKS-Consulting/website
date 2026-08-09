"use client";

import { useRef } from "react";
import Image from "next/image";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

// A real screenshot in the article body — framed like a browser surface, lifted
// in on scroll, and optionally allowed to break out of the prose column so
// dense UI captures (Events Manager, Ads Manager) are readable.
//
// Screenshots are re-encoded at q95: the default q75 WebP pass turns 11px
// dashboard labels to mush, and next.config.mjs already whitelists 95.

type ArticleImageProps = {
  src: string;
  alt: string;
  width: number;
  height: number;
  caption?: string;
  /** Break out of the prose column on large screens. */
  wide?: boolean;
  /** Load eagerly — set on the one image near the top of the article. */
  priority?: boolean;
  /** The fake browser bar — turn off for illustrations that aren't screenshots. */
  chrome?: boolean;
  /** The white card/border/shadow around the image. Off for flat artwork. */
  frame?: boolean;
};

export function ArticleImage({
  src,
  alt,
  width,
  height,
  caption,
  wide = false,
  priority = false,
  chrome = true,
  frame = true,
}: ArticleImageProps) {
  const rootRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const root = rootRef.current;
      if (!root) return;
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      const enter = gsap.from(root, {
        y: 32,
        opacity: 0,
        duration: 0.75,
        ease: "power3.out",
        scrollTrigger: { trigger: root, start: "top 88%", once: true },
      });

      return () => {
        enter.scrollTrigger?.kill();
        enter.kill();
      };
    },
    { scope: rootRef },
  );

  return (
    <figure
      ref={rootRef}
      // The breakout is capped at 2rem a side on purpose: the prose column's
      // grid track only has ~96px of slack before a wider figure pushes past
      // the container's own padding and gives the page a horizontal scrollbar
      // at the narrow end of `lg`.
      className={`my-12 ${wide ? "lg:-mx-8" : ""}`}
    >
      {frame ? (
        <div className="overflow-hidden rounded-2xl border border-[#e6e9ec] bg-white shadow-[0_18px_44px_-28px_rgba(17,17,17,0.55)]">
          {/* Chrome bar — reads as "this is a real product screen", not a mockup. */}
          {chrome ? (
            <div
              aria-hidden
              className="flex items-center gap-1.5 border-b border-[#eef1f2] bg-[#f6f7f8] px-4 py-2.5"
            >
              <span className="size-2.5 rounded-full bg-[#e0e4e7]" />
              <span className="size-2.5 rounded-full bg-[#e0e4e7]" />
              <span className="size-2.5 rounded-full bg-[#e0e4e7]" />
            </div>
          ) : null}
          <Image
            src={src}
            alt={alt}
            width={width}
            height={height}
            quality={95}
            priority={priority}
            sizes="(min-width: 1280px) 900px, (min-width: 768px) 90vw, 100vw"
            className="h-auto w-full"
          />
        </div>
      ) : (
        <Image
          src={src}
          alt={alt}
          width={width}
          height={height}
          quality={95}
          priority={priority}
          sizes="(min-width: 1280px) 900px, (min-width: 768px) 90vw, 100vw"
          className="h-auto w-full"
        />
      )}

      {caption ? (
        <figcaption className="mt-3 px-1 font-geist text-sm leading-relaxed text-[#111]/45">
          {caption}
        </figcaption>
      ) : null}
    </figure>
  );
}
