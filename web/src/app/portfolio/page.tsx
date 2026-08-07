import type { Metadata } from "next";
import { PortfolioView } from "./portfolio-view";
import { absoluteUrl, siteName } from "@/lib/site";

const url = absoluteUrl("/portfolio");
const title = "Portfolio";
const description =
  "Browse GACKS Consulting's portfolio of websites, software platforms and brand design delivered for businesses across Mauritius, the UAE and Africa.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: url },
  openGraph: {
    type: "website",
    url,
    siteName,
    title: "Portfolio - GACKS Consulting",
    description: "Websites, software and design work from GACKS Consulting.",
    images: [{ url: absoluteUrl("/og-default.png"), width: 1050, height: 630 }],
  },
};

export default function Page() {
  return <PortfolioView />;
}
