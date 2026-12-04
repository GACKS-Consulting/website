// Headline numbers for the homepage proof bar.
//
// Never invent these. While `placeholder` is true the stat renders with a
// visible "draft" marker in development, and is hidden in production builds.
// Replace `value`, set `placeholder: false` and update `asOf`.

import type { T } from "@/lib/i18n";

export type Stat = {
  value: string;
  label: string;
  definition: string;
  asOf: string;
  placeholder: boolean;
};

export const stats: Stat[] = [
  {
    value: "7",
    label: "projects delivered",
    definition:
      "Websites, apps and platforms launched for clients and for ourselves.",
    asOf: "December 2026",
    placeholder: false,
  },
  {
    value: "65k",
    label: "page views served",
    definition:
      "Page views across client websites we built and host, since launch.",
    asOf: "December 2026",
    placeholder: false,
  },
  {
    value: "500+",
    label: "orders",
    definition:
      "Orders our systems captured for clients.",
    asOf: "December 2026",
    placeholder: false,
  },
];

const isProduction = process.env.NODE_ENV === "production";

/** Stats safe to render in this environment. */
export function visibleStats() {
  return stats.filter((stat) => !(isProduction && stat.placeholder));
}

const fr: Record<string, { label: string; definition: string }> = {
  "projects delivered": {
    label: "projets livrés",
    definition: "Sites web, applications et plateformes lancés pour des clients et pour nous-mêmes.",
  },
  "page views served": {
    label: "pages vues servies",
    definition: "Pages vues sur les sites clients que nous avons créés et hébergeons, depuis leur lancement.",
  },
  "orders": {
    label: "commandes",
    definition: "Commandes capturées par nos systèmes pour nos clients.",
  },
};

/** visibleStats() with the labels in the visitor's language. */
export function getVisibleStats(t: T) {
  return visibleStats().map((stat) => {
    const f = fr[stat.label];
    return {
      ...stat,
      label: t(stat.label, f?.label ?? stat.label),
      definition: t(stat.definition, f?.definition ?? stat.definition),
    };
  });
}
