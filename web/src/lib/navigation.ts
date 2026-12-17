// Single source for every link in the header, footer and homepage.
//
// Phase-2/3 routes (see plans/site-v2-home-and-header.md §4) don't exist yet,
// so they point at the closest live page. When a route ships, change its
// entry here and every link on the site follows.

import type { T } from "@/lib/i18n";

export const routes = {
  home: "/",
  websites: "/websites",
  products: "/contact?service=asteli", // → "/products"
  asteli: "/contact?service=asteli", // → "/products/asteli"
  reservli: "/contact?service=reservli", // → "/products/reservli"
  custom: "/software", // → "/custom-development"
  design: "/design",
  work: "/portfolio", // → "/work"
  workCustom: "/portfolio/software", // → "/work?type=custom"
  workWebsites: "/portfolio", // → "/work?type=websites"
  fishly: "/portfolio/software", // → "/work/fishly"
  about: "/about",
  blog: "/blog",
  caseStudies: "/case-studies",
  contact: "/contact",
} as const;

export type MenuItem = {
  href: string;
  label: string;
  /** Who it's for, shown as a small tag. */
  tag: string;
  description: string;
  preview: { src: string; alt: string };
};

export function getServiceMenu(t: T): MenuItem[] {
  return [
    {
      href: routes.websites,
      label: t("Websites", "Sites web"),
      tag: t("For growing businesses", "Pour les entreprises en croissance"),
      description: t(
        "Hand-made websites and online stores that bring in enquiries.",
        "Des sites web faits main et des boutiques en ligne qui génèrent des demandes.",
      ),
      preview: {
        src: "https://assets.gacksconsulting.com/website-carousel/chill.webp",
        alt: "Chill Travel & Tours website",
      },
    },
    {
      href: routes.custom,
      label: t("Custom development", "Développement sur mesure"),
      tag: t("For larger companies", "Pour les grandes entreprises"),
      description: t(
        "Platforms, ERPs and apps built around your operation.",
        "Plateformes, ERP et applications conçus autour de votre activité.",
      ),
      preview: {
        src: "/v2/fishly-dashboard.webp",
        alt: "Fishly operations dashboard",
      },
    },
    {
      href: routes.design,
      label: "Design",
      tag: t("Brand, print & digital", "Marque, print et digital"),
      description: t(
        "Identity, business materials and campaign design.",
        "Identité, supports d'entreprise et design de campagnes.",
      ),
      preview: {
        src: "https://assets.gacksconsulting.com/home/service-04-brand.webp",
        alt: "Tripally brand guideline card",
      },
    },
  ];
}

export function getSimpleLinks(t: T) {
  return [
    { href: routes.work, label: t("Work", "Réalisations") },
    { href: routes.about, label: t("About", "À propos") },
    { href: routes.caseStudies, label: t("Case studies", "Études de cas") },
  ];
}

export function getFooterColumns(t: T) {
  return [
    {
      title: "Services",
      links: [
        { href: routes.websites, label: t("Websites", "Sites web") },
        { href: routes.custom, label: t("Custom development", "Développement sur mesure") },
        { href: routes.design, label: "Design" },
      ],
    },
    {
      title: t("Products", "Produits"),
      links: [
        { href: routes.asteli, label: "Asteli" },
        { href: routes.reservli, label: "Reservli" },
      ],
    },
    {
      title: t("Company", "Entreprise"),
      links: [
        { href: routes.work, label: t("Work", "Réalisations") },
        { href: routes.about, label: t("About", "À propos") },
        { href: routes.caseStudies, label: t("Case studies", "Études de cas") },
        { href: routes.contact, label: "Contact" },
      ],
    },
  ];
}
