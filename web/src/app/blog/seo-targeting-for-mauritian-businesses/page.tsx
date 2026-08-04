import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArticleView } from "./article-view";
import { faqs } from "./content";
import { articlePath, getArticle } from "@/lib/blog";
import { absoluteUrl, organization, siteName } from "@/lib/site";

const SLUG = "seo-targeting-for-mauritian-businesses";
const article = getArticle(SLUG);

const url = absoluteUrl(articlePath(SLUG));
// The Mauritius-scoped Position Tracking capture is the evidence the whole
// article rests on, so it doubles as the social preview.
const ogImage = absoluteUrl("/blogs/seo-1.png");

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
            width: 1541,
            height: 480,
            alt: "Semrush position tracking scoped to Mauritius showing local keyword rankings and site health",
          },
        ],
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
        wordCount: 2900,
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
          { "@type": "Thing", name: "Search engine optimisation" },
          { "@type": "Thing", name: "Local SEO" },
          { "@type": "Thing", name: "Semrush" },
          { "@type": "Thing", name: "Competitor analysis" },
          { "@type": "Thing", name: "Google Business Profile" },
        ],
        contentLocation: [
          { "@type": "Country", name: "Mauritius" },
          { "@type": "Place", name: "Indian Ocean" },
          { "@type": "Place", name: "Africa" },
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
      {
        "@type": "FAQPage",
        "@id": `${url}#faq`,
        mainEntity: faqs.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: { "@type": "Answer", text: faq.answer },
        })),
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
