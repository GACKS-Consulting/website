import type { ReactNode } from "react";
import Image from "next/image";
import { WipeArrow, WipeButton } from "@/components/ui/wipe-button";
import { whatsappUrl } from "@/lib/site";

type CtaSectionProps = {
  heading?: ReactNode;
  description?: ReactNode;
  ctaLabel?: string;
  ctaHref?: string;
};

export function CtaSection({
  heading = "Have an idea? Let's make it real.",
  description = "Contact us and let's get started on your project in a matter of days.",
  ctaLabel = "Chat on WhatsApp",
  ctaHref = whatsappUrl(),
}: CtaSectionProps = {}) {
  return (
    <section className="mx-auto max-w-8xl px-4 pt-12 pb-6 sm:px-12 sm:pt-16 sm:pb-24 lg:px-24">
      <div className="relative mx-auto flex aspect-[369/675] w-full max-w-[1312px] items-start overflow-hidden rounded-2xl bg-[#1B46F4] sm:aspect-[1312/345] sm:items-center">
        {/* 3D logo artwork, bleeding off the top/right/bottom on the right side */}
        <Image
          src="/cta_logo_art.png"
          alt=""
          width={1670}
          height={942}
          priority
          className="pointer-events-none absolute top-[46.67%] left-[-136.3%] h-auto w-[345.8%] max-w-none select-none sm:top-[70%] sm:left-[12%] sm:h-[180%] sm:w-auto sm:-translate-y-1/2 md:left-[15%] lg:left-[20%]"
        />

        <div className="relative z-10 w-full px-4 pt-[16.53%] text-center sm:w-auto sm:px-14 sm:pt-10 sm:pb-10 sm:text-left">
          <div className="mx-auto max-w-md sm:mx-0">
            <h2 className="mx-auto max-w-[305px] font-sans text-[2.5rem] leading-[0.954] font-medium tracking-[-0.05em] text-white sm:mx-0 sm:max-w-[479px] sm:text-[clamp(1.75rem,3.33vw,3rem)] sm:leading-[0.9]">
              {heading}
            </h2>
            <p className="mx-auto mt-[18px] max-w-[343px] font-geist text-[1.125rem] leading-normal font-medium tracking-[-0.03em] text-white/98 sm:mx-0 sm:mt-6 sm:text-[clamp(1rem,1.25vw,1.125rem)] sm:leading-relaxed">
              {description}
            </p>
            <WipeButton
              href={ctaHref}
              wipeColor="#111111"
              wipeTextColor="#ffffff"
              contentClassName="gap-1"
              className="mt-[26px] inline-flex rounded-lg bg-[#FFE733] px-[18px] py-3 font-geist text-[1.125rem] font-semibold tracking-[-0.05em] text-[#111] sm:mt-8 sm:text-[clamp(1rem,1.25vw,1.125rem)]"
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
