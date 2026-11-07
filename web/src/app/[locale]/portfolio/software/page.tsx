import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { SoftwarePortfolioView } from "./software-portfolio-view";
import { pick } from "@/lib/i18n";
import { pageMetadata } from "@/lib/seo";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const copy = pick(
    locale,
    { title: "Software Portfolio", description: "Business software, ERP platforms, dashboards and mobile apps built by GACKS Consulting for companies in Mauritius and beyond." },
    { title: "Portfolio de logiciels", description: "Logiciels métier, plateformes ERP, tableaux de bord et applications mobiles créés par GACKS Consulting pour des entreprises à Maurice et au-delà." },
  );
  return pageMetadata({ locale, path: "/portfolio/software", ...copy });
}

export default async function Page({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  return <SoftwarePortfolioView />;
}
