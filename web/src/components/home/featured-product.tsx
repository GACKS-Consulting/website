"use client";

import Image from "next/image";
import { Reveal } from "@/components/ui/reveal";
import { WipeArrow, WipeButton } from "@/components/ui/wipe-button";

// Artboard: copy column x 64→543 (479 wide), product still x 621→1438
// (817×515), both starting on the same baseline at y 1771.

export function FeaturedProduct() {
  return (
    <section className="bg-white py-12 lg:py-16">
      <Reveal className="mx-auto grid max-w-[1440px] grid-cols-1 gap-12 px-6 lg:grid-cols-[479px_minmax(0,1fr)] lg:gap-[78px] lg:pr-0 lg:pl-16">
        <div>
          <p className="font-sans text-sm font-bold tracking-[0.1em] text-[#111]/45 uppercase">
            -Featured product
          </p>
          <h2 className="mt-3 font-sans text-[clamp(2rem,3.33vw,3rem)] leading-[1.05] font-medium tracking-[-0.05em] text-[#111]">
            Digitize your business with a full stack solution
          </h2>
          <p className="mt-8 max-w-[343px] font-geist text-[clamp(1rem,1.25vw,1.125rem)] leading-relaxed tracking-[-0.03em] text-[#111]/50">
            Manage customers, inventory and internal operations from one
            connected system, while giving your customers a seamless online
            experience.
          </p>
          <WipeButton
            href="/products"
            wipeColor="#1B46F4"
            wipeTextColor="#ffffff"
            className="mt-10 inline-flex rounded-lg bg-[#111] px-3.5 py-2 font-geist text-base font-semibold tracking-[-0.05em] text-white"
          >
            View Product
            <WipeArrow />
          </WipeButton>
        </div>

        <Image
          src="https://assets.gacksconsulting.com/home/featured%20product.webp"
          alt="GACKS featured product dashboard"
          width={1634}
          height={1030}
          unoptimized
          sizes="(min-width: 1024px) 57vw, 100vw"
          className="aspect-[817/515] w-full object-cover"
        />
      </Reveal>
    </section>
  );
}
