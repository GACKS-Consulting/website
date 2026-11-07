import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { PortfolioView } from "./portfolio-view";
import { pick } from "@/lib/i18n";
import { pageMetadata } from "@/lib/seo";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const copy = pick(
    locale,
    { title: "Website Portfolio", description: "Live websites designed and built by GACKS Consulting for businesses across Mauritius, plus the Figma concept directions behind them." },
    { title: "Portfolio de sites web", description: "Des sites web réels conçus et réalisés par GACKS Consulting pour des entreprises à travers Maurice, ainsi que les concepts Figma qui les ont inspirés." },
  );
  return pageMetadata({ locale, path: "/portfolio", ...copy });
}

export default async function Page({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  return <PortfolioView />;
}
