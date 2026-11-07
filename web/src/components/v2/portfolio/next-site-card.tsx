"use client";

import { useEffect, useState } from "react";
import { useReducedMotion } from "framer-motion";
import { useLocale } from "next-intl";
import { useT } from "@/lib/i18n";
import { StartProjectButton } from "../start-project";
import { BrowserFrame } from "../ui";

// The empty slot at the end of the gallery: a browser frame whose address bar
// types out the visitor's future site, over a faint wireframe being sketched.

const DOMAINS = {
  en: ["yourbusiness.mu", "yourshop.mu", "yoursalon.mu", "yourrestaurant.mu", "yourbrand.mu"],
  fr: ["votreentreprise.mu", "votreboutique.mu", "votresalon.mu", "votrerestaurant.mu", "votremarque.mu"],
};

function useTypedDomain(domains: string[]) {
  const reduce = useReducedMotion();
  const [text, setText] = useState(domains[0]);

  useEffect(() => {
    if (reduce) return;
    let word = 0;
    let len = domains[0].length;
    let deleting = true;
    let timer: number;
    const tick = () => {
      const target = domains[word];
      if (deleting) {
        len -= 1;
        if (len <= 0) {
          deleting = false;
          word = (word + 1) % domains.length;
        }
      } else {
        len += 1;
      }
      const current = domains[word];
      setText(current.slice(0, Math.max(0, len)));
      let delay = deleting ? 45 : 85;
      if (!deleting && len >= current.length) {
        deleting = true;
        delay = 2200; // hold the finished domain
      }
      if (target !== current && len === 0) delay = 300;
      timer = window.setTimeout(tick, delay);
    };
    timer = window.setTimeout(tick, 2200);
    return () => window.clearTimeout(timer);
  }, [reduce, domains]);

  return text;
}

/** Wireframe of a site being sketched: nav, hero block, three cards. */
function Wireframe() {
  const bar = "rounded-[3px] bg-line-strong";
  return (
    <div aria-hidden className="absolute inset-0 p-5 sm:p-7">
      <div className="flex items-center justify-between">
        <span className="flex items-center gap-2">
          <span className="size-3 rounded-[3px] bg-accent" />
          <span className={`${bar} h-2 w-14`} />
        </span>
        <span className="flex gap-3">
          <span className={`${bar} h-1.5 w-8 opacity-70`} />
          <span className={`${bar} h-1.5 w-8 opacity-70`} />
          <span className={`${bar} h-1.5 w-8 opacity-70`} />
          <span className="h-4 w-12 rounded-[4px] bg-brand-display/70" />
        </span>
      </div>
      <div className="mt-8 grid grid-cols-[1.2fr_1fr] gap-6">
        <div>
          <span className={`${bar} block h-3 w-[85%]`} />
          <span className={`${bar} mt-2 block h-3 w-[60%]`} />
          <span className={`${bar} mt-4 block h-1.5 w-[90%] opacity-60`} />
          <span className={`${bar} mt-1.5 block h-1.5 w-[70%] opacity-60`} />
          <span className="mt-4 block h-4 w-16 rounded-[4px] border border-brand-display/60" />
        </div>
        <div className="rounded-[6px] border border-dashed border-line-strong" />
      </div>
      <div className="mt-6 grid grid-cols-3 gap-3 max-sm:hidden">
        {[0, 1, 2].map((i) => (
          <span key={i} className="h-10 rounded-[6px] border border-dashed border-line-strong" />
        ))}
      </div>
    </div>
  );
}

export function NextSiteCard({ index }: { index: number }) {
  const t = useT();
  const locale = useLocale();
  const domain = useTypedDomain(locale === "fr" ? DOMAINS.fr : DOMAINS.en);
  return (
    <div className="group">
      <BrowserFrame
        url={undefined}
        className="relative border border-dashed border-line-strong ring-0 transition-[border-color] duration-150 group-hover:border-fg/30"
      >
        {/* Address bar with the typing domain sits over the frame's own header. */}
        <span className="absolute top-0 right-0 left-0 flex h-8 items-center justify-center font-mono text-[11px] text-faint">
          <span aria-hidden>https://</span>
          <span className="text-fg">{domain}</span>
          <span aria-hidden className="ml-px inline-block h-3 w-px animate-[caret_1s_steps(1)_infinite] bg-fg" />
        </span>
        <div className="relative aspect-[16/10] overflow-hidden bg-[radial-gradient(var(--line)_1px,transparent_1px)] [background-size:16px_16px]">
          <Wireframe />
        </div>
      </BrowserFrame>
      <div className="mt-5 grid grid-cols-[32px_minmax(0,1fr)] gap-x-3">
        <span className="pt-1 font-mono text-xs text-faint">{String(index).padStart(2, "0")}</span>
        <div>
          <p className="text-[17px] font-medium text-fg">
            {t("Your website", "Votre site web")} <span className="text-muted">{t("could be next", "pourrait être le prochain")}</span>
          </p>
          <p className="mt-1.5 text-[15px] leading-relaxed text-muted">
            {t("Designed, built and live in a few weeks, then looked after by us.", "Conçu, développé et en ligne en quelques semaines, puis suivi par nos soins.")}
          </p>
          <StartProjectButton location="portfolio-slot" service="websites" className="mt-5" />
        </div>
      </div>
    </div>
  );
}
