import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArticleView } from "./article-view";
import { faqs } from "./content";
import { articlePath, getArticle } from "@/lib/blog";
import { absoluteUrl, organization, siteName } from "@/lib/site";

const SLUG = "meta-ads-integration-with-wordpress-website";
const article = getArticle(SLUG);

const url = absoluteUrl(articlePath(SLUG));
// The Events Manager capture doubles as the social preview — it is the piece of
// evidence the whole article rests on.
const ogImage = absoluteUrl("/blogs/scs-ads.png");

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
            width: 1195,
            height: 828,
            alt: "Meta Events Manager showing Add to cart and Initiate checkout events on a live dataset",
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

  // Three graphs in one script: the post itself, the breadcrumb trail, and the
  // FAQ (built from the same array the page renders, so they cannot drift).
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
        wordCount: 2600,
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
          { "@type": "Thing", name: "Meta Ads" },
          { "@type": "Thing", name: "Meta Pixel" },
          { "@type": "Thing", name: "Meta Conversions API" },
          { "@type": "Thing", name: "Meta Marketing API" },
          { "@type": "Thing", name: "WordPress" },
          { "@type": "Thing", name: "WooCommerce" },
          { "@type": "Thing", name: "PrestaShop" },
        ],
        contentLocation: article.regions.map((name) => ({
          "@type": "Place",
          name,
        })),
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
