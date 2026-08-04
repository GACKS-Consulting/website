import Image from "next/image";
import {
  ServicesSection,
  type ServiceCard,
} from "@/components/ui/services-section";

// Four cards edge-to-edge across the 1440 artboard. Each illustration was
// exported already clipped to its card, so it only needs its top offset —
// the y where the artwork enters the 458-tall card box:
//   01 y120 → 26.20%   02 y108 → 23.58%   03 y94 → 20.52%   04 y108 → 23.58%
//
// Figma numbers the last two cards "03" and "03"; corrected to 03/04 here.

const services: ServiceCard[] = [
  {
    number: "01",
    title: "Brand Identity",
    tone: "light-static-bg",
    art: (
      <Image
        src="/design/card-01-brand.png"
        alt="Logo mark, construction grid and typography swatches"
        width={720}
        height={676}
        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
        className="absolute top-[26.2%] left-0 w-full max-w-none"
      />
    ),
  },
  {
    number: "02",
    title: "Business Material",
    tone: "light-static-bg",
    art: (
      <Image
        src="/design/card-02-business.png"
        alt="Branded letterhead, business card and pen"
        width={722}
        height={700}
        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
        className="absolute top-[23.58%] left-0 w-full max-w-none"
      />
    ),
  },
  {
    number: "03",
    title: "Digital",
    tone: "light-static-bg",
    art: (
      <Image
        src="/design/card-03-digital.png"
        alt="Social feed and story layouts on two phones"
        width={718}
        height={728}
        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
        className="absolute top-[20.52%] left-0 w-full max-w-none"
      />
    ),
  },
  {
    number: "04",
    title: "Print",
    tone: "light-static-bg",
    art: (
      <Image
        src="/design/card-04-print.png"
        alt="Poster, folded brochure and printed packaging"
        width={720}
        height={700}
        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
        className="absolute top-[23.58%] left-0 w-full max-w-none"
      />
    ),
  },
];

export function WhatWeDesign() {
  return (
    <ServicesSection
      eyebrow="— What we design"
      heading={
        <>
          The same identity. <span className="block">Everywhere.</span>
        </>
      }
      description="We create consistent brand designs that helps build familiarity with your customers and stand out in the market."
      spacing="tight"
      services={services}
    />
  );
}
