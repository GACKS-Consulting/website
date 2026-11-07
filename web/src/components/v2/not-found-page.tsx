"use client";

import { Link } from "@/i18n/navigation";
import { useRouter } from "@/i18n/navigation";
import { useEffect, useState } from "react";
import { useT } from "@/lib/i18n";
import { routes } from "@/lib/navigation";
import { buttonClass } from "./ui";

// v2 404. The missing page "went to the beach": the whole screen is a lagoon
// at sunset, drawn in code, with the message centred in the sky. A countdown
// takes the visitor home unless they choose to stay.

const SECONDS = 10;

// One row of waves, wide enough to cover any screen when the SVG slices.
const WAVE = Array.from({ length: 40 }, () => "c12-7 24-7 36 0s24 7 36 0").join(" ");

/** The lagoon at sunset, shared by the 404 and error pages. */
export function BeachScene() {
  const rows = [
    { y: 26, dash: "120 36", o: 0.7, d: 9 },
    { y: 58, dash: "80 28", o: 0.55, d: 12 },
    { y: 94, dash: "140 44", o: 0.42, d: 15 },
    { y: 134, dash: "90 30", o: 0.3, d: 18 },
    { y: 180, dash: "160 50", o: 0.2, d: 22 },
  ];
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      {/* Sun, half set behind the horizon */}
      <div className="absolute bottom-[28%] left-1/2 h-[clamp(56px,6.5vw,104px)] w-[clamp(112px,13vw,208px)] -translate-x-1/2 overflow-hidden">
        <div className="absolute inset-x-0 top-0 aspect-square rounded-full bg-accent" />
      </div>

      {/* Birds */}
      <svg viewBox="0 0 80 30" className="absolute top-[16%] left-[74%] w-[clamp(40px,4vw,64px)] max-sm:hidden text-faint" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
        <path d="M2 14q6-6 12 0q6-6 12 0M44 6q4-4 8 0q4-4 8 0" />
      </svg>

      {/* Lagoon */}
      <div className="absolute inset-x-0 bottom-0 h-[28%] border-t border-brand-display/50 bg-brand-display/[0.1]">
        {/* Sun on the water */}
        <div className="absolute top-3 left-1/2 grid -translate-x-1/2 justify-items-center gap-2.5">
          {[0.8, 0.56, 0.36, 0.2].map((w, i) => (
            <span
              key={w}
              className="block h-[3px] rounded-full bg-accent"
              style={{ width: `clamp(${Math.round(120 * w)}px, ${16 * w}vw, ${Math.round(250 * w)}px)`, opacity: 0.85 - i * 0.15 }}
            />
          ))}
        </div>
        <svg viewBox="0 0 1440 220" preserveAspectRatio="xMidYMin slice" className="absolute inset-0 h-full w-full" fill="none">
          {rows.map((r) => (
            <path
              key={r.y}
              d={`M-60 ${r.y} ${WAVE}`}
              className="flow-dash stroke-brand-display"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeDasharray={r.dash}
              style={{ opacity: r.o, animationDuration: `${r.d}s` }}
            />
          ))}
        </svg>
      </div>
    </div>
  );
}

export function NotFoundPage() {
  const t = useT();
  const router = useRouter();
  const [left, setLeft] = useState(SECONDS);
  const [stay, setStay] = useState(false);

  useEffect(() => {
    if (stay) return;
    if (left <= 0) {
      router.push(routes.home);
      return;
    }
    const timer = window.setTimeout(() => setLeft((s) => s - 1), 1000);
    return () => window.clearTimeout(timer);
  }, [left, stay, router]);

  return (
    <div data-v2 className="bg-canvas text-fg">
      <section className="relative min-h-[max(100dvh,640px)] overflow-hidden">
        <BeachScene />

        {/* Message, centred in the sky */}
        <div className="relative flex min-h-[max(64dvh,440px)] flex-col items-center justify-center px-6 pt-20 text-center">
          <h1 className="rise text-[40px] leading-[1.05] font-medium tracking-[-0.03em] text-balance text-fg sm:text-[56px]">
            {t("This page went to the", "Cette page est partie à la")} <span className="text-brand-display">{t("beach", "plage")}</span>
          </h1>
          <p className="rise mt-5 max-w-[540px] text-[17px] leading-[1.6] text-pretty text-muted" style={{ animationDelay: "60ms" }}>
            {t("The link may be old or mistyped. Everything else is still here.", "Le lien est peut-être ancien ou mal saisi. Tout le reste est toujours là.")}
          </p>

          <div className="rise mt-8 flex flex-wrap items-center justify-center gap-3" style={{ animationDelay: "120ms" }}>
            <Link href={routes.home} data-analytics-label="404_home" className={buttonClass("primary", "lg")}>
              {t("Back to home", "Retour à l’accueil")}
            </Link>
            {!stay ? (
              <button type="button" onClick={() => setStay(true)} className={buttonClass("secondary", "lg")}>
                {t("Stay here", "Rester ici")}
              </button>
            ) : null}
          </div>

          <div className="rise mt-6 w-full max-w-[240px]" style={{ animationDelay: "160ms" }} aria-live="polite">
            {stay ? (
              <p className="text-sm text-faint">{t("Staying put. Take your time.", "On reste ici. Prenez votre temps.")}</p>
            ) : (
              <>
                <p className="text-sm text-muted">
                  {t("Taking you home in", "Retour à l’accueil dans")} <span className="font-mono text-fg tabular-nums">{left} {t("s", "s")}</span>
                </p>
                <div className="mt-2 h-0.5 overflow-hidden rounded-full bg-line">
                  <div className="h-full origin-left bg-brand-display" style={{ animation: `identity-progress ${SECONDS}s linear forwards` }} />
                </div>
              </>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
