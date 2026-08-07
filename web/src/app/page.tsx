import type { Metadata } from "next";
import { HomeView } from "./home-view";
import { absoluteUrl, siteName } from "@/lib/site";

const url = absoluteUrl("/");
const description =
  "GACKS Consulting builds websites, custom software and the tracking behind them for businesses in Mauritius, the UAE and across Africa.";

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
    title: "GACKS Consulting - Websites, Software & Design",
    description,
    images: [{ url: absoluteUrl("/og-default.png"), width: 1050, height: 630 }],
  },
};

export default function Page() {
  return <HomeView />;
}
