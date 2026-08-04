import type { Metadata } from "next";
import { BlogView } from "./blog-view";
import { articlePath, sortedArticles } from "@/lib/blog";
import { absoluteUrl, organization, siteName } from "@/lib/site";

const url = absoluteUrl("/blog");

const title = "Blog — Websites, Tracking & Growth";
const description =
  "Field notes from GACKS Consulting on Meta Ads tracking, WordPress and WooCommerce builds, CRMs and automation — written from live client accounts, with the real numbers left in.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: url },
  openGraph: {
    type: "website",
    url,
    siteName,
    title,
    description,
  },
  twitter: { card: "summary_large_image", title, description },
};

export default function Page() {
  // Blog + an ItemList of the posts, so the index itself is eligible to surface
  // rather than only the articles hanging off it.
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Blog",
        "@id": `${url}#blog`,
        name: `${siteName} Blog`,
        description,
        url,
        inLanguage: "en",
        publisher: {
          "@type": "Organization",
          name: organization.name,
          url: organization.url,
          logo: { "@type": "ImageObject", url: organization.logo },
        },
      },
      {
        "@type": "ItemList",
        "@id": `${url}#posts`,
        itemListElement: sortedArticles.map((article, index) => ({
          "@type": "ListItem",
          position: index + 1,
          name: article.title,
          url: absoluteUrl(articlePath(article.slug)),
        })),
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${url}#breadcrumbs`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: absoluteUrl("/") },
          { "@type": "ListItem", position: 2, name: "Blog", item: url },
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
      <BlogView />
    </>
  );
}
