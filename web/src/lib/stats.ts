// Headline numbers for the homepage proof bar.
//
// Never invent these. While `placeholder` is true the stat renders with a
// visible "draft" marker in development, and is hidden in production builds.
// Replace `value`, set `placeholder: false` and update `asOf`.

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
