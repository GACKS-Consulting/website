"use client";

import Image from "next/image";
import {
  ServicesSection,
  type ServiceCard,
} from "@/components/ui/services-section";

// Four 360×458 cards edge-to-edge across the 1440 artboard, alternating white /
// brand blue. Each illustration is a 1254² square placed as a percentage of the
// card box, converted straight off the artboard:
//   01  x −124  y  33  650²        →  left −34.44%  top  7.2%  w 180.56%
//   02  x  −59  y 100  466²        →  left −16.39%  top 21.83% w 129.44%
//   03  x  −25  y 150  384.5²      →  left  −6.93%  top 32.78% w 106.82%
//   04  x   −5  y  74  423²        →  left  −1.3%   top 16.24% w 117.55%

const services: ServiceCard[] = [
  {
    number: "01",
    title: "Discovery",
    body: "We learn about your business, your needs, audience and competitors.",
    tone: "light-static-bg",
    art: (
      <Image
        src="/websites/process-01-discovery.png"
        alt="Magnifying glass held over a website wireframe"
        width={1254}
        height={1254}
        sizes="(max-width: 640px) 181vw, (max-width: 1024px) 90vw, 45vw"
        className="absolute top-[7.2%] left-[-34.44%] w-[180.56%] max-w-none"
      />
    ),
  },
  {
    number: "02",
    title: "Design",
    body: "We create a clean and converting design that aligns with your brand.",
    tone: "blue",
    art: (
      <Image
        src="/websites/process-02-design.png"
        alt="Hand sketching a page layout with a stylus"
        width={1254}
        height={1254}
        sizes="(max-width: 640px) 129vw, (max-width: 1024px) 65vw, 32vw"
        className="absolute top-[21.83%] left-[-16.39%] w-[129.44%] max-w-none"
      />
    ),
  },
  {
    number: "03",
    title: "Develop",
    body: "We build your website to be fast and responsive across all platforms.",
    tone: "light-static-bg",
    art: (
      <Image
        src="/websites/process-03-develop.png"
        alt="Laptop showing code next to a browser wireframe"
        width={1254}
        height={1254}
        sizes="(max-width: 640px) 107vw, (max-width: 1024px) 53vw, 27vw"
        className="absolute top-[32.78%] left-[-6.93%] w-[106.82%] max-w-none"
      />
    ),
  },
  {
    number: "04",
    title: "Launch",
    body: "We test, launch and monitor your website.",
    tone: "blue",
    art: (
      <Image
        src="/websites/process-04-launch.png"
        alt="Rocket lifting off from a finished website"
        width={1254}
        height={1254}
        sizes="(max-width: 640px) 118vw, (max-width: 1024px) 59vw, 29vw"
        className="absolute top-[16.24%] left-[-1.3%] w-[117.55%] max-w-none"
      />
    ),
  },
];

export function OurProcess() {
  return (
    <ServicesSection
      eyebrow="Our process"
      heading="From idea to online"
      spacing="tight"
      services={services}
    />
  );
}
