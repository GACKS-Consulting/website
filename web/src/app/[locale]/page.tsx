import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { HomeView } from "./home-view";
import { pick } from "@/lib/i18n";
import { pageMetadata } from "@/lib/seo";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const copy = pick(
    locale,
    { title: "GACKS Consulting - Websites, Software & Design in Mauritius", description: "GACKS is a Mauritian software company: websites, ready-to-run software like Asteli and Reservli, and custom systems for larger businesses.", ogTitle: "GACKS - Websites, software & custom systems in Mauritius" },
    { title: "GACKS Consulting - Sites web, logiciels et design à Maurice", description: "GACKS est une entreprise de logiciels mauricienne : sites web, logiciels prêts à l’emploi comme Asteli et Reservli, et systèmes sur mesure pour les grandes entreprises.", ogTitle: "GACKS - Sites web, logiciels et systèmes sur mesure à Maurice" },
  );
  return pageMetadata({ locale, path: "/", ...copy, absoluteTitle: true });
}

export default async function Page({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  return <HomeView />;
}
