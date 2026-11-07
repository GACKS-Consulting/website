import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { AboutView } from "./about-view";
import { pick } from "@/lib/i18n";
import { pageMetadata } from "@/lib/seo";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const copy = pick(
    locale,
    { title: "About", description: "Meet the team behind GACKS Consulting: developers, designers and strategists based in Mauritius building software and websites that drive real business growth.", ogDescription: "The team behind GACKS Consulting, based in Mauritius." },
    { title: "À propos", description: "Découvrez l’équipe derrière GACKS Consulting : développeurs, designers et stratèges basés à Maurice, qui créent des logiciels et des sites web au service de la croissance des entreprises.", ogDescription: "L’équipe derrière GACKS Consulting, basée à Maurice." },
  );
  return pageMetadata({ locale, path: "/about", ...copy });
}

export default async function Page({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  return <AboutView />;
}
