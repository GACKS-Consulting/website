import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { CaseStudiesPage } from "@/components/v2/case-studies/case-studies-page";
import { caseStudyPath, getCaseStudies } from "@/lib/case-studies";
import { localePath, makeT } from "@/lib/i18n";
import { pageMetadata } from "@/lib/seo";
import { absoluteUrl } from "@/lib/site";

type Props = { params: Promise<{ locale: string }> };

const copy = (locale: string) => {
  const t = makeT(locale);
  return {
    title: t("Case studies", "Études de cas"),
    description: t(
      "How GACKS Consulting builds software, websites and automation for Mauritian businesses: the problem, what we built, and what changed.",
      "Comment GACKS Consulting construit logiciels, sites web et automatisations pour les entreprises mauriciennes : le problème, ce que nous avons construit, et ce qui a changé.",
    ),
  };
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  return pageMetadata({ locale, path: "/case-studies", ...copy(locale) });
}

export default async function Page({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = makeT(locale);
  const { title } = copy(locale);
  const url = absoluteUrl(localePath("/case-studies", locale));

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ItemList",
        "@id": `${url}#case-studies`,
        itemListElement: getCaseStudies(locale).map((study, index) => ({
          "@type": "ListItem",
          position: index + 1,
          name: study.title,
          url: absoluteUrl(localePath(caseStudyPath(study.slug), locale)),
        })),
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${url}#breadcrumbs`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: t("Home", "Accueil"), item: absoluteUrl(localePath("/", locale)) },
          { "@type": "ListItem", position: 2, name: title, item: url },
        ],
      },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <CaseStudiesPage />
    </>
  );
}
