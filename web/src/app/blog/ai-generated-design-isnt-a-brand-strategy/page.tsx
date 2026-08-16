import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArticleView } from "./article-view";
import { articlePath, getArticle } from "@/lib/blog";
import { absoluteUrl, organization, siteName } from "@/lib/site";

const SLUG = "ai-generated-design-isnt-a-brand-strategy";
const article = getArticle(SLUG);
const url = absoluteUrl(articlePath(SLUG));
const ogImage = absoluteUrl("/design/hero-collage.png");

export const metadata: Metadata = article
  ? {
      title: article.metaTitle,
      description: article.description,
      keywords: article.keywords,
      authors: [{ name: article.author.name, url: absoluteUrl("/about") }],
      category: article.category,
      alternates: { canonical: url },
      openGraph: {
        type: "article",
        url,
        siteName,
        title: article.metaTitle,
        description: article.description,
        publishedTime: article.publishedAt,
        modifiedTime: article.updatedAt,
        authors: [article.author.name],
        tags: article.keywords,
        images: [
          {
            url: ogImage,
            width: 1440,
            height: 724,
            alt: article.coverLabel,
          },
        ],
      },
      twitter: {
        card: "summary_large_image",
        title: article.metaTitle,
        description: article.description,
        images: [ogImage],
      },
    }
  : {};

export default function Page() {
  if (!article) notFound();

  const jsonLd = {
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
        inLanguage: "en",
        articleSection: article.category,
        keywords: article.keywords.join(", "),
        wordCount: 650,
        timeRequired: `PT${article.readMinutes}M`,
        mainEntityOfPage: { "@type": "WebPage", "@id": url },
        author: {
          "@type": "Organization",
          name: organization.name,
          url: organization.url,
        },
        publisher: {
          "@type": "Organization",
          name: organization.name,
          url: organization.url,
          logo: { "@type": "ImageObject", url: organization.logo },
        },
        about: [
          { "@type": "Thing", name: "Brand strategy" },
          { "@type": "Thing", name: "Graphic design" },
          { "@type": "Thing", name: "Artificial intelligence" },
        ],
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${url}#breadcrumbs`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: absoluteUrl("/") },
          { "@type": "ListItem", position: 2, name: "Blog", item: absoluteUrl("/blog") },
          { "@type": "ListItem", position: 3, name: article.title, item: url },
        ],
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <ArticleView />
    </>
  );
}
