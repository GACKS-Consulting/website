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
    value: "25+",
    label: "projects delivered",
    definition:
      "Websites, apps and platforms launched for clients and for ourselves.",
    asOf: "November 2026",
    placeholder: true,
  },
  {
    value: "120k",
    label: "page views served",
    definition:
      "Page views across client websites we built and host, since launch.",
    asOf: "November 2026",
    placeholder: true,
  },
  {
    value: "3,400",
    label: "leads & orders",
    definition:
      "Enquiries, bookings and orders our systems captured for clients.",
    asOf: "November 2026",
    placeholder: true,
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
  "leads & orders": {
    label: "demandes et commandes",
    definition: "Demandes, réservations et commandes capturées par nos systèmes pour nos clients.",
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
