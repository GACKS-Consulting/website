"use client";

import { motion, MotionConfig } from "framer-motion";
import { ContactHero } from "@/components/contact/contact-hero";
import { ContactForm } from "@/components/contact/contact-form";
import { sceneStagger } from "@/lib/motion";

export function ContactView() {
  return (
    <MotionConfig reducedMotion="user">
      <motion.section
        variants={sceneStagger}
        initial="hidden"
        animate="visible"
        className="mx-auto grid max-w-6xl grid-cols-1 items-start gap-12 px-6 pt-36 pb-24 lg:grid-cols-2 lg:gap-16 lg:pt-44"
      >
        <ContactHero />
        <ContactForm />
      </motion.section>
    </MotionConfig>
  );
}
