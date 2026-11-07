"use client";

import { useSyncExternalStore } from "react";
import { useT } from "@/lib/i18n";
import { cx } from "./ui";

export const THEME_KEY = "gacks-theme";

/**
 * Runs in <head> before first paint so the page never flashes the wrong
 * theme. Dark is the default; an explicit choice is remembered.
 */
export const themeScript = `(function(){try{var t=localStorage.getItem('${THEME_KEY}');document.documentElement.dataset.theme=t==='light'?'light':'dark'}catch(e){document.documentElement.dataset.theme='dark'}})()`;

type Theme = "dark" | "light";

// The theme lives on <html data-theme>; every toggle (header, footer) reads it
// from there, so they stay in sync without shared React state.
function subscribe(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
  return () => observer.disconnect();
}

const readTheme = (): Theme =>
  document.documentElement.dataset.theme === "light" ? "light" : "dark";

export function ThemeToggle({ className }: { className?: string }) {
  const t = useT();
  const theme = useSyncExternalStore(subscribe, readTheme, () => "dark" as Theme);
  const next: Theme = theme === "light" ? "dark" : "light";

  return (
    <button
      type="button"
      onClick={() => {
        document.documentElement.dataset.theme = next;
        try {
          localStorage.setItem(THEME_KEY, next);
        } catch {}
      }}
      aria-label={t(`Switch to ${next} theme`, `Passer au thème ${next === "dark" ? "sombre" : "clair"}`)}
      data-analytics-label={`theme_toggle:${next}`}
      className={cx(
        "grid size-9 place-items-center rounded-lg text-muted transition-colors hover:bg-surface-2 hover:text-fg",
        className,
      )}
    >
      {/* Both icons render; CSS picks one so SSR and the pre-paint script agree. */}
      <svg viewBox="0 0 16 16" className="hidden size-4 dark:block" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden>
        <circle cx="8" cy="8" r="3" />
        <path d="M8 1.5v1.5M8 13v1.5M1.5 8H3M13 8h1.5M3.4 3.4l1 1M11.6 11.6l1 1M3.4 12.6l1-1M11.6 4.4l1-1" />
      </svg>
      <svg viewBox="0 0 16 16" className="block size-4 dark:hidden" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden>
        <path d="M13.5 9.5A5.5 5.5 0 0 1 6.5 2.5a5.5 5.5 0 1 0 7 7Z" />
      </svg>
    </button>
  );
}
