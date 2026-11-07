import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { DesignView } from "./design-view";
import { pick } from "@/lib/i18n";
import { pageMetadata } from "@/lib/seo";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const copy = pick(
    locale,
    { title: "Design", description: "Logos, brand identities, business documents, social and print design for Mauritian businesses: one look, carried to every place a customer meets you." },
    { title: "Design", description: "Logos, identités de marque, documents d’entreprise, design pour les réseaux sociaux et l’imprimé pour les entreprises mauriciennes : une seule image, présente partout où un client vous rencontre." },
  );
  return pageMetadata({ locale, path: "/design", ...copy });
}

export default async function Page({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  return <DesignView />;
}
