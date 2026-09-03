import type { Metadata } from "next";
import { SoftwarePortfolioView } from "./software-portfolio-view";
import { absoluteUrl, siteName } from "@/lib/site";

const url = absoluteUrl("/portfolio/software");
const title = "Software Portfolio";
const description =
  "Business software, ERP platforms, dashboards and mobile apps built by GACKS Consulting for companies in Mauritius and beyond.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: url },
  openGraph: {
    type: "website",
    url,
    siteName,
    title: "Software Portfolio - GACKS Consulting",
    description,
    images: [{ url: absoluteUrl("/og-default.png"), width: 1050, height: 630 }],
  },
};

export default function Page() {
  return <SoftwarePortfolioView />;
}
