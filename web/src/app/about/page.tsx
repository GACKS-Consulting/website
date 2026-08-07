import type { Metadata } from "next";
import { AboutView } from "./about-view";
import { absoluteUrl, siteName } from "@/lib/site";

const url = absoluteUrl("/about");
const title = "About";
const description =
  "Meet the team behind GACKS Consulting: developers, designers and strategists based in Mauritius building software and websites that drive real business growth.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: url },
  openGraph: {
    type: "website",
    url,
    siteName,
    title: "About - GACKS Consulting",
    description: "The team behind GACKS Consulting, based in Mauritius.",
    images: [{ url: absoluteUrl("/og-default.png"), width: 1050, height: 630 }],
  },
};

export default function Page() {
  return <AboutView />;
}
