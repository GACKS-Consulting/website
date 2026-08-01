"use client";

import { useRef } from "react";
import { motion, MotionConfig } from "framer-motion";
import { fadeUp, fadeUpStagger } from "@/lib/motion";
import { GetInTouchButton } from "@/components/ui/get-in-touch-button";
import { ViewOurWorksButton } from "@/components/ui/view-our-works-button";
import { HeroScreens } from "@/components/home/hero-screens";
import PixelBlast from "@/components/PixelBlast";

// The Figma hero is a 1440×900 frame (Home Final → Hero, 82:14404): centred
// copy over a band of product screens that bleeds off both edges and is cut by
// the bottom of the section. See HeroScreens for the band's geometry.
//
// Behind all of it, PixelBlast paints an interactive WebGL pixel field. It sits
// at -z-10 inside this section's own stacking context (hence `isolate`), above
// the white background and below every bit of copy.

export function HomeHero() {
  const titleRef = useRef<HTMLHeadingElement>(null);

  return (
    <section className="relative isolate overflow-hidden bg-white">
      <div
        aria-hidden
        className="absolute inset-0 -z-10"
        style={{
          WebkitMaskImage:
            "linear-gradient(to right, black 0%, black 24%, transparent 45%, transparent 55%, black 76%, black 100%)",
          maskImage:
            "linear-gradient(to right, black 0%, black 24%, transparent 45%, transparent 55%, black 76%, black 100%)",
        }}
      >
        <PixelBlast
          variant="square"
          pixelSize={4}
          colors={["#1B46F4", "#FACC15", "#0A090B"]}
          patternScale={5}
          patternDensity={0.42}
          enableRipples={false}
          speed={0.5}
          transparent
          edgeFade={0.1}
          className="h-full w-full"
        />
      </div>

      {/* Keep the complete copy column pristine. This opaque centre layer sits
          above PixelBlast but below all hero content, with soft edges so the
          side fields fade naturally instead of ending on a hard vertical line. */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-y-0 left-1/2 z-[-5] w-[min(1120px,82vw)] -translate-x-1/2"
        style={{
          background:
            "linear-gradient(to right, transparent 0%, white 12%, white 88%, transparent 100%)",
        }}
      />

      {/* The pixel field runs the full height of the section, which would put
          blue and yellow squares in the gutters between the product screens.
          This fades it to white over the band so the screenshots stay clean. */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-[38%] bg-gradient-to-b from-transparent to-white"
      />

      <MotionConfig reducedMotion="user">
        <motion.div
          variants={fadeUpStagger}
          initial="hidden"
          animate="visible"
          // 922 = the artboard's 874px text box plus the 24px gutters, so the
          // headline gets exactly the measure it has in Figma.
          className="mx-auto max-w-[922px] px-6 pt-28 text-center sm:pt-32 lg:pt-[9rem]"
        >
          <motion.h1
            ref={titleRef}
            variants={fadeUp}
            className="font-sans text-[clamp(2.5rem,5.83vw,5.25rem)] leading-[0.795] font-medium tracking-[-0.05em] text-[#111]"
          >
            Grow your <span className="text-[#1B46F4]">business</span> with
            {/* Block, not a natural wrap: the artboard's 874px text box breaks
                after "with", and that break has to survive every viewport. */}
            <span className="block font-serif font-normal italic tracking-normal">
              High Quality Software
            </span>
          </motion.h1>

          <motion.p
            variants={fadeUp}
            className="mx-auto mt-8 max-w-[822px] font-geist text-[clamp(1rem,1.25vw,1.125rem)] leading-relaxed tracking-[-0.01em] text-[#111]/50"
          >
            GACKS is a group of developers based in Mauritius dedicated to
            improving your business operations and help you scale to more
            customers with affordable software solutions.
          </motion.p>

          <motion.div
            variants={fadeUp}
            className="mt-8 flex flex-wrap items-center justify-center gap-[21px]"
          >
            <GetInTouchButton />
            <ViewOurWorksButton />
          </motion.div>
        </motion.div>

        {/* Product-screen band. The artboard puts it 44px under a trusted-by
            row that no longer exists, so the gap is measured from the buttons
            instead and opened up to keep the copy from crowding the screens. */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          className="mt-20"
        >
          <HeroScreens />
        </motion.div>
      </MotionConfig>
    </section>
  );
}
