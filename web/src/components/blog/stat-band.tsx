"use client";

import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

// The numbers, counted up once when the band scrolls into view. Everything is
// driven off the strings in `stats` — `value` is what finally reads on screen,
// and the counter only animates the numeric part it can find inside it, so
// "$0.03" and "13,721" both work without special-casing.

export type Stat = {
  value: string;
  label: string;
  sub?: string;
  /** Renders in brand yellow instead of blue — use for the headline figure. */
  accent?: boolean;
};

export function StatBand({ stats }: { stats: Stat[] }) {
  const rootRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const root = rootRef.current;
      if (!root) return;
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      const numbers =
        root.querySelectorAll<HTMLElement>("[data-count]");
      const tweens = Array.from(numbers).map((el) => {
        const target = Number(el.dataset.count);
        const decimals = Number(el.dataset.decimals ?? 0);
        const prefix = el.dataset.prefix ?? "";
        const suffix = el.dataset.suffix ?? "";
        const proxy = { n: 0 };

        return gsap.to(proxy, {
          n: target,
          duration: 1.4,
          ease: "power2.out",
          scrollTrigger: { trigger: root, start: "top 82%", once: true },
          onUpdate: () => {
            el.textContent =
              prefix +
              proxy.n.toLocaleString("en-US", {
                minimumFractionDigits: decimals,
                maximumFractionDigits: decimals,
              }) +
              suffix;
          },
        });
      });

      return () => {
        tweens.forEach((tween) => {
          tween.scrollTrigger?.kill();
          tween.kill();
        });
      };
    },
    { scope: rootRef },
  );

  return (
    <div
      ref={rootRef}
      className="mt-10 grid gap-px overflow-hidden rounded-2xl bg-[#e6e9ec] sm:grid-cols-2 lg:grid-cols-4"
    >
      {stats.map((stat) => (
        <div key={stat.label} className="bg-white p-6">
          <p
            className={`font-sans text-[clamp(1.75rem,3vw,2.5rem)] leading-none font-medium tracking-[-0.05em] ${
              stat.accent ? "text-[#1B46F4]" : "text-[#111]"
            }`}
          >
            <CountUp value={stat.value} />
          </p>
          <p className="mt-3 font-geist text-sm font-semibold tracking-[-0.02em] text-[#111]">
            {stat.label}
          </p>
          {stat.sub ? (
            <p className="mt-1 font-geist text-xs leading-relaxed text-[#111]/45">
              {stat.sub}
            </p>
          ) : null}
        </div>
      ))}
    </div>
  );
}

// Pulls the number out of a display string and hands the pieces to the tween
// above via data attributes. The element ships with the final text already in
// it, so with JS off — or under reduced motion — the correct figure is what's
// rendered.
function CountUp({ value }: { value: string }) {
  const match = /^([^\d]*)([\d.,]+)(.*)$/.exec(value);
  if (!match) return <>{value}</>;

  const [, prefix, digits, suffix] = match;
  const numeric = Number(digits.replace(/,/g, ""));
  if (!Number.isFinite(numeric)) return <>{value}</>;

  const decimals = digits.includes(".") ? digits.split(".")[1].length : 0;

  return (
    <span
      data-count={numeric}
      data-decimals={decimals}
      data-prefix={prefix}
      data-suffix={suffix}
    >
      {value}
    </span>
  );
}
