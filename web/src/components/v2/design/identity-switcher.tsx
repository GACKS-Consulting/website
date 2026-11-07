"use client";

import { useEffect, useState, type CSSProperties, type ReactNode } from "react";
import { useLocale } from "next-intl";
import { useT } from "@/lib/i18n";
import { cx } from "../ui";
import { lamer, moriva, piko } from "./brand-fonts";
import { SelectionFrame } from "./selection-frame";

// Hero moment for /design: one canvas, three identities. Switching brand
// re-themes every artboard (logo, palette, type, business card, social post)
// so the page shows the idea it sells: one identity, carried everywhere.
// Colours tween; content re-enters with the shared `rise` entrance.

type Swatch = { name: string; hex: string };

type Brand = {
  id: string;
  name: string;
  kind: string;
  font: string;
  fontName: string;
  swatches: [Swatch, Swatch, Swatch, Swatch];
  logoBoard: { bg: string; fg: string; accent: string };
  card: { bg: string; fg: string; accent: string; backBg: string; backFg: string; person: string; role: string; contact: [string, string, string] };
  post: { bg: string; fg: string; accent: string; headline: string; cta: string; handle: string };
  cursor: { x: string; y: string };
};

const brands: Brand[] = [
  {
    id: "piko",
    name: "Piko",
    kind: "Lifestyle store",
    font: piko.className,
    fontName: "Outfit",
    swatches: [
      { name: "Blush", hex: "#EAC3C3" },
      { name: "Piko blue", hex: "#0D4BD6" },
      { name: "Sunshine", hex: "#FFD028" },
      { name: "Ink", hex: "#111111" },
    ],
    logoBoard: { bg: "#EAC3C3", fg: "#0D4BD6", accent: "#FFD028" },
    card: {
      bg: "#F7F3EE",
      fg: "#111111",
      accent: "#0D4BD6",
      backBg: "#FFD028",
      backFg: "#0D4BD6",
      person: "Maya Laurent",
      role: "Co-founder",
      contact: ["maya@piko.mu", "+230 5801 2046", "piko.mu"],
    },
    post: { bg: "#0D4BD6", fg: "#FFFFFF", accent: "#FFD028", headline: "Little things, better days", cta: "Shop now", handle: "piko.lifestyle" },
    cursor: { x: "76%", y: "66%" },
  },
  {
    id: "lamer",
    name: "Lamer Table",
    kind: "Seafood restaurant",
    font: lamer.className,
    fontName: "Cormorant Garamond",
    swatches: [
      { name: "Deep sea", hex: "#1E2F55" },
      { name: "Coral", hex: "#D2553A" },
      { name: "Sand", hex: "#F3EBDD" },
      { name: "Lagoon", hex: "#6FA3B5" },
    ],
    logoBoard: { bg: "#1E2F55", fg: "#F3EBDD", accent: "#D2553A" },
    card: {
      bg: "#F3EBDD",
      fg: "#1E2F55",
      accent: "#D2553A",
      backBg: "#1E2F55",
      backFg: "#F3EBDD",
      person: "Julien Moreau",
      role: "Head chef",
      contact: ["table@lamer.mu", "+230 5923 4410", "Grand Baie"],
    },
    post: { bg: "#F3EBDD", fg: "#1E2F55", accent: "#D2553A", headline: "The coast is served", cta: "Book a table", handle: "lamertable" },
    cursor: { x: "70%", y: "80%" },
  },
  {
    id: "moriva",
    name: "Moriva",
    kind: "Property developer",
    font: moriva.className,
    fontName: "Marcellus",
    swatches: [
      { name: "Forest", hex: "#2F4A3A" },
      { name: "Linen", hex: "#EEE9DF" },
      { name: "Stone", hex: "#B9A98E" },
      { name: "Charcoal", hex: "#1F2421" },
    ],
    logoBoard: { bg: "#EEE9DF", fg: "#2F4A3A", accent: "#B9A98E" },
    card: {
      bg: "#2F4A3A",
      fg: "#EEE9DF",
      accent: "#B9A98E",
      backBg: "#EEE9DF",
      backFg: "#2F4A3A",
      person: "Aanya Ramdin",
      role: "Property advisor",
      contact: ["aanya@moriva.mu", "+230 5744 1802", "moriva.mu"],
    },
    post: { bg: "#2F4A3A", fg: "#EEE9DF", accent: "#B9A98E", headline: "Find where you belong", cta: "View homes", handle: "moriva.mu" },
    cursor: { x: "66%", y: "74%" },
  },
];

const CYCLE_MS = 6000;

/* ---------- Logos, drawn in code so they recolour with the board ---------- */

function Logo({ brand, fg, accent, className }: { brand: Brand; fg: string; accent: string; className?: string }) {
  if (brand.id === "piko") {
    return (
      <span className={cx("relative inline-flex items-start font-bold tracking-[-0.02em]", brand.font, className)} style={{ color: fg }}>
        PIKO
        <svg viewBox="0 0 24 24" className="-mt-[0.12em] ml-[0.04em] size-[0.48em]" aria-hidden>
          <path d="M12 0C12.8 6.4 17.6 11.2 24 12 17.6 12.8 12.8 17.6 12 24 11.2 17.6 6.4 12.8 0 12 6.4 11.2 11.2 6.4 12 0Z" fill={accent} />
        </svg>
      </span>
    );
  }
  if (brand.id === "lamer") {
    return (
      <span className={cx("inline-flex flex-col items-center", brand.font, className)} style={{ color: fg }}>
        <svg viewBox="0 0 40 40" className="mb-[0.18em] size-[1.1em]" fill="none" aria-hidden>
          <circle cx="20" cy="20" r="18" stroke={fg} strokeWidth="1.6" />
          <path d="M7 24c3-4 6.5-4 9.5 0s6.5 4 9.5 0 5.5-3.5 7-1" stroke={accent} strokeWidth="2" strokeLinecap="round" />
          <path d="M9 18.5c2.6-6 8.4-8.6 14-6.4 3.2 1.3 4.6 4.3 3.4 6.4-1 1.8-3.6 1.8-4.6.2" stroke={fg} strokeWidth="1.6" strokeLinecap="round" />
        </svg>
        <span className="leading-none font-semibold tracking-[0.22em]">LAMER</span>
        <span className="mt-[0.3em] text-[0.32em] leading-none font-semibold tracking-[0.5em]" style={{ color: accent }}>
          TABLE
        </span>
      </span>
    );
  }
  return (
    <span className={cx("inline-flex flex-col items-center", brand.font, className)} style={{ color: fg }}>
      <svg viewBox="0 0 40 32" className="mb-[0.22em] h-[0.9em] w-auto" fill="none" aria-hidden>
        <path d="M4 30V4l16 15L36 4v26" stroke={fg} strokeWidth="2" strokeLinejoin="round" />
        <path d="M11 30l7-8 3 3 3-4 6 9z" fill={accent} />
      </svg>
      <span className="leading-none tracking-[0.24em]">MORIVA</span>
    </span>
  );
}

/** A soft brand motif for the social post. */
function Motif({ brand, color }: { brand: Brand; color: string }) {
  if (brand.id === "piko") {
    return (
      <svg viewBox="0 0 120 80" className="h-full w-full" fill={color} aria-hidden>
        {[
          [18, 18, 14],
          [92, 14, 9],
          [70, 52, 18],
          [30, 60, 8],
        ].map(([x, y, r]) => (
          <path
            key={`${x}-${y}`}
            transform={`translate(${x - r} ${y - r}) scale(${(r * 2) / 24})`}
            d="M12 0C12.8 6.4 17.6 11.2 24 12 17.6 12.8 12.8 17.6 12 24 11.2 17.6 6.4 12.8 0 12 6.4 11.2 11.2 6.4 12 0Z"
          />
        ))}
      </svg>
    );
  }
  if (brand.id === "lamer") {
    return (
      <svg viewBox="0 0 120 80" className="h-full w-full" fill="none" stroke={color} strokeWidth="1.6" strokeLinecap="round" aria-hidden>
        {[22, 36, 50, 64].map((y) => (
          <path key={y} d={`M0 ${y}c10-7 20-7 30 0s20 7 30 0 20-7 30 0 20 7 30 0`} />
        ))}
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 120 80" className="h-full w-full" fill="none" stroke={color} strokeWidth="1.6" strokeLinejoin="round" aria-hidden>
      <path d="M0 70 30 34l16 18 22-32 22 30 10-10 20 30" />
      <path d="M0 78h120" />
    </svg>
  );
}

/* ---------- Artboards ---------- */

function Board({ label, meta, className, children }: { label: string; meta?: string; className?: string; children: ReactNode }) {
  return (
    <figure className={cx("flex min-w-0 flex-col", className)}>
      <figcaption className="mb-2 flex items-center justify-between font-mono text-[11px] text-faint">
        <span>{label}</span>
        {meta ? <span className="tabular-nums">{meta}</span> : null}
      </figcaption>
      {children}
    </figure>
  );
}

const tween = "transition-[background-color,color] duration-500 ease-[cubic-bezier(0.2,0,0,1)]";

// French text for the sample brands, keyed by brand id. Names, colours and
// contact details are the brands' own and stay as they are.
const frBrand: Record<string, { kind: string; swatches: string[]; role: string; headline: string; cta: string }> = {
  piko: {
    kind: "Boutique lifestyle",
    swatches: ["Rose poudré", "Bleu Piko", "Soleil", "Encre"],
    role: "Cofondatrice",
    headline: "Petits détails, jours meilleurs",
    cta: "J’achète",
  },
  lamer: {
    kind: "Restaurant de fruits de mer",
    swatches: ["Bleu marine", "Corail", "Sable", "Lagon"],
    role: "Chef de cuisine",
    headline: "La côte est servie",
    cta: "Réserver une table",
  },
  moriva: {
    kind: "Promoteur immobilier",
    swatches: ["Forêt", "Lin", "Pierre", "Charbon"],
    role: "Conseillère immobilière",
    headline: "Trouvez où vous appartenez",
    cta: "Voir les maisons",
  },
};

function localizeBrand(b: Brand, locale: string): Brand {
  if (locale !== "fr") return b;
  const f = frBrand[b.id];
  if (!f) return b;
  return {
    ...b,
    kind: f.kind,
    swatches: b.swatches.map((s, i) => ({ ...s, name: f.swatches[i] ?? s.name })) as Brand["swatches"],
    card: { ...b.card, role: f.role },
    post: { ...b.post, headline: f.headline, cta: f.cta },
  };
}

export function IdentitySwitcher() {
  const t = useT();
  const locale = useLocale();
  const [index, setIndex] = useState(0);
  const [auto, setAuto] = useState(true);
  const [paused, setPaused] = useState(false);
  const brand = localizeBrand(brands[index], locale);

  useEffect(() => {
    if (!auto || paused) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = window.setTimeout(() => setIndex((i) => (i + 1) % brands.length), CYCLE_MS);
    return () => window.clearTimeout(t);
  }, [auto, paused, index]);

  const pick = (i: number) => {
    setAuto(false);
    setIndex(i);
  };

  const sw = brand.swatches;

  return (
    <div
      className="overflow-hidden rounded-[20px] bg-surface ring-1 ring-line"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      {/* Toolbar: one tab per identity */}
      <div className="flex items-center gap-1 border-b border-line px-2 py-2 sm:px-3">
        <div role="tablist" aria-label={t("Sample identities", "Identités d’exemple")} className="flex min-w-0 gap-1 overflow-x-auto">
          {brands.map((raw, i) => {
            const b = localizeBrand(raw, locale);
            const active = i === index;
            return (
              <button
                key={b.id}
                role="tab"
                type="button"
                aria-selected={active}
                onClick={() => pick(i)}
                data-analytics-label={`design_identity_tab:${b.id}`}
                className={cx(
                  "relative flex shrink-0 items-center gap-2 overflow-hidden rounded-[8px] px-3 py-1.5 text-[13px] transition-colors",
                  active ? "bg-surface-2 text-fg ring-1 ring-line" : "text-muted hover:text-fg",
                )}
              >
                <span className="size-2.5 rounded-[3px]" style={{ backgroundColor: b.card.accent }} />
                {b.name}
                <span className="hidden text-faint sm:inline">{b.kind}</span>
                {active && auto ? (
                  <span
                    key={`${b.id}-${paused}`}
                    aria-hidden
                    className="absolute inset-x-0 bottom-0 h-px origin-left bg-brand-display"
                    style={{ animation: paused ? "none" : `identity-progress ${CYCLE_MS}ms linear forwards`, transform: paused ? "scaleX(0)" : undefined }}
                  />
                ) : null}
              </button>
            );
          })}
        </div>
        <span className="ml-auto hidden shrink-0 pr-1 font-mono text-[11px] text-faint sm:block">
          {brand.name.toLowerCase().replace(" ", "-")}.fig
        </span>
      </div>

      {/* Canvas */}
      <div
        className="relative p-4 sm:p-8"
        style={{
          backgroundImage: "radial-gradient(var(--line-strong) 1px, transparent 1px)",
          backgroundSize: "20px 20px",
        }}
      >
        <div className="grid gap-x-6 gap-y-8 lg:grid-cols-12">
          {/* Logo */}
          <Board label="Logo" meta="1600 × 1000" className="lg:col-span-7">
            <div className={cx("relative grid aspect-[16/10] place-items-center rounded-[12px]", tween)} style={{ backgroundColor: brand.logoBoard.bg }}>
              <div key={brand.id} className="rise relative px-6 py-5">
                <Logo brand={brand} fg={brand.logoBoard.fg} accent={brand.logoBoard.accent} className="text-[44px] sm:text-[72px] lg:text-[80px]" />
                <SelectionFrame className="inset-0" tag={brand.id === "piko" ? t("Wordmark", "Logotype") : t("Emblem + wordmark", "Emblème + logotype")} />
              </div>
              {/* Collaborator cursor, the yellow GACKS pop */}
              <span
                aria-hidden
                className="absolute hidden transition-[left,top] duration-700 ease-[cubic-bezier(0.2,0,0,1)] sm:block"
                style={{ left: brand.cursor.x, top: brand.cursor.y }}
              >
                <svg viewBox="0 0 16 16" className="size-4 drop-shadow-[0_1px_1px_rgba(0,0,0,0.25)]" aria-hidden>
                  <path d="M1 1l5.5 13.5 2-5.5 5.5-2z" fill="#FFD60A" stroke="#111111" strokeWidth="1" strokeLinejoin="round" />
                </svg>
                <span className="ml-3 inline-block rounded-[4px] bg-[#FFD60A] px-1.5 py-0.5 text-[11px] font-medium text-[#111111]">GACKS</span>
              </span>
            </div>
          </Board>

          {/* Palette + type */}
          <div className="grid gap-x-6 gap-y-8 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1 lg:grid-rows-[auto_1fr]">
            <Board label={t("Colour", "Couleurs")} meta={t("4 swatches", "4 nuances")}>
              <div className="grid grid-cols-4 overflow-hidden rounded-[12px] ring-1 ring-line">
                {sw.map((s) => (
                  <div key={s.name} className="min-w-0">
                    <div className={cx("h-16 sm:h-20", tween)} style={{ backgroundColor: s.hex }} />
                    <div className="bg-canvas px-2 py-2">
                      <p className="truncate text-[11px] text-fg">{s.name}</p>
                      <p className="font-mono text-[10px] text-faint uppercase tabular-nums">{s.hex}</p>
                    </div>
                  </div>
                ))}
              </div>
            </Board>
            <Board label={t("Typography", "Typographie")} meta={brand.fontName}>
              <div key={brand.id} className={cx("rise flex flex-1 flex-col justify-between gap-4 rounded-[12px] bg-canvas px-5 py-4 ring-1 ring-line", brand.font)}>
                <div className="flex items-end justify-between gap-4">
                  <span className="text-[72px] leading-[0.85] text-fg">Aa</span>
                  <span className="pb-1 text-right font-mono text-[11px] leading-relaxed text-faint">
                    {t("Headline 48", "Titre 48")}
                    <br />
                    {t("Body 16", "Texte 16")}
                  </span>
                </div>
                <p className="text-[15px] leading-snug break-all text-muted">
                  ABCDEFGHIJKLMNOPQRSTUVWXYZ
                  <br />
                  abcdefghijklmnopqrstuvwxyz 0123456789
                </p>
              </div>
            </Board>
          </div>

          {/* Business card, front over back */}
          <Board label={t("Business card", "Carte de visite")} meta="85 × 55 mm" className="lg:col-span-7">
            <div className="relative grid flex-1 place-items-center rounded-[12px] bg-canvas px-4 py-10 ring-1 ring-line sm:py-12">
              <div className="relative w-[78%] max-w-[380px]">
                <div
                  className={cx("absolute inset-0 flex translate-x-[9%] -translate-y-[12%] rotate-[5deg] items-start justify-end rounded-[10px] p-[5%] shadow-[0_8px_24px_-8px_rgba(0,0,0,0.35)]", tween)}
                  style={{ backgroundColor: brand.card.backBg }}
                >
                  {null}
                </div>
                <div
                  className={cx("relative flex aspect-[85/55] flex-col justify-between rounded-[10px] p-[6%] shadow-[0_10px_30px_-10px_rgba(0,0,0,0.45)]", tween)}
                  style={{ backgroundColor: brand.card.bg, color: brand.card.fg }}
                >
                  <div key={brand.id} className="rise flex h-full flex-col justify-between">
                    <Logo brand={brand} fg={brand.card.accent} accent={brand.id === "piko" ? "#FFD028" : brand.card.accent} className="self-start text-[20px]" />
                    <div className="flex items-end justify-between gap-3">
                      <div>
                        <p className={cx("text-[15px] leading-tight", brand.font, brand.id === "piko" ? "font-bold" : "font-semibold")}>{brand.card.person}</p>
                        <p className="text-[11px] opacity-70">{brand.card.role}</p>
                      </div>
                      <div className="text-right text-[10px] leading-[1.5] opacity-80">
                        {brand.card.contact.map((c) => (
                          <p key={c}>{c}</p>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </Board>

          {/* Social post */}
          <Board label={t("Social post", "Publication sociale")} meta="1080 × 1350" className="lg:col-span-5">
            <div className="grid flex-1 place-items-center rounded-[12px] bg-canvas px-4 py-6 ring-1 ring-line">
              <div className="w-full max-w-[200px] overflow-hidden sm:max-w-[260px] rounded-[12px] bg-surface ring-1 ring-line">
                <div className="flex items-center gap-2 px-3 py-2">
                  <span className={cx("size-5 rounded-full", tween)} style={{ backgroundColor: brand.post.bg }} />
                  <span className="text-[11px] text-fg">{brand.post.handle}</span>
                  <span className="ml-auto text-[11px] text-faint">···</span>
                </div>
                <div
                  className={cx("relative flex aspect-[4/5] flex-col p-4 sm:p-5", tween)}
                  style={{ backgroundColor: brand.post.bg, color: brand.post.fg } as CSSProperties}
                >
                  <div key={brand.id} className="rise flex h-full flex-col">
                    <Logo brand={brand} fg={brand.post.fg} accent={brand.post.accent} className="self-start text-[16px]" />
                    <p className={cx("mt-auto text-[22px] leading-[1.02] sm:text-[28px]", brand.font, brand.id === "piko" ? "font-bold tracking-[-0.02em]" : brand.id === "lamer" ? "font-semibold" : "")}>
                      {brand.post.headline}
                    </p>
                    <span
                      className="mt-4 self-start rounded-full px-3 py-1 text-[11px] font-medium"
                      style={{ backgroundColor: brand.post.accent, color: brand.id === "moriva" ? "#1F2421" : brand.id === "lamer" ? "#FFFFFF" : "#111111" }}
                    >
                      {brand.post.cta}
                    </span>
                    <div className="pointer-events-none absolute top-4 right-4 h-[34%] w-[48%] opacity-80">
                      <Motif brand={brand} color={brand.post.accent} />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </Board>
        </div>
      </div>
    </div>
  );
}
