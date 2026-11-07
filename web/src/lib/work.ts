// Portfolio data used by the v2 homepage. This will become the single source
// for /work as well (plan §8); the old lists in portfolio-timeline.tsx,
// portfolio-carousel.tsx and concepts.tsx are retired as those pages move over.

import type { T } from "@/lib/i18n";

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

// French copy, keyed by slug. Names and URLs stay as they are.
const frSites: Record<string, { kind: string; oneLiner: string; alt: string }> = {
  "chill-travel": {
    kind: "Site de réservation",
    oneLiner: "Des forfaits vacances avec recherche de vols en direct, en anglais et en français.",
    alt: "Page d’accueil de Chill Travel & Tours",
  },
  "star-candle-soap": {
    kind: "Boutique en ligne",
    oneLiner: "Une vitrine pour des savons et bougies artisanaux, livrés partout à Maurice.",
    alt: "Boutique en ligne Star Candle & Soap",
  },
  "astra-prime": {
    kind: "Site d’entreprise",
    oneLiner: "Maisons conteneurs, électricité, solaire et peinture, réunis sur un seul site d’entreprise.",
    alt: "Site d’entreprise Astra Prime",
  },
  "tripally-site": {
    kind: "Site de lancement produit",
    oneLiner: "La vitrine d’un planificateur de voyages basé sur l’IA, pour les voyageurs et les hôtes.",
    alt: "Site de lancement de TripAlly",
  },
  "servis-site": {
    kind: "Page de présentation d’application",
    oneLiner: "Une place de marché mauricienne pour électriciens, plombiers et menuisiers.",
    alt: "Page de présentation de l’application Servis",
  },
};

const frApps: Record<string, { oneLiner: string; tags: string[]; alt: string }> = {
  mauguard: {
    oneLiner:
      "Les usagers signalent nids-de-poule, câbles défectueux et inondations ; les équipes reçoivent des itinéraires de réparation optimisés.",
    tags: ["Mobile", "Tableau de bord", "Civic tech"],
    alt: "Fil des incidents MauGuard",
  },
  tripally: {
    oneLiner: "Planifiez vos voyages, réservez des séjours et gardez vos souvenirs, avec un back-office pour les hôtes.",
    tags: ["Mobile", "Réservations", "Planificateur IA"],
    alt: "Écran des voyages TripAlly",
  },
  servis: {
    oneLiner: "Engagez des freelances de confiance, publiez des offres et gérez vos réservations dans une seule application.",
    tags: ["Mobile", "Place de marché"],
    alt: "Place de marché de services Servis",
  },
  agreecult: {
    oneLiner: "Un CRM et assistant agricole basé sur l’IA, construit sur Salesforce Agentforce.",
    tags: ["Salesforce", "Agent IA"],
    alt: "Portail de commande de semences AgreeCult",
  },
  buzz: {
    oneLiner: "Suivez et échangez des crédits d’énergie solaire, et mesurez l’impact que vous avez.",
    tags: ["Mobile", "Énergie", "Portefeuille"],
    alt: "Portefeuille d’énergie Buzz",
  },
  gently: {
    oneLiner: "Suivi de l’humeur, journal et soutien par IA pour le bien-être au quotidien.",
    tags: ["Mobile", "Chat IA"],
    alt: "Écran de l’application Gently",
  },
};

const listT = (t: T, en: string[], fr: string[]) => t(en.join("|"), fr.join("|")).split("|");

export function getLiveSites(t: T): LiveSite[] {
  return liveSites.map((site) => {
    const f = frSites[site.slug];
    return {
      ...site,
      kind: t(site.kind, f.kind),
      oneLiner: t(site.oneLiner, f.oneLiner),
      shot: { ...site.shot, alt: t(site.shot.alt, f.alt) },
    };
  });
}

export function getFishly(t: T) {
  return {
    ...fishly,
    oneLiner: t(fishly.oneLiner, "Plateforme de fruits de mer de bout en bout"),
    summary: t(
      fishly.summary,
      "Inventaire, bons de commande, facturation, livraisons, fournisseurs, flotte et entrepôts sur une seule plateforme, avec une application mobile pour l’équipe sur la route.",
    ),
    tags: listT(t, fishly.tags, ["ERP", "Mobile", "Tableau de bord web", "IA"]),
    shot: { ...fishly.shot, alt: t(fishly.shot.alt, "Tableau de bord des ventes et clients de Fishly") },
  };
}

export function getSelectedWork(t: T): AppProject[] {
  return selectedWork.map((app) => {
    const f = frApps[app.slug];
    return {
      ...app,
      oneLiner: t(app.oneLiner, f.oneLiner),
      tags: listT(t, app.tags, f.tags),
      shot: { ...app.shot, alt: t(app.shot.alt, f.alt) },
    };
  });
}
