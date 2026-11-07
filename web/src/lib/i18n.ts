import { useLocale } from "next-intl";
import { absoluteUrl } from "@/lib/site";
import type { Locale } from "@/i18n/routing";

// Copy is written as English/French pairs right where it is used:
//   const t = useT();   ...   {t("Back to home", "Retour à l'accueil")}
// Works in server and client components.

export type T = (en: string, fr: string) => string;

export function makeT(locale: string): T {
  return (en, fr) => (locale === "fr" ? fr : en);
}

export function useT(): T {
  return makeT(useLocale());
}

/** Pick between two values of any shape (arrays, objects) by language. */
export function pick<V>(locale: string, en: V, fr: V): V {
  return locale === "fr" ? fr : en;
}

/** Path of a page in a language: "/websites" -> "/fr/websites" for French. */
export function localePath(path: string, locale: string) {
  if (locale !== "fr") return path;
  return path === "/" ? "/fr" : `/fr${path}`;
}

/** Canonical URL plus the hreflang alternates for a page, for metadata. */
export function pageAlternates(path: string, locale: Locale | string) {
  return {
    canonical: absoluteUrl(localePath(path, locale)),
    languages: {
      en: absoluteUrl(path),
      fr: absoluteUrl(localePath(path, "fr")),
      "x-default": absoluteUrl(path),
    },
  };
}
