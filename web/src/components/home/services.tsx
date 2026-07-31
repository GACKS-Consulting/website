"use client";

import type { ReactNode } from "react";
import Image from "next/image";
import { motion, type Variants } from "framer-motion";
import { Reveal, RevealItem } from "@/components/ui/reveal";
import { easeOut } from "@/lib/motion";

// Four 360×458 cards sit edge-to-edge across the 1440 artboard (4 × 360 =
// 1440), so the row is full-bleed rather than living inside the 1312 content
// column. Each card keeps that aspect ratio and its artwork is placed as a
// percentage of the card box — that is what makes the screenshots overflow and
// clip exactly as they do in Figma.

type Service = {
  number: string;
  title: ReactNode;
  art: ReactNode;
};

const services: Service[] = [
  {
    number: "01",
    title: "Website Development",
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
    art: (
      <Image
        src="/home/service-02-business.png"
        alt="Purchase-order screen in a GACKS business platform"
        width={1906}
        height={1079}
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
    art: (
      <Image
        src="/home/service-03-mobile.png"
        alt="Trip-planning mobile app built by GACKS"
        width={852}
        height={1846}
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
    art: (
      <Image
        src="/home/service-04-brand.png"
        alt="Tripally brand guideline card designed by GACKS"
        width={289}
        height={267}
        sizes="(max-width: 640px) 80vw, (max-width: 1024px) 40vw, 20vw"
        className="absolute top-[41.5%] left-[9.7%] w-[80.3%] max-w-none"
      />
    ),
  },
];

// Hover: the card flips to brand blue and the artwork lifts, tilts and grows a
// touch — the movement is what sells it, the colour alone reads as a flat swap.
const cardHover: Variants = {
  rest: { backgroundColor: "#FBFBFA", borderColor: "#E3E4E4" },
  hover: { backgroundColor: "#1B46F4", borderColor: "#1B46F4" },
};

const artHover: Variants = {
  rest: { y: 0, rotate: 0, scale: 1 },
  hover: { y: -22, rotate: -1.5, scale: 1.03 },
};

const hoverTransition = { duration: 0.45, ease: easeOut };

export function Services() {
  return (
    <section className="bg-white py-24 lg:py-32">
      <Reveal className="mx-auto max-w-[1440px] px-6 lg:px-16">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="font-sans text-sm font-bold tracking-[0.1em] text-[#111]/45 uppercase">
              -Services
            </p>
            <h2 className="mt-3 max-w-[421px] font-sans text-[clamp(2rem,3.33vw,3rem)] leading-[1.05] font-medium tracking-[-0.05em] text-[#111]">
              Providing you with all your digital needs
            </h2>
          </div>
          <p className="max-w-[343px] font-geist text-[clamp(1rem,1.25vw,1.125rem)] leading-relaxed tracking-[-0.03em] text-[#111]/50 lg:text-right">
            Our team contains a lot of experience people to bla bla bla bla do a
            lot of the the things you may need.
          </p>
        </div>
      </Reveal>

      <Reveal
        stagger
        className="mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4"
      >
        {services.map((service) => (
          <RevealItem key={service.number} className="aspect-[360/458]">
            <motion.div
              initial="rest"
              animate="rest"
              whileHover="hover"
              variants={cardHover}
              transition={hoverTransition}
              className="group relative h-full w-full overflow-hidden border"
            >
              <div className="relative z-10 flex items-start justify-between px-[8.6%] pt-[7.2%]">
                <div>
                  <p className="font-sans text-[clamp(1.125rem,1.39vw,1.25rem)] leading-[0.795] font-bold tracking-[-0.04em] text-[#111] transition-colors duration-300 ease-out group-hover:text-white">
                    {service.number}
                  </p>
                  <h3 className="mt-[4.8%] font-sans text-[clamp(1.5rem,2.22vw,2rem)] leading-[0.937] font-medium tracking-[-0.04em] text-[#111] transition-colors duration-300 ease-out group-hover:text-white">
                    {service.title}
                  </h3>
                </div>
                <span
                  aria-hidden="true"
                  className="translate-x-1 -translate-y-1 text-lg text-white opacity-0 transition duration-300 ease-out group-hover:translate-x-0 group-hover:translate-y-0 group-hover:opacity-100"
                >
                  ↗
                </span>
              </div>

              {/* inset-0 so the artwork keeps resolving its percentages against
                  the card box — the wrapper only exists to carry the transform. */}
              <motion.div
                variants={artHover}
                transition={hoverTransition}
                className="absolute inset-0"
              >
                {service.art}
              </motion.div>
            </motion.div>
          </RevealItem>
        ))}
      </Reveal>
    </section>
  );
}
