import type { Metadata } from "next";
import { localePath, pageAlternates } from "@/lib/i18n";
import { absoluteUrl, siteName } from "@/lib/site";

// One place that builds a page's <head> in either language: title and
// description, the canonical URL, hreflang alternates and the share card.

export function pageMetadata({
  locale,
  path,
  title,
  description,
  ogTitle,
  ogDescription,
  absoluteTitle = false,
}: {
  locale: string;
  path: string;
  title: string;
  description: string;
  ogTitle?: string;
  ogDescription?: string;
  /** Skip the layout's "%s - GACKS Consulting" template (brand already in title). */
  absoluteTitle?: boolean;
}): Metadata {
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: pageAlternates(path, locale),
    openGraph: {
      type: "website",
      url: absoluteUrl(localePath(path, locale)),
      siteName,
      locale,
      title: ogTitle ?? `${title} - GACKS Consulting`,
      description: ogDescription ?? description,
      images: [{ url: absoluteUrl("/og-default.png"), width: 1050, height: 630 }],
    },
  };
}
