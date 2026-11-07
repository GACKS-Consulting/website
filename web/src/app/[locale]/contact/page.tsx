import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { ContactView } from "./contact-view";
import { pick } from "@/lib/i18n";
import { pageMetadata } from "@/lib/seo";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const copy = pick(
    locale,
    { title: "Contact", description: "Get in touch with GACKS Consulting. Tell us what you’re looking to build, whether it’s a website, software or design work, and we’ll get back to you with the right next steps.", ogDescription: "Start a project with GACKS Consulting." },
    { title: "Contact", description: "Contactez GACKS Consulting. Dites-nous ce que vous souhaitez créer, qu’il s’agisse d’un site web, d’un logiciel ou de design, et nous vous répondrons avec les prochaines étapes adaptées.", ogDescription: "Lancez votre projet avec GACKS Consulting." },
  );
  return pageMetadata({ locale, path: "/contact", ...copy });
}

export default async function Page({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  return <ContactView />;
}
