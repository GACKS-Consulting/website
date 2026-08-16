// Article registry. Every blog surface — the index, the cards, the sitemap and
// the JSON-LD on each post — reads from this list, so adding a post means one
// entry here plus the page that renders it.

export type Article = {
  slug: string;
  /** On-page H1 (plain text — the JSX version lives in the article itself). */
  title: string;
  /** <title> tag. Kept under ~60 chars so Google doesn't truncate it. */
  metaTitle: string;
  /** Meta description + OG description. ~150–160 chars. */
  description: string;
  /** Card copy on the blog index. */
  excerpt: string;
  category: string;
  /** ISO date — drives <time>, JSON-LD and the sitemap's lastModified. */
  publishedAt: string;
  updatedAt: string;
  readMinutes: number;
  author: { name: string; role: string };
  keywords: string[];
  /** Regions the piece is written for; rendered as chips, used in JSON-LD. */
  regions: string[];
  /** Label shown inside the cover image placeholder until artwork lands. */
  coverLabel: string;
  featured?: boolean;
};

export const articles: Article[] = [
  {
    slug: "ai-generated-design-isnt-a-brand-strategy",
    title: "AI-Generated Design Isn't a Brand Strategy",
    metaTitle: "AI-Generated Design Isn't a Brand Strategy",
    description:
      "It is tempting to hand design to AI. But a prompt cannot understand your business, your audience or the decisions that make a brand recognisable.",
    excerpt:
      "A prompt can make a nice-looking post in seconds. But when your brand gets handed off to AI, who is making the choices that tell customers why you matter?",
    category: "Design & Branding",
    publishedAt: "2026-08-16",
    updatedAt: "2026-08-16",
    readMinutes: 4,
    author: { name: "GACKS Consulting", role: "Design team" },
    keywords: [
      "ai generated design",
      "brand design mauritius",
      "branding strategy",
      "graphic design mauritius",
      "business branding",
    ],
    regions: [],
    coverLabel:
      "GACKS â€” why AI-generated design is not a brand strategy",
    featured: true,
  },
  {
    slug: "your-business-shouldnt-adapt-to-its-software",
    title: "Your Business Shouldn't Have to Adapt to Its Software",
    metaTitle: "Your Business Shouldn't Adapt to Its Software",
    description:
      "Generic software makes you change how you work. Custom software does the opposite — CRM, invoicing, inventory and internal tools built around how your business actually operates.",
    excerpt:
      "A spreadsheet for stock, a CRM half the team has given up on, an invoicing tool that talks to neither. Here's why we build one platform around your business instead of the other way around.",
    category: "Software & Automation",
    publishedAt: "2026-08-05",
    updatedAt: "2026-08-05",
    readMinutes: 3,
    author: { name: "GACKS Consulting", role: "Founding team" },
    keywords: [
      "custom software mauritius",
      "internal tools development",
      "custom crm development",
      "business software mauritius",
      "custom software agency africa",
      "custom software uae",
    ],
    regions: [],
    coverLabel:
      "GACKS — custom software built around how your business actually runs",
    featured: true,
  },
];

export function getArticle(slug: string) {
  return articles.find((article) => article.slug === slug);
}

export function articlePath(slug: string) {
  return `/blog/${slug}`;
}

/** Newest first — the order the index renders in. */
export const sortedArticles = [...articles].sort((a, b) =>
  b.publishedAt.localeCompare(a.publishedAt),
);

export function formatArticleDate(iso: string) {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}
