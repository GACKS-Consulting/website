// Portfolio data used by the v2 homepage. This will become the single source
// for /work as well (plan §8); the old lists in portfolio-timeline.tsx,
// portfolio-carousel.tsx and concepts.tsx are retired as those pages move over.

export type Shot = {
  src: string;
  width: number;
  height: number;
  alt: string;
};

export type LiveSite = {
  slug: string;
  name: string;
  kind: string;
  oneLiner: string;
  url: string;
  shot: Shot;
};

export type AppProject = {
  slug: string;
  name: string;
  oneLiner: string;
  tags: string[];
  year: string;
  shot: Shot;
  /** Phone screenshots sit on a tinted panel; desktop ones fill the frame. */
  device: "phone" | "desktop";
};

const R2 = "https://assets.gacksconsulting.com/website-carousel";

export const liveSites: LiveSite[] = [
  {
    slug: "chill-travel",
    name: "Chill Travel & Tours",
    kind: "Booking website",
    oneLiner: "Holiday packages with live flight search, in English and French.",
    url: "https://chill.mu",
    shot: { src: `${R2}/chill.webp`, width: 1728, height: 1080, alt: "Chill Travel & Tours homepage" },
  },
  {
    slug: "star-candle-soap",
    name: "Star Candle & Soap",
    kind: "Online store",
    oneLiner: "A storefront for handmade soaps and candles, delivered across Mauritius.",
    url: "https://starcandlesoap.com",
    shot: { src: `${R2}/starcandlesoap.webp`, width: 1728, height: 1080, alt: "Star Candle & Soap online store" },
  },
  {
    slug: "astra-prime",
    name: "Astra Prime",
    kind: "Company website",
    oneLiner: "Container homes, electrical, solar and painting, in one company site.",
    url: "https://astraprime.vercel.app",
    shot: { src: `${R2}/astraprime.webp`, width: 1728, height: 1080, alt: "Astra Prime company website" },
  },
  {
    slug: "tripally-site",
    name: "TripAlly",
    kind: "Product launch site",
    oneLiner: "The front door for an AI trip planner, for travellers and hosts.",
    url: "https://tripally.framer.website",
    shot: { src: `${R2}/tripally.webp`, width: 1728, height: 1080, alt: "TripAlly launch website" },
  },
  {
    slug: "servis-site",
    name: "Servis",
    kind: "App landing page",
    oneLiner: "A Mauritian marketplace for electricians, plumbers and carpenters.",
    url: "https://servis.framer.website",
    shot: { src: `${R2}/servis.webp`, width: 1728, height: 1080, alt: "Servis app landing page" },
  },
];

export const fishly = {
  slug: "fishly",
  name: "Fishly",
  oneLiner: "End-to-end seafood platform",
  summary:
    "Inventory, purchase orders, invoicing, deliveries, suppliers, fleet and warehouses in one platform, with a mobile app for the team on the road.",
  tags: ["ERP", "Mobile", "Web dashboard", "AI"],
  shot: {
    src: "/v2/fishly-dashboard.webp",
    width: 1800,
    height: 1045,
    alt: "Fishly sales and customers dashboard",
  },
};

export const selectedWork: AppProject[] = [
  {
    slug: "mauguard",
    name: "MauGuard",
    oneLiner:
      "Commuters report potholes, faulty wires and flooding; crews get optimised repair routes.",
    tags: ["Mobile", "Dashboard", "Civic tech"],
    year: "2026",
    device: "phone",
    shot: { src: "/v2/mauguard-phone.webp", width: 560, height: 1124, alt: "MauGuard incidents feed" },
  },
  {
    slug: "tripally",
    name: "TripAlly",
    oneLiner: "Plan trips, book stays and keep memories, with a back office for hosts.",
    tags: ["Mobile", "Bookings", "AI planner"],
    year: "2026",
    device: "phone",
    shot: { src: "/v2/tripally-phone.webp", width: 560, height: 1127, alt: "TripAlly trips screen" },
  },
  {
    slug: "servis",
    name: "Servis",
    oneLiner: "Hire trusted freelancers, post jobs and manage bookings in one app.",
    tags: ["Mobile", "Marketplace"],
    year: "2026",
    device: "phone",
    shot: { src: "/v2/servis-phone.webp", width: 560, height: 1032, alt: "Servis services marketplace" },
  },
  {
    slug: "agreecult",
    name: "AgreeCult",
    oneLiner: "An AI CRM and farming assistant built on Salesforce Agentforce.",
    tags: ["Salesforce", "AI agent"],
    year: "2026",
    device: "desktop",
    shot: { src: "/portfolio/agreecult-1.png", width: 1400, height: 1117, alt: "AgreeCult seed ordering portal" },
  },
  {
    slug: "buzz",
    name: "Buzz",
    oneLiner: "Track and trade solar energy credits, and see the impact you make.",
    tags: ["Mobile", "Energy", "Wallet"],
    year: "2026",
    device: "phone",
    shot: { src: "/portfolio/buzz-1.png", width: 1560, height: 3688, alt: "Buzz energy wallet" },
  },
  {
    slug: "gently",
    name: "Gently",
    oneLiner: "Mood tracking, journaling and AI support for everyday wellbeing.",
    tags: ["Mobile", "AI chat"],
    year: "2026",
    device: "phone",
    shot: { src: "/portfolio/gently-2.png", width: 390, height: 844, alt: "Gently app screen" },
  },
];
