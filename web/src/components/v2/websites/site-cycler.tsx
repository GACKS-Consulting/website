"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useT } from "@/lib/i18n";
import { getLiveSites } from "@/lib/work";
import { Marker, cx } from "../ui";

// Hero visual for /websites: one browser window that cycles through the live
// client sites. The address bar types each real URL, then the page loads in.
// The list beside it shows which site is on screen and lets you jump to one.

const HOLD_MS = 4200;
const TYPE_MS = 18;

export function SiteCycler() {
  const t = useT();
  const liveSites = getLiveSites(t);
  const reduce = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const site = liveSites[index];
  const host = site.url.replace("https://", "");

  // Characters typed so far. Reset during render when the site changes.
  const [count, setCount] = useState(host.length);
  const [typedFor, setTypedFor] = useState(index);
  if (typedFor !== index) {
    setTypedFor(index);
    setCount(0);
  }
  const typed = reduce ? host : host.slice(0, count);

  // Type the address one character at a time.
  useEffect(() => {
    if (reduce) return;
    const type = window.setInterval(() => {
      setCount((c) => {
        if (c >= host.length) window.clearInterval(type);
        return Math.min(c + 1, host.length);
      });
    }, TYPE_MS);
    return () => window.clearInterval(type);
  }, [host, reduce]);

  useEffect(() => {
    if (reduce || paused) return;
    const next = window.setTimeout(() => setIndex((i) => (i + 1) % liveSites.length), HOLD_MS);
    return () => window.clearTimeout(next);
  }, [index, paused, reduce, liveSites.length]);

  const loaded = typed.length >= host.length;

  return (
    <div
      className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_240px]"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <a
        href={site.url}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`${site.name}, ${site.kind}. Visit the live site (opens in a new tab)`}
        className="group block overflow-hidden rounded-[14px] bg-surface ring-1 ring-line-strong"
      >
        {/* Browser chrome with the typing address bar */}
        <div className="flex h-10 items-center gap-3 border-b border-line px-4">
          <span className="flex gap-1.5" aria-hidden>
            <span className="size-2.5 rounded-full bg-line-strong" />
            <span className="size-2.5 rounded-full bg-line-strong" />
            <span className="size-2.5 rounded-full bg-line-strong" />
          </span>
          <span className="mx-auto flex h-6 min-w-0 max-w-[360px] flex-1 items-center gap-2 rounded-[6px] bg-surface-2 px-3 font-mono text-[11px] text-muted">
            <svg viewBox="0 0 24 24" className="size-3 shrink-0 text-faint" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
              <rect width="14" height="10" x="5" y="11" rx="2" />
              <path d="M8 11V7a4 4 0 0 1 8 0v4" />
            </svg>
            <span className="truncate text-fg">{typed}</span>
            {!loaded ? <span aria-hidden className="-ml-1.5 h-3 w-px animate-[caret_1s_steps(1)_infinite] bg-fg" /> : null}
          </span>
          <span className="w-[42px] text-right font-mono text-[11px] text-faint opacity-0 transition-opacity duration-150 group-hover:opacity-100">
            {t("Visit", "Visiter")} ↗
          </span>
        </div>

        <div className="relative aspect-[16/10] overflow-hidden bg-canvas">
          {/* Loading bar while the address is typed */}
          <motion.span
            aria-hidden
            className="absolute inset-x-0 top-0 z-10 h-0.5 origin-left bg-brand-display"
            initial={false}
            animate={{ scaleX: loaded ? 1 : typed.length / host.length, opacity: loaded ? 0 : 1 }}
            transition={{ duration: loaded ? 0.25 : 0.05 }}
          />
          <AnimatePresence initial={false}>
            <motion.div
              key={site.slug}
              className="absolute inset-0"
              initial={{ opacity: 0, scale: 1.015 }}
              animate={{ opacity: loaded ? 1 : 0.7, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            >
              <Image
                src={site.shot.src}
                alt={site.shot.alt}
                width={site.shot.width}
                height={site.shot.height}
                sizes="(min-width: 1024px) 900px, 100vw"
                priority={index === 0}
                className="h-full w-full object-cover object-top"
              />
            </motion.div>
          </AnimatePresence>
        </div>
      </a>

      {/* Which site is live on screen */}
      <ol className="grid content-start gap-1 max-lg:grid-cols-2 max-sm:grid-cols-1" aria-label={t("Live client sites", "Sites clients en ligne")}>
        {liveSites.map((s, i) => {
          const active = i === index;
          return (
            <li key={s.slug}>
              <button
                type="button"
                onClick={() => setIndex(i)}
                aria-current={active ? "true" : undefined}
                className={cx(
                  "relative grid w-full grid-cols-[24px_minmax(0,1fr)] items-center gap-2 overflow-hidden rounded-[10px] px-3 py-2.5 text-left transition-[background-color,box-shadow] duration-150",
                  active ? "bg-surface shadow-[var(--highlight)] ring-1 ring-line" : "hover:bg-surface/60",
                )}
              >
                <span className="font-mono text-xs text-faint">{String(i + 1).padStart(2, "0")}</span>
                <span className="min-w-0">
                  <span className={cx("flex items-center gap-2 truncate text-sm", active ? "text-fg" : "text-muted")}>
                    {s.name}
                    {active ? <Marker /> : null}
                  </span>
                  <span className="block truncate text-xs text-faint">{s.kind}</span>
                </span>
                {/* Progress until the next site */}
                {active && !reduce && !paused ? (
                  <motion.span
                    key={`p-${index}`}
                    aria-hidden
                    className="absolute bottom-0 left-0 h-px w-full origin-left bg-line-strong"
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ duration: HOLD_MS / 1000, ease: "linear" }}
                  />
                ) : null}
              </button>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
