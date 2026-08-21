import {
  PackagesSection,
  type PackageTier,
} from "@/components/ui/packages-section";
import { whatsappUrl } from "@/lib/site";

const tiers: PackageTier[] = [
  {
    name: "Brand Identity Starter",
    blurb: "Start or renew the image of your brand, with all the essentials.",
    price: "Rs 5,500",
    features: [
      "2 logo variants",
      "Colour Palette",
      "Typography Guide",
      "Brand Guidelines",
      "Vector Source Files",
    ],
    theme: "light",
  },
  {
    name: "Business Essentials",
    blurb: "All printable material in order to represent your business.",
    price: "Rs 7,500",
    features: [
      "Business Card",
      "Letterhead",
      "Email Signature",
      "Quote/Invoice Templates",
      "2 revision rounds",
    ],
    theme: "dark",
  },
  {
    name: "Social Starter Pack",
    blurb: "Get the necessities in order to get your social image going.",
    price: "Rs 6,500",
    features: [
      "Profile & Cover Graphics",
      "3 Post Templates",
      "3 Story Templates",
      "2 Revision Rounds",
      "Vector Source Files",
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
