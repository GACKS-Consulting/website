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
    slug: "seo-targeting-for-mauritian-businesses",
    title: "SEO Targeting for Mauritian Businesses",
    metaTitle: "SEO Targeting for Mauritian Businesses",
    description:
      "Ranking #1 in Mauritius is a different game to ranking globally. How we use Semrush position tracking, competitor analysis and site audits to move Mauritian businesses onto page one — and why your dashboard says zero when you're already ranking.",
    excerpt:
      "A Mauritian store ranking #2 and #3 on Google.mu had an Authority Score of 7 and a reported organic traffic of zero. Both were true. Here's how to read local SEO data properly — and what to do with it.",
    category: "SEO & Search",
    publishedAt: "2026-08-05",
    updatedAt: "2026-08-05",
    readMinutes: 13,
    author: { name: "GACKS Consulting", role: "Growth engineering team" },
    keywords: [
      "seo mauritius",
      "seo agency mauritius",
      "seo targeting for mauritian businesses",
      "rank on google mauritius",
      "semrush position tracking mauritius",
      "competitor analysis seo",
      "local seo mauritius",
      "google business profile mauritius",
      "ai search visibility",
    ],
    regions: ["Mauritius", "Indian Ocean", "Africa"],
    coverLabel:
      "Semrush position tracking scoped to Mauritius alongside a site audit health score",
  },
  {
    slug: "meta-ads-integration-with-wordpress-website",
    title: "Meta Ads Integration with WordPress Website",
    metaTitle: "Meta Ads Integration with a WordPress Website",
    description:
      "Meta Pixel, Conversions API, Marketing API and Events Manager wired into WordPress, WooCommerce or PrestaShop — the setup that produced 392 clicks and 225 add-to-carts on USD 13.49 of ad spend. Built for businesses in Mauritius, the UAE and across Africa.",
    excerpt:
      "USD 13.49 of ad spend. 392 clicks at a $0.03 CPC and 225 add-to-carts. Not a creative trick — a correctly wired Meta Pixel, Conversions API and Events Manager dataset sitting behind a WordPress store.",
    category: "Growth & Marketing",
    publishedAt: "2026-08-05",
    updatedAt: "2026-08-05",
    readMinutes: 14,
    author: { name: "GACKS Consulting", role: "Growth engineering team" },
    keywords: [
      "meta ads integration with wordpress website",
      "meta pixel api setup",
      "meta conversions api wordpress",
      "meta marketing api",
      "meta events manager dataset",
      "woocommerce add to cart tracking",
      "prestashop meta pixel integration",
      "wordpress lead form to crm",
      "lead generation website Mauritius",
      "meta ads agency UAE",
      "ecommerce advertising Africa",
    ],
    regions: ["Mauritius", "UAE", "Africa"],
    coverLabel:
      "Meta Events Manager overview showing PageView, View content, Add to cart and Initiate checkout on a live dataset",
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
