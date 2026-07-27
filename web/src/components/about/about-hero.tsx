"use client";

import Image from "next/image";
import { motion, MotionConfig } from "framer-motion";
import { fadeUp, fadeUpStagger } from "@/lib/motion";

export function AboutHero() {
  return (
    <section className="relative overflow-hidden bg-[#0A090B]">
      {/* Blue smoke in the lower band. A soft mask fades its top edge into the
          black so there's no hard seam — the glow gradually emerges. Black
          pixels also drop out via plus-lighter, leaving only the glow. */}
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[62%] select-none"
        style={{
          maskImage: "linear-gradient(to bottom, transparent 0%, black 58%)",
          WebkitMaskImage:
            "linear-gradient(to bottom, transparent 0%, black 58%)",
        }}
      >
        <Image
          src="/about-hero-wave.png"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-bottom opacity-90 mix-blend-plus-lighter"
        />
      </div>

      <div className="relative z-10 mx-auto max-w-4xl px-6 pt-32 pb-24 text-center sm:pt-36 sm:pb-28">
        <MotionConfig reducedMotion="user">
          <motion.div variants={fadeUpStagger} initial="hidden" animate="visible">
            <motion.p
              variants={fadeUp}
              className="font-sans text-[13px] font-bold tracking-[0.16em] text-white/45 uppercase"
            >
              About us
            </motion.p>
            <motion.h1
              variants={fadeUp}
              className="mt-6 font-sans text-[clamp(2.75rem,6vw,5.25rem)] leading-[0.95] font-medium tracking-[-0.03em] text-white"
            >
              We build software that drives{" "}
              <span className="font-serif text-[#3B82F6] italic">growth.</span>
            </motion.h1>
            <motion.p
              variants={fadeUp}
              className="mx-auto mt-8 max-w-2xl font-geist text-lg leading-relaxed text-white/75"
            >
              We&apos;re a team of designers, developers, planners, visionaries
              and passionates dedicated to making digital solutions that make an
              impact.
            </motion.p>
          </motion.div>
        </MotionConfig>
      </div>
    </section>
  );
}
