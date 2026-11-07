import type { Metadata } from "next";
import { localePath, pageAlternates } from "@/lib/i18n";
import { absoluteUrl, siteName } from "@/lib/site";

// One place that builds a page's <head> in either language: title and
// description, the canonical URL, hreflang alternates and the share card.

export function pageMetadata({
  locale,
  path,
  title,
  description,
  ogTitle,
  ogDescription,
  absoluteTitle = false,
}: {
  locale: string;
  path: string;
  title: string;
  description: string;
  ogTitle?: string;
  ogDescription?: string;
  /** Skip the layout's "%s - GACKS Consulting" template (brand already in title). */
  absoluteTitle?: boolean;
}): Metadata {
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: pageAlternates(path, locale),
    openGraph: {
      type: "website",
      url: absoluteUrl(localePath(path, locale)),
      siteName,
      locale,
      title: ogTitle ?? `${title} - GACKS Consulting`,
      description: ogDescription ?? description,
      images: [{ url: absoluteUrl("/og-default.png"), width: 1050, height: 630 }],
    },
  };
}

// ---------------------------------------------------------------- articles

import { getArticle, articlePath } from "@/lib/blog";
import { makeT } from "@/lib/i18n";
import { organization } from "@/lib/site";

type ArticleSeo = {
  locale: string;
  slug: string;
  ogImage: string;
  ogSize: { width: number; height: number };
  wordCount: number;
  about: [string, string][]; // [English, French] topic names
  /** Extra robots hints for the article. */
  richRobots?: boolean;
};

/** <head> for an article, in either language. */
export function articleMetadata({ locale, slug, ogImage, ogSize, richRobots }: ArticleSeo): Metadata {
  const article = getArticle(slug, locale);
  if (!article) return {};
  const path = articlePath(slug);
  const url = absoluteUrl(localePath(path, locale));
  return {
    title: article.metaTitle,
    description: article.description,
    keywords: article.keywords,
    authors: [{ name: article.author.name, url: absoluteUrl(localePath("/about", locale)) }],
    category: article.category,
    alternates: pageAlternates(path, locale),
    openGraph: {
      type: "article",
      url,
      siteName,
      locale,
      title: article.metaTitle,
      description: article.description,
      publishedTime: article.publishedAt,
      modifiedTime: article.updatedAt,
      authors: [article.author.name],
      tags: article.keywords,
      images: [{ url: ogImage, ...ogSize, alt: article.coverLabel }],
    },
    twitter: { card: "summary_large_image", title: article.metaTitle, description: article.description, images: [ogImage] },
    ...(richRobots ? { robots: { index: true, follow: true, "max-image-preview": "large" as const, "max-snippet": -1 } } : {}),
  };
}

/** The BlogPosting + breadcrumb structured data for an article. */
export function articleJsonLd({ locale, slug, ogImage, wordCount, about }: ArticleSeo) {
  const article = getArticle(slug, locale)!;
  const t = makeT(locale);
  const url = absoluteUrl(localePath(articlePath(slug), locale));
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BlogPosting",
        "@id": `${url}#article`,
        headline: article.metaTitle,
        name: article.title,
        description: article.description,
        image: [ogImage],
        datePublished: article.publishedAt,
        dateModified: article.updatedAt,
        inLanguage: locale === "fr" ? "fr" : "en",
        articleSection: article.category,
        keywords: article.keywords.join(", "),
        wordCount,
        timeRequired: `PT${article.readMinutes}M`,
        mainEntityOfPage: { "@type": "WebPage", "@id": url },
        author: { "@type": "Organization", name: organization.name, url: organization.url },
        publisher: {
          "@type": "Organization",
          name: organization.name,
          url: organization.url,
          logo: { "@type": "ImageObject", url: organization.logo },
        },
        about: about.map(([en, fr]) => ({ "@type": "Thing", name: t(en, fr) })),
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${url}#breadcrumbs`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: t("Home", "Accueil"), item: absoluteUrl(localePath("/", locale)) },
          { "@type": "ListItem", position: 2, name: "Blog", item: absoluteUrl(localePath("/blog", locale)) },
          { "@type": "ListItem", position: 3, name: article.title, item: url },
        ],
      },
    ],
  };
}
