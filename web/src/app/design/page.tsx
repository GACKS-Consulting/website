import type { Metadata } from "next";
import { DesignView } from "./design-view";
import { absoluteUrl, siteName } from "@/lib/site";

const url = absoluteUrl("/design");
const title = "Design";
const description =
  "Logos, brand identities, business documents, social and print design for Mauritian businesses: one look, carried to every place a customer meets you.";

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
