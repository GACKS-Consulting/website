import {
  PackagesSection,
  type PackageTier,
} from "@/components/ui/packages-section";
import { whatsappUrl } from "@/lib/site";

const tiers: PackageTier[] = [
  {
    name: "Single Workflow",
    blurb: "Digitise one essential workflow across up to three connected modules, tailored to the way your team works.",
    features: [
      "Up to 3 connected modules",
      "Up to 3 user roles",
      "Essential reporting",
      "Two refinement rounds",
    ],
    theme: "light",
  },
  {
    name: "Full Platform",
    blurb: "A connected system across several parts of your business.",
    features: [
      "Multiple connected modules",
      "Role-based access for every team",
      "Custom dashboards & reporting",
      "Third-party integrations",
      "Priority support",
    ],
    theme: "dark",
  },
  {
    name: "Enterprise",
    blurb: "A bespoke system built around a complex operation.",
    features: [
      "Bespoke architecture",
      "Unlimited modules & integrations",
      "Dedicated support & SLAs",
      "Cloud or on-premise deployment",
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
      tiers={tiers}
      // Same shared <CtaSection> as the homepage; only the heading differs —
      // its description and button already matched the defaults.
      banner={{
        heading: "Need something specific?",
        ctaHref: whatsappUrl(
          "Hi GACKS Consulting, I'd like to discuss a custom software project.",
        ),
      }}
    />
  );
}
