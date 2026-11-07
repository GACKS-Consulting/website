import type { MetadataRoute } from "next";
import { articlePath, sortedArticles } from "@/lib/blog";
import { absoluteUrl } from "@/lib/site";

// Static routes plus every published article. Priorities are relative hints
// within our own site — the home page and the money pages outrank the blog.

const STATIC_ROUTES: { path: string; priority: number; changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"] }[] = [
  { path: "/", priority: 1, changeFrequency: "monthly" },
  { path: "/websites", priority: 0.9, changeFrequency: "monthly" },
  { path: "/software", priority: 0.9, changeFrequency: "monthly" },
  { path: "/design", priority: 0.8, changeFrequency: "monthly" },
  { path: "/portfolio", priority: 0.8, changeFrequency: "monthly" },
  { path: "/portfolio/software", priority: 0.8, changeFrequency: "monthly" },
  { path: "/blog", priority: 0.8, changeFrequency: "weekly" },
  { path: "/about", priority: 0.6, changeFrequency: "yearly" },
  { path: "/contact", priority: 0.7, changeFrequency: "yearly" },
  { path: "/privacy", priority: 0.3, changeFrequency: "yearly" },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  return [
    ...STATIC_ROUTES.map((route) => ({
      url: absoluteUrl(route.path),
      lastModified: now,
      changeFrequency: route.changeFrequency,
      priority: route.priority,
    })),
    ...sortedArticles.map((article) => ({
      url: absoluteUrl(articlePath(article.slug)),
      lastModified: new Date(`${article.updatedAt}T00:00:00Z`),
      changeFrequency: "monthly" as const,
      priority: 0.75,
    })),
  ];
}
