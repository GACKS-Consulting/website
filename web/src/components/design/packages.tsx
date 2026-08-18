import {
  PackagesSection,
  type PackageTier,
} from "@/components/ui/packages-section";
import { whatsappUrl } from "@/lib/site";

// The artboard repeats one placeholder blurb across all three tiers and leaves
// an "XXXXXX" feature in the social pack; both are written out properly here.

const tiers: PackageTier[] = [
  {
    name: "Brand Identity Starter",
    blurb: "Everything you need to look like a real brand from day one.",
    features: [
      "Logo Variants + Revisions",
      "Colour Strategy",
      "Typography",
      "Branding Guidelines",
      "Exports in SVG/PDF/PNG",
    ],
    theme: "light",
  },
  {
    name: "Business Essentials",
    blurb: "The everyday documents your customers actually see.",
    features: [
      "Business Card Template",
      "Letterhead",
      "Email Signature",
      "Quote & Invoice Templates",
      "Exports in SVG/PDF/PNG",
    ],
    theme: "dark",
  },
  {
    name: "Social Starter Pack",
    blurb: "A consistent feed you can keep posting to yourself.",
    features: [
      "Profile & Cover Graphics",
      "3 Post Templates",
      "3 Story Templates",
      "Highlight Covers",
      "Easily Editable",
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
      banner={{
        heading: "Need something more specific?",
        description:
          "Contact us and let's get started on your project in a matter of days.",
        ctaLabel: "Chat on WhatsApp",
        ctaHref: whatsappUrl(
          "Hi GACKS Consulting, I'd like to discuss a design project.",
        ),
      }}
    />
  );
}
