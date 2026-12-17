import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { setRequestLocale } from "next-intl/server";
import { CaseStudyView } from "./case-study-view";
import { caseStudyPath, getCaseStudy } from "@/lib/case-studies";
import { localePath, makeT } from "@/lib/i18n";
import { pageMetadata } from "@/lib/seo";
import { absoluteUrl, organization } from "@/lib/site";

const SLUG = "chill-travel";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const study = getCaseStudy(SLUG, locale);
  if (!study) return {};
  return pageMetadata({
    locale,
    path: caseStudyPath(SLUG),
    title: study.metaTitle,
    description: study.description,
  });
}

export default async function Page({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const study = getCaseStudy(SLUG, locale);
  if (!study) notFound();

  const t = makeT(locale);
  const url = absoluteUrl(localePath(caseStudyPath(SLUG), locale));
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        "@id": `${url}#article`,
        headline: study.title,
        description: study.description,
        url,
        image: study.cover.src,
        datePublished: study.publishedAt,
        dateModified: study.updatedAt,
        inLanguage: locale === "fr" ? "fr" : "en",
        author: { "@type": "Organization", name: organization.name, url: organization.url },
        publisher: {
          "@type": "Organization",
          name: organization.name,
          url: organization.url,
          logo: { "@type": "ImageObject", url: organization.logo },
        },
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${url}#breadcrumbs`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: t("Home", "Accueil"), item: absoluteUrl(localePath("/", locale)) },
          {
            "@type": "ListItem",
            position: 2,
            name: t("Case studies", "Études de cas"),
            item: absoluteUrl(localePath("/case-studies", locale)),
          },
          { "@type": "ListItem", position: 3, name: study.client, item: url },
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
      <CaseStudyView />
    </>
  );
}
