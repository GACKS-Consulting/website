"use client";

import { motion, MotionConfig } from "framer-motion";
import { fadeUp, fadeUpStagger } from "@/lib/motion";
import { PixelBackdrop } from "@/components/blog/pixel-backdrop";
import { SplitHeading } from "@/components/blog/split-heading";

// The blog index sits on the same animated pixel field as the home hero, so
// arriving here from anywhere on the site feels continuous.

export function BlogHero() {
  return (
    <section className="relative isolate overflow-hidden bg-white pt-32 pb-10 sm:pt-36">
      <PixelBackdrop fadeHeight="52%" />

      <MotionConfig reducedMotion="user">
        <div className="mx-auto max-w-[860px] px-6 text-center">
          <motion.p
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            className="font-geist text-[11px] font-semibold tracking-[0.1em] text-[#1B46F4] uppercase"
          >
            The GACKS Blog
          </motion.p>

          <SplitHeading
            as="h1"
            delay={0.1}
            className="mt-5 font-sans text-[clamp(2.5rem,5.5vw,4.75rem)] leading-[0.95] font-medium tracking-[-0.05em] text-[#111]"
          >
            What we&apos;ve learned{" "}
            <span className="block font-serif font-normal italic tracking-normal">
              building the thing
            </span>
          </SplitHeading>

          <motion.div
            variants={fadeUpStagger}
            initial="hidden"
            animate="visible"
            transition={{ delayChildren: 0.4 }}
          >
            <motion.p
              variants={fadeUp}
              className="mx-auto mt-7 max-w-[620px] font-geist text-[clamp(1rem,1.3vw,1.1875rem)] leading-[1.65] tracking-[-0.01em] text-[#111]/50"
            >
              Field notes on websites, software, tracking and growth — written
              from live client accounts, with the real numbers left in. No
              recycled listicles.
            </motion.p>
          </motion.div>
        </div>
      </MotionConfig>
    </section>
  );
}
