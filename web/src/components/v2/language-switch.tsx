"use client";

import { useLocale } from "next-intl";
import NextLink from "next/link";
import { getPathname, usePathname } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";
import { useT } from "@/lib/i18n";
import { cx } from "./ui";

// EN / FR switch. Each option is a real link to the same page in that
// language, so it keeps you where you are and search engines can follow it.

const labels: Record<string, string> = { en: "English", fr: "Français" };

export function LanguageSwitch({ className }: { className?: string }) {
  const t = useT();
  const locale = useLocale();
  const pathname = usePathname();

  return (
    <div
      role="group"
      aria-label={t("Language", "Langue")}
      className={cx("flex h-8 items-center rounded-[8px] p-0.5 ring-1 ring-line", className)}
    >
      {routing.locales.map((l) => {
        const active = l === locale;
        return (
          <NextLink
            key={l}
            // The real URL of this page in language l (no /en prefix for English).
            href={getPathname({ href: pathname, locale: l })}
            lang={l}
            hrefLang={l}
            aria-label={labels[l]}
            aria-current={active ? "true" : undefined}
            data-analytics-label={`language_switch:${l}`}
            className={cx(
              "grid h-7 min-w-8 place-items-center rounded-[6px] px-1.5 text-[12px] font-medium uppercase transition-colors duration-150",
              active ? "bg-surface-2 text-fg shadow-[var(--highlight)]" : "text-muted hover:text-fg",
            )}
          >
            {l}
          </NextLink>
        );
      })}
    </div>
  );
}
