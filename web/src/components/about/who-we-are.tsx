import Image from "next/image";
import { Reveal, RevealItem } from "@/components/ui/reveal";

export function WhoWeAre() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-20 sm:py-28">
      <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <Reveal stagger className="order-2 lg:order-1">
          <RevealItem>
            <p className="font-sans text-xs font-bold tracking-[0.16em] text-[#111]/45 uppercase">
              Who we are
            </p>
          </RevealItem>
          <RevealItem>
            <h2 className="mt-4 max-w-md font-sans text-[clamp(2rem,4vw,3rem)] leading-[1.05] font-medium tracking-[-0.03em] text-[#111]">
              Built by curious people who care about doing work that lasts.
            </h2>
          </RevealItem>
          <RevealItem>
            <p className="mt-6 max-w-lg font-geist text-lg leading-relaxed text-[#111]/50">
              Our team started as a group of university friends with one common
              goal in mind: to create things that last, products that leave an
              impact.
            </p>
          </RevealItem>
        </Reveal>

        <Reveal className="order-1 lg:order-2">
          <Image
            src="/about-badge.png"
            alt="Gacks — About us"
            width={680}
            height={560}
            className="mx-auto h-auto w-full max-w-lg"
          />
        </Reveal>
      </div>
    </section>
  );
}
