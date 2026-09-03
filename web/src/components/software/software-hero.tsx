"use client";

import Image from "next/image";
import { motion, MotionConfig } from "framer-motion";
import { fadeUp, fadeUpStagger } from "@/lib/motion";
import { GetInTouchButton } from "@/components/ui/get-in-touch-button";
import { ViewOurWorksButton } from "@/components/ui/view-our-works-button";

export function SoftwareHero() {
  return (
    <section className="relative overflow-hidden bg-white pt-36 sm:pt-40">
      <MotionConfig reducedMotion="user">
        <motion.div
          variants={fadeUpStagger}
          initial="hidden"
          animate="visible"
          className="mx-auto max-w-4xl px-6 text-center"
        >
          <motion.h1
            variants={fadeUp}
            className="font-sans text-[clamp(2.75rem,6vw,5.25rem)] leading-[1.02] font-medium tracking-[-0.03em] text-[#111]"
          >
            Software built for{" "}
            <span className="text-[#1B46F4]">every</span>{" "}
            <span className="font-serif italic">industry.</span>
          </motion.h1>

          <motion.p
            variants={fadeUp}
            className="mx-auto mt-6 max-w-xl font-geist text-lg leading-relaxed text-[#111]/50"
          >
            GACKS is a team of designers and developers dedicated to making
            custom software that fits your business, whatever industry
            you&apos;re in.
          </motion.p>

          <motion.div
            variants={fadeUp}
            className="mt-8 flex flex-wrap items-center justify-center gap-4"
          >
            <GetInTouchButton />
            <ViewOurWorksButton href="/portfolio/software" />
          </motion.div>
        </motion.div>

        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          className="mt-8 w-full"
        >
          {/* Full-bleed collage of three overlapping product screens fanned
              around a straight, front-and-centre screen — matching the Gacks
              Branding Figma hero.

              One collage at every size. It used to collapse below lg to a
              single framed screenshot, which read as a different hero.

              Below lg it is the same composition at 1.5×: every width is
              scaled by that factor and the left offsets are scaled about the
              centre line (x → 50 + (x − 50) × 1.5), so the fan keeps its
              proportions and only grows against the viewport. All three pieces
              overrun the bottom edge, and the section's overflow-hidden cuts
              them off against the marquee below just as the artboard does.

              At that zoom the front screen spans most of the width, so the two
              behind it would survive only as slivers down the edges. The band
              is therefore a little taller than a pure scale and the front
              screen sits lower in it, which opens a full-width strip where the
              app and the dashboard read before it covers them. */}
          <div className="relative h-[62vw] w-full lg:h-[36vw]">
            {/* Left — seed-buying app (exported already tilted counter-clockwise),
                bleeding off the left edge. */}
            <div className="absolute top-[6%] left-[-38.5%] z-10 w-[69%] drop-shadow-[0px_18px_40px_rgba(0,0,0,0.16)] lg:left-[-9%] lg:w-[46%]">
              <Image
                src="/software/hero-screen-app.png"
                alt="Seed-buying app built by GACKS"
                width={614}
                height={501}
                sizes="(min-width: 1024px) 45vw, 69vw"
                className="h-auto w-full"
              />
            </div>

            {/* Right — analytics dashboard, tilted +15° and bleeding off the
                right edge. */}
            <div className="absolute top-[22%] left-[74%] z-10 w-[72%] rotate-15 overflow-hidden rounded-xl border border-gray-200 shadow-[0px_16px_40px_-16px_rgba(0,0,0,0.28)] lg:left-[66%] lg:w-[48%]">
              <Image
                src="/software/hero-dashboard.png"
                alt="Sales and customer analytics dashboard"
                width={1919}
                height={1079}
                sizes="(min-width: 1024px) 52vw, 72vw"
                className="h-auto w-full"
              />
            </div>

            {/* Center — purchase-order screen, straight, front and largest;
                bleeds off the bottom edge. */}
            <div className="absolute top-[34%] left-1/2 z-20 w-[84%] -translate-x-1/2 overflow-hidden rounded-xl border border-gray-800 shadow-[0px_26px_56px_-20px_rgba(0,0,0,0.5)] lg:top-[24%] lg:w-[56%]">
              <Image
                src="/software/hero-po.png"
                alt="Create purchase order screen in the GACKS platform"
                width={1906}
                height={1079}
                priority
                sizes="(min-width: 1024px) 56vw, 84vw"
                className="h-auto w-full"
              />
            </div>
          </div>
        </motion.div>
      </MotionConfig>
    </section>
  );
}
