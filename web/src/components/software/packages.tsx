import {
  PackagesSection,
  type PackageTier,
} from "@/components/ui/packages-section";

const tiers: PackageTier[] = [
  {
    name: "Single Module",
    blurb: "One workflow, fully digitized according to your need and ready to use.",
    features: [
      "One core module built end-to-end",
      "Up to 3 user roles",
      "Basic reporting",
      "2 rounds of revisions",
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
      banner={{ heading: "Need something specific?" }}
    />
  );
}
