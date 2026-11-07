import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { BlogView } from "./blog-view";
import { articlePath, getSortedArticles } from "@/lib/blog";
import { localePath, makeT, pageAlternates } from "@/lib/i18n";
import { absoluteUrl, organization, siteName } from "@/lib/site";

type Props = { params: Promise<{ locale: string }> };

const copy = (locale: string) => {
  const t = makeT(locale);
  return {
    title: "Blog",
    description: t(
      "Field notes from GACKS Consulting on custom software, websites and branding for Mauritian businesses, written from the projects we work on.",
      "Notes de terrain de GACKS Consulting sur les logiciels sur mesure, les sites web et l’image de marque pour les entreprises mauriciennes, tirées des projets sur lesquels nous travaillons.",
    ),
  };
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const { title, description } = copy(locale);
  const url = absoluteUrl(localePath("/blog", locale));
  return {
    title,
    description,
    alternates: pageAlternates("/blog", locale),
    openGraph: { type: "website", url, siteName, locale, title, description },
    twitter: { card: "summary_large_image", title, description },
  };
}

export default async function Page({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = makeT(locale);
  const { description } = copy(locale);
  const url = absoluteUrl(localePath("/blog", locale));

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Blog",
        "@id": `${url}#blog`,
        name: `${siteName} Blog`,
        description,
        url,
        inLanguage: locale === "fr" ? "fr" : "en",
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
        itemListElement: getSortedArticles(locale).map((article, index) => ({
          "@type": "ListItem",
          position: index + 1,
          name: article.title,
          url: absoluteUrl(localePath(articlePath(article.slug), locale)),
        })),
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${url}#breadcrumbs`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: t("Home", "Accueil"), item: absoluteUrl(localePath("/", locale)) },
          { "@type": "ListItem", position: 2, name: "Blog", item: url },
        ],
      },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <BlogView />
    </>
  );
}
