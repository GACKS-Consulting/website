import Image from "next/image";
import { Reveal, RevealItem } from "@/components/ui/reveal";

export function CloserLook() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-12 sm:py-16">
      <Reveal className="text-center">
        <p className="font-sans text-xs font-bold tracking-[0.16em] text-[#111]/45 uppercase">
          A closer look
        </p>
        <h2 className="mt-4 font-sans text-[clamp(2rem,4vw,3rem)] leading-[1.1] font-medium tracking-[-0.03em] text-[#111]">
          Interfaces built for everyday use
        </h2>
      </Reveal>

      <Reveal stagger className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2">
        <RevealItem className="relative aspect-square w-full overflow-hidden rounded-2xl bg-gray-50">
          <Image
            src="/software/closer-fd.png"
            alt="Freshly Dropped meal-planning app landing and mobile screens"
            fill
            sizes="(max-width: 640px) 100vw, 50vw"
            className="object-cover object-top"
          />
        </RevealItem>
        <RevealItem className="relative aspect-square w-full overflow-hidden rounded-2xl bg-gray-50">
          <Image
            src="/software/closer-interiors.png"
            alt="Deluxe Interiors design studio website"
            fill
            sizes="(max-width: 640px) 100vw, 50vw"
            className="object-cover object-top"
          />
        </RevealItem>
      </Reveal>

      <Reveal className="relative mt-6 aspect-video w-full overflow-hidden rounded-2xl border border-gray-200 bg-gray-50 shadow-[0px_4px_18px_0px_rgba(0,0,0,0.05)]">
        <Image
          src="/software/closer-wide.png"
          alt="Sales and customer analytics dashboard inside the Fishly platform"
          fill
          sizes="(max-width: 1152px) 100vw, 1152px"
          className="object-cover object-top"
        />
      </Reveal>
    </section>
  );
}
