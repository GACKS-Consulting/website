import { SoftwareHero } from "@/components/software/software-hero";
import { IndustriesMarquee } from "@/components/software/industries-marquee";
import { WhatWeOffer } from "@/components/software/what-we-offer";
import { HowWeAdapt } from "@/components/software/how-we-adapt";
import { CloserLook } from "@/components/software/closer-look";
import { OurProcess } from "@/components/software/our-process";
import { Packages } from "@/components/software/packages";

export function SoftwareView() {
  return (
    <div>
      <SoftwareHero />
      <IndustriesMarquee />
      <WhatWeOffer />
      <HowWeAdapt />
      <CloserLook />
      <OurProcess />
      <Packages />
    </div>
  );
}
