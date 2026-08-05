import Image from "next/image";
import { Reveal, RevealItem } from "@/components/ui/reveal";

// Uses the same three-card, edge-to-edge artboard row as /websites.
const screens = [
  {
    src: "/software/closer-fd.png",
    alt: "Freshly Dropped meal-planning app landing and mobile screens",
    position: "left-[-8.403%] w-[37.569%]",
  },
  {
    src: "/software/closer-interiors.png",
    alt: "Deluxe Interiors design studio website",
    position: "left-[31.25%] w-[37.569%]",
  },
  {
    src: "/software/closer-wide.png",
    alt: "Sales and customer analytics dashboard inside the Fishly platform",
    position: "left-[70.903%] w-[37.5%]",
  },
];

export function CloserLook() {
  return (
    <section className="bg-white py-12 sm:py-16">
      <Reveal className="mx-auto max-w-[1440px] px-6 lg:px-16">
        <p className="font-sans text-sm font-bold tracking-[0.1em] text-[#111]/45 uppercase">
          A closer look
        </p>
        <h2 className="mt-3 max-w-[583px] font-sans text-[clamp(2rem,3.33vw,3rem)] leading-[1.05] font-medium tracking-[-0.05em] text-[#111]">
          Interfaces built for everyday use
        </h2>
      </Reveal>

      <Reveal
        stagger
        className="relative mt-9 hidden aspect-[1440/304] w-full overflow-hidden lg:block"
      >
        {screens.map((screen) => (
          <RevealItem
            key={screen.src}
            className={`absolute top-0 aspect-video overflow-hidden rounded-2xl ${screen.position}`}
          >
            <Image
              src={screen.src}
              alt={screen.alt}
              fill
              sizes="38vw"
              className="object-cover object-top"
            />
          </RevealItem>
        ))}
      </Reveal>

      <Reveal stagger className="mt-9 grid grid-cols-1 gap-6 px-6 sm:grid-cols-2 lg:hidden">
        {screens.map((screen) => (
          <RevealItem
            key={screen.src}
            className="relative aspect-video overflow-hidden rounded-2xl"
          >
            <Image
              src={screen.src}
              alt={screen.alt}
              fill
              sizes="(min-width: 640px) 50vw, 100vw"
              className="object-cover object-top"
            />
          </RevealItem>
        ))}
      </Reveal>
    </section>
  );
}
