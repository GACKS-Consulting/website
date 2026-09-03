"use client";

import Image from "next/image";
import { motion, MotionConfig } from "framer-motion";
import { fadeUp, fadeUpStagger } from "@/lib/motion";
import { GetInTouchButton } from "@/components/ui/get-in-touch-button";
import { ViewOurWorksButton } from "@/components/ui/view-our-works-button";

// Figma "Design" artboard (1440 wide): everything above the collage is centred
// on the 720 axis — headline 84/-4.2 at y129, supporting line at y330, buttons
// at y402. The collage (image 91) sits at y141 behind all of it, but its top
// third is empty white, so the export is trimmed there and simply stacked
// underneath — a small negative margin restores the ~30px the buttons overlap.

export function DesignHero() {
  // The hero carries its own bottom padding so the gap down to the next
  // section matches every other section-to-section gap on the page.
  return (
    <section className="relative overflow-hidden bg-white pb-12 sm:pb-16">
      <MotionConfig reducedMotion="user">
        <motion.div
          variants={fadeUpStagger}
          initial="hidden"
          animate="visible"
          className="relative z-10 mx-auto flex max-w-[1440px] flex-col items-center px-6 pt-28 text-center sm:pt-32 lg:px-16"
        >
          <motion.h1
            variants={fadeUp}
            className="max-w-[810px] font-sans text-[clamp(2.75rem,5.83vw,5.25rem)] leading-[0.795] font-medium tracking-[-0.05em] text-[#111]"
          >
            Make your <span className="text-[#1B46F4]">business</span> look{" "}
            <span className="font-serif font-normal italic tracking-normal">
              established.
            </span>
          </motion.h1>

          <motion.p
            variants={fadeUp}
            className="mt-7 max-w-[602px] font-geist text-[clamp(1rem,1.25vw,1.125rem)] leading-relaxed tracking-[-0.01em] text-[#111]/50"
          >
            GACKS is a team of designers that are dedicated to making your brand
            look professional and consistent to every customer view.
          </motion.p>

          <motion.div
            variants={fadeUp}
            className="mt-6 flex flex-wrap items-center justify-center gap-4"
          >
            <GetInTouchButton />
            <ViewOurWorksButton label="View pricing" href="#pricing" />
          </motion.div>
        </motion.div>

        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          // On the artboard the collage runs behind the buttons — its top 30px
          // sit under them, and that band of the artwork is empty white.
          className="relative mt-6 sm:-mt-[30px]"
        >
          <Image
            src="/design/hero-collage.png"
            alt="Branded business cards, stationery, menus and packaging designed by GACKS"
            width={2880}
            height={1049}
            priority
            sizes="100vw"
            className="pointer-events-none w-full select-none"
          />
        </motion.div>
      </MotionConfig>
    </section>
  );
}
