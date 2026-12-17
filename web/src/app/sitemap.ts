import type { MetadataRoute } from "next";
import { articlePath, sortedArticles } from "@/lib/blog";
import { caseStudyPath, getCaseStudies } from "@/lib/case-studies";
import { localePath } from "@/lib/i18n";
import { absoluteUrl } from "@/lib/site";

// Static routes plus every published article, each listed in English and in
// French with hreflang alternates. Priorities are relative hints within our
// own site: the home page and the money pages outrank the blog.

const STATIC_ROUTES: { path: string; priority: number; changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"] }[] = [
  { path: "/", priority: 1, changeFrequency: "monthly" },
  { path: "/websites", priority: 0.9, changeFrequency: "monthly" },
  { path: "/software", priority: 0.9, changeFrequency: "monthly" },
  { path: "/design", priority: 0.8, changeFrequency: "monthly" },
  { path: "/portfolio", priority: 0.8, changeFrequency: "monthly" },
  { path: "/portfolio/software", priority: 0.8, changeFrequency: "monthly" },
  { path: "/case-studies", priority: 0.8, changeFrequency: "monthly" },
  { path: "/blog", priority: 0.8, changeFrequency: "weekly" },
  { path: "/about", priority: 0.6, changeFrequency: "yearly" },
  { path: "/contact", priority: 0.7, changeFrequency: "yearly" },
  { path: "/privacy", priority: 0.3, changeFrequency: "yearly" },
];

const LOCALES = ["en", "fr"] as const;

/** One sitemap entry per language, each pointing at its translations. */
function entries(path: string, lastModified: Date, changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"], priority: number) {
  const languages = { en: absoluteUrl(path), fr: absoluteUrl(localePath(path, "fr")) };
  return LOCALES.map((locale) => ({
    url: absoluteUrl(localePath(path, locale)),
    lastModified,
    changeFrequency,
    priority,
    alternates: { languages },
  }));
}

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  return [
    ...STATIC_ROUTES.flatMap((route) => entries(route.path, now, route.changeFrequency, route.priority)),
    ...sortedArticles.flatMap((article) =>
      entries(articlePath(article.slug), new Date(`${article.updatedAt}T00:00:00Z`), "monthly", 0.75),
    ),
    ...getCaseStudies("en").flatMap((study) =>
      entries(caseStudyPath(study.slug), new Date(`${study.updatedAt}T00:00:00Z`), "monthly", 0.8),
    ),
  ];
}
