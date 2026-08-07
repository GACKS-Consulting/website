"use client";

import { motion, MotionConfig } from "framer-motion";
import { ContactHero } from "@/components/contact/contact-hero";
import { ContactForm } from "@/components/contact/contact-form";
import PixelBlast from "@/components/PixelBlast";
import { sceneStagger } from "@/lib/motion";

export function ContactView() {
  return (
    <section className="relative isolate overflow-hidden bg-white">
      <div
        aria-hidden
        className="absolute inset-0 -z-10"
        style={{
          WebkitMaskImage:
            "linear-gradient(to right, black 0%, black 20%, transparent 44%, transparent 56%, black 80%, black 100%)",
          maskImage:
            "linear-gradient(to right, black 0%, black 20%, transparent 44%, transparent 56%, black 80%, black 100%)",
        }}
      >
        <PixelBlast
          variant="square"
          pixelSize={4}
          colors={["#1B46F4", "#FACC15", "#0A090B"]}
          patternScale={5}
          patternDensity={0.36}
          enableRipples={false}
          speed={0.45}
          transparent
          edgeFade={0.1}
          className="h-full w-full"
        />
      </div>

      {/* The mask above keeps pixels visible on the left 0-20% band, which is
          exactly where the copy column sits. Fade them back to white there so
          the heading and paragraph stay legible. */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 z-[-5]"
        style={{
          background:
            "linear-gradient(to right, white 0%, white 24%, transparent 46%)",
        }}
      />

      <MotionConfig reducedMotion="user">
        <motion.section
          variants={sceneStagger}
          initial="hidden"
          animate="visible"
          className="relative z-10 mx-auto grid max-w-6xl grid-cols-1 items-start gap-12 px-6 pt-36 pb-24 lg:grid-cols-2 lg:gap-16 lg:pt-44"
        >
          <ContactHero />
          <ContactForm />
        </motion.section>
      </MotionConfig>
    </section>
  );
}
