import {
  PackagesSection,
  type PackageTier,
} from "@/components/ui/packages-section";
import { whatsappUrl } from "@/lib/site";

const tiers: PackageTier[] = [
  {
    name: "Launch",
    blurb: "A single, focused site to establish your presence online.",
    price: "Rs 8,500",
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
    name: "Business",
    blurb: "A complete business website built to convert visitors into customers.",
    price: "Rs 14,500",
    features: [
      "Up to 5-7 pages",
      "Responsive to all screens",
      "SEO setup & metadata",
      "Analytics integration",
      "Unlimited revisions",
    ],
    theme: "dark",
  },
  {
    name: "e-Commerce",
    blurb: "Designed to drive sales automatically for your business.",
    price: "Rs 19,500",
    features: [
      "All in Business",
      "E-commerce integrations",
      "Storefront structure",
      "Advanced Tracking",
      "Included Backoffice",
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
