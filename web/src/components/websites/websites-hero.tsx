"use client";

import Image from "next/image";
import { motion, MotionConfig } from "framer-motion";
import { fadeUp, fadeUpStagger } from "@/lib/motion";
import { GetInTouchButton } from "@/components/ui/get-in-touch-button";
import { ViewOurWorksButton } from "@/components/ui/view-our-works-button";
import { TrustedClients } from "@/components/ui/trusted-clients";
import { PortfolioCarousel } from "@/components/ui/portfolio-carousel";

// Figma "Website Landing Page" (1440 artboard): the headline sits on the left
// and the supporting line + buttons hang off the right gutter, bottom-aligned
// with the headline (both end at y 282).
//
// Below it the device collage (Frame 9: x34 y302, 1396×667) crosses a full-bleed
// patterned blue band (y539, h362). The band is positioned as a percentage of
// the collage box so the crossing point survives every viewport:
//   top   (539 − 302) / 667 = 35.5%
//   height        362 / 667 = 54.3%
//
// The collage image is cropped and vertically scaled inside its frame exactly as
// it is on the artboard (w 100%, h 124.38%, top −15.39%).

export type WebsitesHeroVariant = "image" | "carousel";

export function WebsitesHero({ variant = "image" }: { variant?: WebsitesHeroVariant }) {
  return (
    <section data-analytics-section={`Websites hero: ${variant}`} className="relative overflow-hidden bg-white">
      <MotionConfig reducedMotion="user">
        <motion.div
          variants={fadeUpStagger}
          initial="hidden"
          animate="visible"
          className="mx-auto flex max-w-[1440px] flex-col gap-8 px-6 pt-28 sm:pt-32 lg:flex-row lg:items-start lg:justify-between lg:gap-[22px] lg:px-16 lg:pt-[9.4rem]"
        >
          <motion.h1
            variants={fadeUp}
            className="max-w-[740px] font-sans text-[clamp(2.5rem,4.44vw,4rem)] leading-[0.95] font-medium tracking-[-0.05em] text-[#111]"
          >
            Grow your <span className="text-[#1B46F4]">online</span> presence
            {/* Block, not a natural wrap: the artboard's 740px text box breaks
                after "presence", and that break has to survive every viewport. */}
            <span className="block">
              with{" "}
              <span className="font-serif font-normal italic tracking-normal">
                High Quality Websites
              </span>
            </span>
          </motion.h1>

          <motion.div
            variants={fadeUp}
            className="flex flex-col gap-[18px] lg:items-end"
          >
            <p className="max-w-[549px] font-geist text-[clamp(1rem,1.25vw,1.125rem)] leading-relaxed tracking-[-0.01em] text-[#111]/50 lg:text-right">
              GACKS helps you by designing, developing and hosting websites that
              turn visitors into paying customers; fitted for all business needs
            </p>
            <div className="flex flex-wrap items-center gap-[17px]">
              <GetInTouchButton />
              <ViewOurWorksButton label="View pricing" href="#pricing" />
            </div>
          </motion.div>
        </motion.div>

        <TrustedClients className="mx-auto mt-9 max-w-[1440px] px-6 sm:mt-10" />

        {variant === "carousel" ? (
          <PortfolioCarousel intro={null} placement="hero" />
        ) : (
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          className="relative mt-5"
        >
          {/* Patterned blue band, full-bleed behind the middle of the collage. */}
          <div className="absolute inset-x-0 top-[35.5%] h-[54.3%]">
            <Image
              src="/websites/hero-band.png"
              alt=""
              fill
              priority
              sizes="100vw"
              className="pointer-events-none select-none object-cover"
            />
          </div>

          <div className="relative mx-auto aspect-[1396/667] w-[96.94%] max-w-[1396px] overflow-hidden">
            <Image
              src="/websites/hero-devices.png"
              alt="Websites built by GACKS shown on a monitor, laptop, tablet and phone"
              width={1774}
              height={887}
              priority
              sizes="97vw"
              className="absolute top-[-15.39%] left-0 h-[124.38%] w-full max-w-none"
            />
          </div>
        </motion.div>
        )}
      </MotionConfig>
    </section>
  );
}
