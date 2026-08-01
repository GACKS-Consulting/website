import type { ReactNode } from "react";
import Image from "next/image";
import { WipeArrow, WipeButton } from "@/components/ui/wipe-button";

type CtaSectionProps = {
  heading?: ReactNode;
  description?: ReactNode;
  ctaLabel?: string;
  ctaHref?: string;
};

export function CtaSection({
  heading = "Have an idea? Let's make it real.",
  description = "Contact us and let's get started on your project in a matter of days.",
  ctaLabel = "Start a Project",
  ctaHref = "/contact",
}: CtaSectionProps = {}) {
  return (
    <section className="mx-auto max-w-8xl px-6 pt-12 pb-24 sm:px-12 lg:px-24">
      <div className="relative mx-auto flex w-full max-w-[1312px] items-center overflow-hidden rounded-2xl bg-[#1B46F4] sm:aspect-[1312/345]">
        {/* 3D logo artwork, bleeding off the top/right/bottom on the right side */}
        <Image
          src="/cta_logo_art.png"
          alt=""
          width={1670}
          height={942}
          priority
          className="pointer-events-none absolute top-[70%] left-[-10%] h-[180%] w-auto max-w-none -translate-y-1/2 select-none sm:left-0 md:left-[15%] lg:left-[20%]"
        />

        <div className="relative z-10 px-8 py-8 sm:px-14 sm:py-10">
          <div className="max-w-md">
            <h2 className="max-w-[479px] font-sans text-[clamp(1.75rem,3.33vw,3rem)] leading-[0.9] font-medium tracking-[-0.05em] text-white">
              {heading}
            </h2>
            <p className="mt-6 max-w-[343px] font-geist text-[clamp(1rem,1.25vw,1.125rem)] leading-relaxed font-medium tracking-[-0.03em] text-white/98">
              {description}
            </p>
            <WipeButton
              href={ctaHref}
              wipeColor="#111111"
              wipeTextColor="#ffffff"
              contentClassName="gap-1"
              className="mt-8 inline-flex rounded-lg bg-[#FFE733] px-[18px] py-3 font-geist text-[clamp(1rem,1.25vw,1.125rem)] font-semibold tracking-[-0.05em] text-[#111]"
            >
              {ctaLabel}
              <WipeArrow />
            </WipeButton>
          </div>
        </div>
      </div>
    </section>
  );
}
