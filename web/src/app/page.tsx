import type { Metadata } from "next";
import { HomeView } from "./home-view";
import { absoluteUrl, siteName } from "@/lib/site";

const url = absoluteUrl("/");
const description =
  "GACKS is a Mauritian software company: websites, ready-to-run software like Asteli and Reservli, and custom systems for larger businesses.";

export const metadata: Metadata = {
  // title.absolute skips the layout's "%s - GACKS Consulting" template, since
  // the brand is already in this string.
  title: { absolute: "GACKS Consulting - Websites, Software & Design in Mauritius" },
  description,
  alternates: { canonical: url },
  openGraph: {
    type: "website",
    url,
    siteName,
    title: "GACKS - Websites, software & custom systems in Mauritius",
    description,
    images: [{ url: absoluteUrl("/og-default.png"), width: 1050, height: 630 }],
  },
};

export default function Page() {
  return <HomeView />;
}
