"use client";

import Image from "next/image";
import {
  ServicesSection,
  type ServiceCard,
} from "@/components/ui/services-section";

const services: ServiceCard[] = [
  {
    number: "01",
    title: "Website Development",
    href: "/websites",
    art: (
      <>
        <Image
          src="/software/closer-interiors.png"
          alt="Deluxe Interiors website built by GACKS"
          width={1440}
          height={943}
          sizes="(max-width: 640px) 150vw, (max-width: 1024px) 75vw, 37vw"
          className="absolute top-[44.5%] left-[-53.1%] w-[145.6%] max-w-none rotate-[2.5deg] rounded-2xl"
        />
        <Image
          src="/software/closer-fd.png"
          alt="Freshly Dropped meal-planning site built by GACKS"
          width={1440}
          height={943}
          sizes="(max-width: 640px) 130vw, (max-width: 1024px) 65vw, 33vw"
          className="absolute top-[42.1%] left-[-56%] w-[127.8%] max-w-none -rotate-[2.5deg] rounded-2xl"
        />
      </>
    ),
  },
  {
    number: "02",
    title: "Business Software",
    href: "/software",
    art: (
      <Image
        src="https://assets.gacksconsulting.com/home/service-02-business.png"
        alt="Purchase-order screen in a GACKS business platform"
        width={1906}
        height={1079}
        // This high-detail screenshot is already compressed as a small PNG.
        // Avoid a server-side re-encode that can make its fine UI text soft.
        unoptimized
        sizes="(max-width: 640px) 185vw, (max-width: 1024px) 93vw, 47vw"
        className="absolute top-[41.3%] left-[8.6%] w-[185%] max-w-none rounded-2xl"
      />
    ),
  },
  {
    number: "03",
    title: (
      <>
        Mobile
        <br />
        Applications
      </>
    ),
    href: "/software",
    art: (
      <Image
        src="https://assets.gacksconsulting.com/home/service-03-mobile.webp"
        alt="Trip-planning mobile app built by GACKS"
        width={852}
        height={1846}
        unoptimized
        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
        className="absolute top-[26.4%] left-[-0.3%] w-[99.7%] max-w-none"
      />
    ),
  },
  {
    number: "04",
    title: (
      <>
        Design &amp;
        <br />
        Branding
      </>
    ),
    href: "/design",
    art: (
      <Image
        src="https://assets.gacksconsulting.com/home/service-04-brand.webp"
        alt="Tripally brand guideline card designed by GACKS"
        width={289}
        height={267}
        unoptimized
        sizes="(max-width: 640px) 80vw, (max-width: 1024px) 40vw, 20vw"
        className="absolute top-[41.5%] left-[9.7%] w-[80.3%] max-w-none"
      />
    ),
  },
];

export function Services() {
  return (
    <ServicesSection
      eyebrow="-Services"
      heading="Providing you with all your digital needs"
      description="From websites and custom software to mobile apps and branding, our team covers every part of your digital presence under one roof."
      services={services}
    />
  );
}
