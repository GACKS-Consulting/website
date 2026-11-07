import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { PrivacyPage } from "@/components/v2/privacy/privacy-page";
import { pick } from "@/lib/i18n";
import { pageMetadata } from "@/lib/seo";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const copy = pick(
    locale,
    { title: "Privacy policy", description: "How GACKS collects, uses and protects personal data under the Mauritius Data Protection Act 2017." },
    { title: "Politique de confidentialité", description: "Comment GACKS collecte, utilise et protège les données personnelles, conformément au Data Protection Act 2017 de Maurice." },
  );
  return pageMetadata({ locale, path: "/privacy", ...copy });
}

export default async function Page({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  return <PrivacyPage />;
}
