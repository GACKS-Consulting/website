"use client";

import { motion, MotionConfig } from "framer-motion";
import { fadeUp, fadeUpStagger } from "@/lib/motion";
import Plasma from "@/components/Plasma";

export function AboutHero() {
  return (
    <section className="relative overflow-hidden bg-[#0A090B]">
      {/* Mirrored plasma fields frame the copy and fade out toward the centre. */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-y-0 left-0 w-[58%] select-none"
        style={{
          maskImage:
            "linear-gradient(to right, black 0%, black 38%, transparent 88%)",
          WebkitMaskImage:
            "linear-gradient(to right, black 0%, black 38%, transparent 88%)",
        }}
      >
        <Plasma
          color="#1B46F4"
          speed={1.2}
          direction="forward"
          scale={1}
          opacity={1}
          mouseInteractive={false}
          iterations={60}
          renderScale={0.25}
          targetFps={60}
          maxDpr={1.5}
        />
      </div>

      <div
        aria-hidden
        className="pointer-events-none absolute inset-y-0 right-0 w-[58%] select-none"
        style={{
          maskImage:
            "linear-gradient(to right, transparent 12%, black 62%, black 100%)",
          WebkitMaskImage:
            "linear-gradient(to right, transparent 12%, black 62%, black 100%)",
        }}
      >
        <div className="h-full w-full scale-x-[-1]">
          <Plasma
            color="#1B46F4"
            speed={1.2}
            direction="forward"
            scale={1}
            opacity={1}
            mouseInteractive={false}
            iterations={60}
            renderScale={0.25}
            targetFps={60}
            maxDpr={1.5}
          />
        </div>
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
