import {
  PackagesSection,
  type PackageTier,
} from "@/components/ui/packages-section";
import { whatsappUrl } from "@/lib/site";

const tiers: PackageTier[] = [
  {
    name: "One-Page",
    blurb: "A single, focused site to establish your presence online.",
    features: [
      "One-page site, fully designed",
      "Responsive to all screens",
      "Contact form integration",
      "Basic on-page SEO",
      "2 rounds of revisions",
    ],
    theme: "light",
  },
  {
    name: "Multi-Page",
    blurb: "A complete site built to convert visitors into customers.",
    features: [
      "Up to 6 pages",
      "Responsive to all screens",
      "SEO setup & metadata",
      "Analytics integration",
      "Unlimited revisions",
    ],
    theme: "dark",
  },
  {
    name: "Custom",
    blurb: "A bespoke build for stores, platforms or complex needs.",
    features: [
      "E-commerce & integrations",
      "Responsive to all screens",
      "Third-party API connections",
      "Dedicated support",
      "Ongoing maintenance",
    ],
    theme: "blue",
  },
];

export function Packages() {
  return (
    <PackagesSection
      eyebrow="Our packages"
      heading="Several ways you can get started"
      align="center"
      tiers={tiers}
      // Same shared <CtaSection> as the rest of the site; only the heading
      // differs — its description and button already matched the defaults.
      banner={{
        heading: "Need something more specific?",
        ctaHref: whatsappUrl(
          "Hi GACKS Consulting, I'd like to discuss a website project.",
        ),
      }}
    />
  );
}
