"use client";

import { useEffect, useId, useRef, useState, useSyncExternalStore } from "react";
import { useT } from "@/lib/i18n";
import { cx } from "./ui";

// A new key leaves legacy binary-toggle choices behind. System is now an
// explicit preference, and the default for visitors using the old control.
export const THEME_KEY = "gacks-theme-preference";

/**
 * Runs in <head> before first paint so the page never flashes the wrong
 * theme. Follow the OS preference unless the visitor has chosen a theme.
 */
export const themeScript = `(function(){var d=document.documentElement,m=window.matchMedia('(prefers-color-scheme: dark)'),t;try{t=localStorage.getItem('${THEME_KEY}')}catch(e){}d.dataset.themePreference=t==='light'||t==='dark'?t:'system';function apply(){d.dataset.theme=d.dataset.themePreference==='system'?(m.matches?'dark':'light'):d.dataset.themePreference}apply();m.addEventListener('change',function(){if(d.dataset.themePreference==='system')apply()})})()`;

type ThemePreference = "system" | "dark" | "light";

// The theme lives on <html data-theme>; every toggle (header, footer) reads it
// from there, so they stay in sync without shared React state.
function subscribe(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme", "data-theme-preference"] });
  return () => observer.disconnect();
}

const readPreference = (): ThemePreference => {
  const value = document.documentElement.dataset.themePreference;
  return value === "light" || value === "dark" ? value : "system";
};

export function ThemeToggle({ className, placement = "bottom" }: { className?: string; placement?: "top" | "bottom" }) {
  const t = useT();
  const preference = useSyncExternalStore(subscribe, readPreference, () => "system" as ThemePreference);
  const [open, setOpen] = useState(false);
  const wrapper = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const menu = useRef<HTMLDivElement>(null);
  const id = useId();
  const options: { value: ThemePreference; label: string }[] = [
    { value: "system", label: t("System", "Système") },
    { value: "light", label: t("Light", "Clair") },
    { value: "dark", label: t("Dark", "Sombre") },
  ];

  useEffect(() => {
    if (!open) return;
    menu.current?.querySelector<HTMLButtonElement>('[aria-checked="true"]')?.focus();
    const closeOutside = (event: PointerEvent) => {
      if (!wrapper.current?.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener("pointerdown", closeOutside);
    return () => document.removeEventListener("pointerdown", closeOutside);
  }, [open]);

  const choose = (next: ThemePreference) => {
    const root = document.documentElement;
    root.dataset.themePreference = next;
    root.dataset.theme = next === "system"
      ? (window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light")
      : next;
    try { localStorage.setItem(THEME_KEY, next); } catch {}
    setOpen(false);
    trigger.current?.focus();
  };

  return (
    <div
      ref={wrapper}
      className={cx("relative", className)}
      onBlur={(event) => { if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setOpen(false); }}
      onKeyDown={(event) => {
        if (event.key === "Escape" && open) {
          event.preventDefault();
          event.stopPropagation();
          setOpen(false);
          trigger.current?.focus();
        } else if (["ArrowDown", "ArrowUp", "Home", "End"].includes(event.key)) {
          event.preventDefault();
          if (!open) { setOpen(true); return; }
          const items = Array.from(menu.current?.querySelectorAll<HTMLButtonElement>('[role="menuitemradio"]') ?? []);
          const current = items.indexOf(document.activeElement as HTMLButtonElement);
          const next = event.key === "Home" ? 0 : event.key === "End" ? items.length - 1 : (current + (event.key === "ArrowUp" ? -1 : 1) + items.length) % items.length;
          items[next]?.focus();
        }
      }}
    >
      <button
        ref={trigger}
        type="button"
        aria-label={t("Colour theme", "Thème de couleur")}
        aria-haspopup="menu"
        aria-expanded={open}
        aria-controls={open ? id : undefined}
        onClick={() => setOpen(!open)}
        className={cx("grid size-9 cursor-pointer place-items-center rounded-lg text-muted transition-colors hover:bg-surface-2 hover:text-fg", open && "bg-surface-2 text-fg")}
      >
      {/* CSS picks the icon from the actual applied theme before hydration. */}
      <svg viewBox="0 0 16 16" className="hidden size-4 dark:block" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden>
        <circle cx="8" cy="8" r="3" />
        <path d="M8 1.5v1.5M8 13v1.5M1.5 8H3M13 8h1.5M3.4 3.4l1 1M11.6 11.6l1 1M3.4 12.6l1-1M11.6 4.4l1-1" />
      </svg>
      <svg viewBox="0 0 16 16" className="block size-4 dark:hidden" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden>
        <path d="M13.5 9.5A5.5 5.5 0 0 1 6.5 2.5a5.5 5.5 0 1 0 7 7Z" />
      </svg>
      </button>
      {open ? (
        <div
          ref={menu}
          id={id}
          role="menu"
          aria-label={t("Colour theme", "Thème de couleur")}
          className={cx("absolute right-0 z-50 w-40 rounded-xl border border-line-strong bg-surface p-1.5 text-fg shadow-lg", placement === "top" ? "bottom-full mb-2" : "top-full mt-2")}
        >
          {options.map((option) => (
            <button
              key={option.value}
              type="button"
              role="menuitemradio"
              aria-checked={preference === option.value}
              tabIndex={-1}
              onClick={() => choose(option.value)}
              className="flex w-full cursor-pointer items-center gap-3 rounded-lg px-3 py-2.5 text-left text-sm transition-colors hover:bg-surface-2 focus:bg-surface-2 focus:outline-none"
            >
              <ThemeIcon theme={option.value} />
              <span className="flex-1">{option.label}</span>
              {preference === option.value ? <svg aria-hidden viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" className="size-4 text-brand-text"><path d="m3 8 3 3 7-7" /></svg> : null}
            </button>
          ))}
        </div>
      ) : null}
    </div>
  );
}

function ThemeIcon({ theme }: { theme: ThemePreference }) {
  return (
    <svg aria-hidden viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" className="size-4 text-muted">
      {theme === "system" ? <><rect x="1.5" y="2.5" width="13" height="9" rx="1.5" /><path d="M8 11.5V14m-3 0h6" /></> : theme === "light" ? <><circle cx="8" cy="8" r="3" /><path d="M8 1v1M8 14v1M1 8h1m12 0h1M3 3l1 1m8 8 1 1M3 13l1-1m8-8 1-1" /></> : <path d="M13.5 9.5A5.5 5.5 0 0 1 6.5 2.5a5.5 5.5 0 1 0 7 7Z" />}
    </svg>
  );
}
