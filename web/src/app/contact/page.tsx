import type { Metadata } from "next";
import { ContactView } from "./contact-view";
import { absoluteUrl, siteName } from "@/lib/site";

const url = absoluteUrl("/contact");
const title = "Contact";
const description =
  "Get in touch with GACKS Consulting. Tell us what you're looking to build, whether it's a website, software or design work, and we'll get back to you with the right next steps.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: url },
  openGraph: {
    type: "website",
    url,
    siteName,
    title: "Contact - GACKS Consulting",
    description: "Start a project with GACKS Consulting.",
    images: [{ url: absoluteUrl("/og-default.png"), width: 1050, height: 630 }],
  },
};

export default function Page() {
  return <ContactView />;
}
