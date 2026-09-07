import type { Metadata } from "next";
import { WebsitesView } from "./websites-view";
import { absoluteUrl, siteName } from "@/lib/site";

const url = absoluteUrl("/websites");
const title = "Websites";
const description =
  "GACKS designs, develops and hosts websites that turn visitors into paying customers, fitted for all business needs.";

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

export default async function Page({
  searchParams,
}: {
  searchParams: Promise<{ hero?: string | string[] }>;
}) {
  const { hero } = await searchParams;
  return <WebsitesView heroVariant={hero === "carousel" ? "carousel" : "image"} />;
}
