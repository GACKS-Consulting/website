"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { useT } from "@/lib/i18n";
import { useLocale } from "next-intl";
import { Container } from "../ui";

// The philosophy as a centred manifesto. Each word brightens as the quote
// scrolls through the viewport, so it reads at the pace you scroll. The
// first sentence ends in brand blue. With reduced motion it is static.

const QUOTE = {
  en: "Great software isn't just built, it's crafted. We sweat the details others skip, because the gap between good and unforgettable lives in the things you almost don't notice.",
  fr: "Un excellent logiciel ne se construit pas seulement, il se façonne. Nous soignons les détails que d’autres négligent, car l’écart entre le bon et l’inoubliable se cache dans ce que l’on remarque à peine.",
};
// Index (0-based) of the highlighted word: "crafted." / "façonne."
const CRAFTED = { en: 6, fr: 10 };

function Word({
  children,
  index,
  total,
  progress,
  highlight,
}: {
  children: string;
  index: number;
  total: number;
  progress: MotionValue<number>;
  highlight: number;
}) {
  const start = index / total;
  const opacity = useTransform(progress, [start, start + 1 / total], [0.18, 1]);
  return (
    <motion.span style={{ opacity }} className={index === highlight ? "text-brand-display" : undefined}>
      {children}
    </motion.span>
  );
}

export function PhilosophyQuote() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  // Progress runs across the whole tall section while the quote stays pinned,
  // so the words light up one by one as you scroll. The last 15% holds the
  // fully lit quote before the page moves on.
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const progress = useTransform(scrollYProgress, [0.05, 0.85], [0, 1]);
  const bar = useTransform(scrollYProgress, [0.05, 0.85], [0, 1]);
  const t = useT();
  const locale = useLocale() === "fr" ? "fr" : "en";
  const quoteText = QUOTE[locale];
  const highlight = CRAFTED[locale];
  const words = quoteText.split(" ");

  const quote = (
    <blockquote className="text-[30px] leading-[1.2] font-medium tracking-[-0.025em] text-balance text-fg sm:text-[44px] lg:text-[56px]">
      {reduce ? (
        <>
          {words.slice(0, highlight).join(" ")} <span className="text-brand-display">{words[highlight]}</span>{" "}
          <span className="text-muted">{words.slice(highlight + 1).join(" ")}</span>
        </>
      ) : (
        <>
          {/* Screen readers get the sentence once, not word by word. */}
          <span className="sr-only">{quoteText}</span>
          <span aria-hidden>
            {words.map((word, i) => (
              <span key={i}>
                <Word index={i} total={words.length} progress={progress} highlight={highlight}>
                  {word}
                </Word>
                {i < words.length - 1 ? " " : null}
              </span>
            ))}
          </span>
        </>
      )}
    </blockquote>
  );

  return (
    <section
      ref={ref}
      className={reduce ? "relative border-y border-line py-24 sm:py-36" : "relative h-[260vh] border-y border-line"}
    >
      <div className={reduce ? "" : "sticky top-0 flex h-[100svh] items-center overflow-hidden"}>
        {/* Faint dot grid, fading out at the edges, to frame the quote. */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 [background-image:radial-gradient(var(--line-strong)_1px,transparent_1px)] [background-size:24px_24px] [mask-image:radial-gradient(ellipse_at_center,black_10%,transparent_70%)]"
        />
        <Container className="relative">
          <div className="mx-auto max-w-[960px] text-center">
            <p className="mb-8 text-sm text-faint">{t("Our philosophy", "Notre philosophie")}</p>
            {quote}
            {/* Reading progress, so it's clear the page is waiting for you to finish. */}
            {reduce ? null : (
              <div aria-hidden className="mx-auto mt-12 h-px w-40 overflow-hidden bg-line-strong">
                <motion.div style={{ scaleX: bar }} className="h-full origin-left bg-brand-display" />
              </div>
            )}
          </div>
        </Container>
      </div>
    </section>
  );
}
