import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { setRequestLocale } from "next-intl/server";
import { ArticleView } from "./article-view";
import { ArticleViewFr } from "./article-view-fr";
import { getArticle } from "@/lib/blog";
import { articleJsonLd, articleMetadata } from "@/lib/seo";

const SLUG = "your-business-shouldnt-adapt-to-its-software";
const seo = (locale: string) => ({
  locale,
  slug: SLUG,
  ogImage: "https://assets.gacksconsulting.com/blogs/aug-01/blog%20thumb.png",
  ogSize: { width: 603, height: 386 },
  wordCount: 520,
  richRobots: true,
  // No FAQ graph here: this piece is short on purpose and doesn't carry one.
  about: [
    ["Custom software", "Logiciel sur mesure"],
    ["Internal tools", "Outils internes"],
    ["CRM", "CRM"],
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
