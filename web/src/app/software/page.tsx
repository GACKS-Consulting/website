import type { Metadata } from "next";
import { SoftwareView } from "./software-view";
import { absoluteUrl, siteName } from "@/lib/site";

const url = absoluteUrl("/software");
const title = "Software";
const description =
  "Custom software built for every industry: ERP, CRM, e-commerce and bespoke systems designed around how your business actually runs.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: url },
  openGraph: {
    type: "website",
    url,
    siteName,
    title: "Software - GACKS Consulting",
    description,
    images: [{ url: absoluteUrl("/og-default.png"), width: 1050, height: 630 }],
  },
};

export default function Page() {
  return <SoftwareView />;
}
