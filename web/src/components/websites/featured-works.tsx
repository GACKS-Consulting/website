import Image from "next/image";
import { Reveal, RevealItem } from "@/components/ui/reveal";

// Three 541×354 shots in a row that bleeds off both edges of the 1440 artboard
// (x −121, 450, 1021). The row lives in an aspect-[1440/354] box so the images
// keep their exact artboard widths and the bleed stays symmetric.

type Work = {
  src: string;
  alt: string;
  /** left + width as a percentage of the 1440 artboard. */
  position: string;
};

const works: Work[] = [
  {
    src: "/websites/work-freshly-dropped.png",
    alt: "Freshly Dropped meal-planning website built by GACKS",
    position: "left-[-8.403%] w-[37.569%]",
  },
  {
    src: "/websites/work-design-interiors.png",
    alt: "Deluxe Interiors interior-design website built by GACKS",
    position: "left-[31.25%] w-[37.569%]",
  },
  {
    src: "/websites/work-cmbpa.png",
    alt: "Canadian Mauritius Business Professionals Association website built by GACKS",
    position: "left-[70.903%] w-[37.5%]",
  },
];

export function FeaturedWorks() {
  return (
    <section className="bg-white py-24 lg:py-32">
      <Reveal className="mx-auto max-w-[1440px] px-6 lg:px-16">
        <p className="font-sans text-sm font-bold tracking-[0.1em] text-[#111]/45 uppercase">
          Featured
        </p>
        <h2 className="mt-3 max-w-[583px] font-sans text-[clamp(2rem,3.33vw,3rem)] leading-[1.05] font-medium tracking-[-0.05em] text-[#111]">
          Here&rsquo;s a few of our past works
        </h2>
      </Reveal>

      {/* Desktop: the bleeding artboard row. */}
      <Reveal
        stagger
        className="relative mt-9 hidden aspect-[1440/354] w-full overflow-hidden lg:block"
      >
        {works.map((work) => (
          <RevealItem
            key={work.src}
            className={`absolute top-0 ${work.position}`}
          >
            <Image
              src={work.src}
              alt={work.alt}
              width={1440}
              height={943}
              sizes="38vw"
              className="h-auto w-full rounded-2xl"
            />
          </RevealItem>
        ))}
      </Reveal>

      {/* Below lg there is no room to bleed, so the shots stack full-width. */}
      <Reveal stagger className="mt-9 flex flex-col gap-6 px-6 lg:hidden">
        {works.map((work) => (
          <RevealItem key={work.src}>
            <Image
              src={work.src}
              alt={work.alt}
              width={1440}
              height={943}
              sizes="100vw"
              className="h-auto w-full rounded-2xl"
            />
          </RevealItem>
        ))}
      </Reveal>
    </section>
  );
}
