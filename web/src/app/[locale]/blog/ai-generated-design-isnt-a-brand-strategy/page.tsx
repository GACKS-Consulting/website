import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { setRequestLocale } from "next-intl/server";
import { ArticleView } from "./article-view";
import { ArticleViewFr } from "./article-view-fr";
import { getArticle } from "@/lib/blog";
import { absoluteUrl } from "@/lib/site";
import { articleJsonLd, articleMetadata } from "@/lib/seo";

const SLUG = "ai-generated-design-isnt-a-brand-strategy";
const seo = (locale: string) => ({
  locale,
  slug: SLUG,
  ogImage: absoluteUrl("/design/hero-collage.png"),
  ogSize: { width: 1440, height: 724 },
  wordCount: 650,
  about: [
    ["Brand strategy", "Stratégie de marque"],
    ["Graphic design", "Design graphique"],
    ["Artificial intelligence", "Intelligence artificielle"],
  ] as [string, string][],
});

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  return articleMetadata(seo(locale));
}

export default async function Page({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  if (!getArticle(SLUG)) notFound();

  return (
    <>
      <script
        type="application/ld+json"
        // Server-rendered constant, no user input in the graph.
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd(seo(locale))) }}
      />
      {locale === "fr" ? <ArticleViewFr /> : <ArticleView />}
    </>
  );
}
