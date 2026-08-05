"use client";

import { motion } from "framer-motion";
import { fadeUp, fadeUpStagger } from "@/lib/motion";

export function ContactHero() {
  return (
    <motion.div variants={fadeUpStagger} className="lg:pt-2">
      <motion.h1
        variants={fadeUp}
        className="text-5xl font-medium leading-[0.95] tracking-tight text-[#111] sm:text-6xl"
      >
        Level up your business{" "}
        <span className="font-serif font-normal italic">today</span>
      </motion.h1>
      <motion.p
        variants={fadeUp}
        className="mt-8 max-w-md text-lg tracking-tight text-[#111]/50"
      >
        Tell us what you&apos;re looking to build. We&apos;ll get back to you with the
        right next steps.
      </motion.p>
    </motion.div>
  );
}
