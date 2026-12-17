// Case study registry. The index, the sitemap and each study's <head> read
// from this list, so adding a study means one entry here plus its page.

import type { Shot } from "@/lib/work";

type Copy = {
  /** On-page H1 as plain text (the page renders its own JSX version). */
  title: string;
  /** <title> tag, under ~60 characters. */
  metaTitle: string;
  /** Meta description and the standfirst under the H1. */
  description: string;
  /** Card copy on the index. */
  excerpt: string;
  industry: string;
  /** What we built, shown as chips. */
  services: string[];
  coverAlt: string;
};

export type CaseStudy = Copy & {
  slug: string;
  client: string;
  publishedAt: string;
  updatedAt: string;
  cover: Omit<Shot, "alt">;
  /** Shown on the cover and in the facts row. */
  url: string;
};

type Entry = Omit<CaseStudy, keyof Copy> & { en: Copy; fr: Copy };

const entries: Entry[] = [
  {
    slug: "chill-travel",
    client: "Chill Travel & Tours",
    publishedAt: "2026-12-17",
    updatedAt: "2026-12-17",
    url: "chill.mu",
    cover: {
      src: "https://assets.gacksconsulting.com/website-carousel/chill.webp",
      width: 1728,
      height: 1080,
    },
    en: {
      title: "Every lead in one inbox, every employee on one platform",
      metaTitle: "Chill Travel & Tours: leads and team on one platform",
      description:
        "Chill Travel & Tours took enquiries from Facebook ads, its website and its partners. We built one platform that captures every lead automatically and gives the whole team one place to work.",
      excerpt:
        "Facebook lead ads and website enquiries now land in one inbox on their own, and the whole Chill team works from the same CRM, quotes, invoices and follow-ups.",
      industry: "Travel agency, Mauritius",
      services: ["Lead automation", "Custom CRM & ERP", "Booking website"],
      coverAlt: "Chill Travel & Tours website",
    },
    fr: {
      title: "Chaque prospect dans une seule boîte, chaque employé sur une seule plateforme",
      metaTitle: "Chill Travel & Tours : prospects et équipe réunis",
      description:
        "Chill Travel & Tours recevait des demandes via ses publicités Facebook, son site web et ses partenaires. Nous avons construit une plateforme qui capte chaque prospect automatiquement et réunit toute l’équipe au même endroit.",
      excerpt:
        "Les prospects des publicités Facebook et les demandes du site arrivent seuls dans une boîte unique, et toute l’équipe Chill travaille sur le même CRM, les mêmes devis, factures et relances.",
      industry: "Agence de voyage, Maurice",
      services: ["Automatisation des prospects", "CRM et ERP sur mesure", "Site de réservation"],
      coverAlt: "Site web de Chill Travel & Tours",
    },
  },
];

function localize(entry: Entry, locale: string): CaseStudy {
  const { en, fr, ...rest } = entry;
  return { ...rest, ...(locale === "fr" ? fr : en) };
}

export function getCaseStudy(slug: string, locale = "en") {
  const entry = entries.find((e) => e.slug === slug);
  return entry ? localize(entry, locale) : undefined;
}

/** Newest first, the order the index renders in. */
export function getCaseStudies(locale: string) {
  return [...entries]
    .sort((a, b) => b.publishedAt.localeCompare(a.publishedAt))
    .map((e) => localize(e, locale));
}

export function caseStudyPath(slug: string) {
  return `/case-studies/${slug}`;
}
