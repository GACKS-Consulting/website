// Single source for every link in the header, footer and homepage.
//
// Phase-2/3 routes (see plans/site-v2-home-and-header.md §4) don't exist yet,
// so they point at the closest live page. When a route ships, change its
// entry here and every link on the site follows.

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

export const serviceMenu: MenuItem[] = [
  {
    href: routes.websites,
    label: "Websites",
    tag: "For growing businesses",
    description: "Hand-made websites and online stores that bring in enquiries.",
    preview: {
      src: "https://assets.gacksconsulting.com/website-carousel/chill.webp",
      alt: "Chill Travel & Tours website",
    },
  },
  {
    href: routes.custom,
    label: "Custom development",
    tag: "For larger companies",
    description: "Platforms, ERPs and apps built around your operation.",
    preview: {
      src: "/v2/fishly-dashboard.webp",
      alt: "Fishly operations dashboard",
    },
  },
  {
    href: routes.design,
    label: "Design",
    tag: "Brand, print & digital",
    description: "Identity, business materials and campaign design.",
    preview: {
      src: "https://assets.gacksconsulting.com/home/service-04-brand.webp",
      alt: "Tripally brand guideline card",
    },
  },
];

export const simpleLinks = [
  { href: routes.work, label: "Work" },
  { href: routes.about, label: "About" },
  { href: routes.blog, label: "Blog" },
];

export const footerColumns = [
  {
    title: "Services",
    links: [
      { href: routes.websites, label: "Websites" },
      { href: routes.custom, label: "Custom development" },
      { href: routes.design, label: "Design" },
    ],
  },
  {
    title: "Products",
    links: [
      { href: routes.asteli, label: "Asteli" },
      { href: routes.reservli, label: "Reservli" },
    ],
  },
  {
    title: "Company",
    links: [
      { href: routes.work, label: "Work" },
      { href: routes.about, label: "About" },
      { href: routes.blog, label: "Blog" },
      { href: routes.contact, label: "Contact" },
    ],
  },
];
