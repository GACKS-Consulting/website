import Image from "next/image";
import { Reveal, RevealItem } from "@/components/ui/reveal";

// The showcase row bleeds off both gutters on the artboard: three 343-tall
// frames at x −55 (w 610), x 586 (w 229) and x 846 (w 610), 31px apart. That is
// a 1511-wide strip starting 55px left of the 1440 page, so the row is
// 104.93% wide and pulled back 3.82%. The columns keep the 610/229/610 ratio
// and the first cell's aspect sets the shared row height.

const works = [
  {
    src: "/design/print-billboard-lamer.png",
    alt: "Roadside billboard advertising Lamer Table",
    width: 1147,
    height: 760,
    aspect: "aspect-[610/343]",
  },
  {
    src: "/design/print-social-phone.png",
    alt: "Piko social media post shown on a phone",
    width: 458,
    height: 686,
    aspect: "aspect-[229/343]",
  },
  {
    src: "/design/print-billboard-moriva.png",
    alt: "Large format Moriva property billboard",
    width: 1225,
    height: 760,
    aspect: "aspect-[610/343]",
  },
];

export function DigitalPrint() {
  return (
    <section
      id="digital-print"
      className="scroll-mt-24 overflow-hidden bg-white py-12 sm:py-16"
    >
      <Reveal className="mx-auto max-w-[1440px] px-6 lg:px-16">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="font-sans text-sm font-bold tracking-[0.1em] text-[#111]/45 uppercase">
              Digital &amp; Print
            </p>
            <h2 className="mt-3 max-w-[421px] font-sans text-[clamp(2rem,3.33vw,3rem)] leading-[1.05] font-medium tracking-[-0.05em] text-[#111]">
              Show up where your customers are
            </h2>
          </div>
          <p className="max-w-[449px] font-geist text-[clamp(1rem,1.25vw,1.125rem)] leading-relaxed tracking-[-0.03em] text-[#111]/50 lg:text-right">
            From digital content to print advertising, we ideate and design
            assets that captures attention and drives engagement towards your
            brand.
          </p>
        </div>
      </Reveal>

      <Reveal
        stagger
        className="mt-10 grid grid-cols-1 gap-8 px-6 sm:px-0 lg:ml-[-3.82%] lg:w-[104.93%] lg:grid-cols-[610fr_229fr_610fr]"
      >
        {works.map((work, index) => (
          <RevealItem
            key={work.src}
            // The first cell carries the 610/343 ratio at every width; the other
            // two only need it on mobile, since grid stretch matches them to it.
            className={`relative w-full overflow-hidden rounded-lg lg:rounded-none ${work.aspect} ${
              index === 0 ? "" : "lg:aspect-auto lg:h-full"
            }`}
          >
            <Image
              src={work.src}
              alt={work.alt}
              fill
              sizes="(max-width: 1024px) 100vw, 45vw"
              className="object-cover"
            />
          </RevealItem>
        ))}
      </Reveal>
    </section>
  );
}
