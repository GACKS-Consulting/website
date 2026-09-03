import type { Metadata } from "next";
import { PortfolioView } from "./portfolio-view";
import { absoluteUrl, siteName } from "@/lib/site";

const url = absoluteUrl("/portfolio");
const title = "Website Portfolio";
const description =
  "Live websites designed and built by GACKS Consulting for businesses across Mauritius, plus the Figma concept directions behind them.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: url },
  openGraph: {
    type: "website",
    url,
    siteName,
    title: "Website Portfolio - GACKS Consulting",
    description,
    images: [{ url: absoluteUrl("/og-default.png"), width: 1050, height: 630 }],
  },
};

export default function Page() {
  return <PortfolioView />;
}
