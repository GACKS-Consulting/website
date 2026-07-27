"use client";

import type { ReactNode } from "react";
import { motion, MotionConfig } from "framer-motion";
import { fadeUp, fadeUpStagger } from "@/lib/motion";

type RevealProps = {
  children: ReactNode;
  className?: string;
  /** When true, cascade direct motion children (each needs variants={fadeUp}). */
  stagger?: boolean;
};

export function Reveal({ children, className, stagger = false }: RevealProps) {
  return (
    <MotionConfig reducedMotion="user">
      <motion.div
        className={className}
        variants={stagger ? fadeUpStagger : fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-80px" }}
      >
        {children}
      </motion.div>
    </MotionConfig>
  );
}

/** A single staggered item — use as a direct child of <Reveal stagger>. */
export function RevealItem({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <motion.div className={className} variants={fadeUp}>
      {children}
    </motion.div>
  );
}
