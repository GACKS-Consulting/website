import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { SoftwareView } from "./software-view";
import { pick } from "@/lib/i18n";
import { pageMetadata } from "@/lib/seo";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const copy = pick(
    locale,
    { title: "Software", description: "Custom software for companies that have outgrown spreadsheets: ERPs, CRMs, dashboards and apps built around how your business runs, delivered in phases." },
    { title: "Logiciels", description: "Des logiciels sur mesure pour les entreprises qui ont dépassé les tableurs : ERP, CRM, tableaux de bord et applications conçus autour du fonctionnement de votre activité, livrés par phases." },
  );
  return pageMetadata({ locale, path: "/software", ...copy });
}

export default async function Page({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  return <SoftwareView />;
}
