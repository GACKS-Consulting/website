import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { WebsitesView } from "./websites-view";
import { pick } from "@/lib/i18n";
import { pageMetadata } from "@/lib/seo";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const copy = pick(
    locale,
    { title: "Websites", description: "Hand-made websites and online stores for Mauritian businesses, designed, built and looked after by GACKS." },
    { title: "Sites web", description: "Des sites web et boutiques en ligne faits main pour les entreprises mauriciennes, conçus, développés et suivis par GACKS." },
  );
  return pageMetadata({ locale, path: "/websites", ...copy });
}

export default async function Page({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  return <WebsitesView />;
}
