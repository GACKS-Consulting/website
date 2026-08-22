"use client";

import type { ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { easeOut } from "@/lib/motion";

type ProposalRevealProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
};

export function ProposalReveal({
  children,
  className = "",
  delay = 0,
}: ProposalRevealProps) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      initial={reduceMotion ? false : { opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12, margin: "0px 0px -64px" }}
      transition={{ duration: reduceMotion ? 0 : 0.72, delay, ease: easeOut }}
      className={`proposal-reveal ${className}`}
    >
      {children}
    </motion.div>
  );
}
