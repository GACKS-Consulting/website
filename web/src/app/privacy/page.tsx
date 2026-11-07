import type { Metadata } from "next";
import { PrivacyPage } from "@/components/v2/privacy/privacy-page";
import { absoluteUrl } from "@/lib/site";

const url = absoluteUrl("/privacy");

export const metadata: Metadata = {
  title: "Privacy policy",
  description: "How GACKS collects, uses and protects personal data under the Mauritius Data Protection Act 2017.",
  alternates: { canonical: url },
};

export default function Page() {
  return <PrivacyPage />;
}
