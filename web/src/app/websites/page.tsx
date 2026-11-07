import type { Metadata } from "next";
import { WebsitesView } from "./websites-view";
import { absoluteUrl, siteName } from "@/lib/site";

const url = absoluteUrl("/websites");
const title = "Websites";
const description =
  "Hand-made websites and online stores for Mauritian businesses, designed, built and looked after by GACKS.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: url },
  openGraph: {
    type: "website",
    url,
    siteName,
    title: "Websites - GACKS Consulting",
    description,
    images: [{ url: absoluteUrl("/og-default.png"), width: 1050, height: 630 }],
  },
};

export default function Page() {
  return <WebsitesView />;
}
