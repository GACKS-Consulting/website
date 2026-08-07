import type { Metadata } from "next";
import { DesignView } from "./design-view";
import { absoluteUrl, siteName } from "@/lib/site";

const url = absoluteUrl("/design");
const title = "Design";
const description =
  "Branding, business materials, and digital & print design from GACKS Consulting.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: url },
  openGraph: {
    type: "website",
    url,
    siteName,
    title: "Design - GACKS Consulting",
    description,
    images: [{ url: absoluteUrl("/og-default.png"), width: 1050, height: 630 }],
  },
};

export default function Page() {
  return <DesignView />;
}
