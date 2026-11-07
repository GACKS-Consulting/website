import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArticleView } from "./article-view";
import { articlePath, getArticle } from "@/lib/blog";
import { absoluteUrl, organization, siteName } from "@/lib/site";

const SLUG = "your-business-shouldnt-adapt-to-its-software";
const article = getArticle(SLUG);

const url = absoluteUrl(articlePath(SLUG));
const ogImage = "https://assets.gacksconsulting.com/blogs/aug-01/blog%20thumb.png";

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
        images: [{ url: ogImage, width: 603, height: 386, alt: article.coverLabel }],
      },
      twitter: {
        card: "summary_large_image",
        title: article.metaTitle,
        description: article.description,
        images: [ogImage],
      },
      robots: {
        index: true,
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    }
  : {};

export default function Page() {
  if (!article) notFound();

  // Post + breadcrumb trail. No FAQ graph here — this piece is short on
  // purpose and doesn't carry one.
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
        wordCount: 520,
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
          { "@type": "Thing", name: "Custom software" },
          { "@type": "Thing", name: "Internal tools" },
          { "@type": "Thing", name: "CRM" },
        ],
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${url}#breadcrumbs`,
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: absoluteUrl("/"),
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Blog",
            item: absoluteUrl("/blog"),
          },
          { "@type": "ListItem", position: 3, name: article.title, item: url },
        ],
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        // Server-rendered constant, no user input in the graph.
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <ArticleView />
    </>
  );
}
