"use client";

import type { ReactNode } from "react";
import { MotionConfig, motion, type Variants } from "framer-motion";

// Scroll reveals for v2 pages: a short fade and 16px rise as content enters
// the viewport, once. One easing curve (matches --ease-out). With reduced
// motion on, MotionConfig drops the movement and keeps the fade.

const ease = [0.22, 1, 0.36, 1] as const;

const item: Variants = {
  hidden: { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease } },
};

const group: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.06, delayChildren: 0.04 } },
};

const viewport = { once: true, margin: "0px 0px -12% 0px" } as const;

const tags = {
  div: motion.div,
  ul: motion.ul,
  ol: motion.ol,
  li: motion.li,
  article: motion.article,
  dl: motion.dl,
} as const;

type Tag = keyof typeof tags;

/** A single block that fades and rises in when scrolled into view. */
export function Reveal({
  children,
  className,
  as = "div",
}: {
  children: ReactNode;
  className?: string;
  as?: Tag;
}) {
  const Component = tags[as];
  return (
    <MotionConfig reducedMotion="user">
      <Component className={className} variants={item} initial="hidden" whileInView="visible" viewport={viewport}>
        {children}
      </Component>
    </MotionConfig>
  );
}

/** A container whose direct <RevealItem> children enter one after another. */
export function RevealGroup({
  children,
  className,
  as = "div",
}: {
  children: ReactNode;
  className?: string;
  as?: Tag;
}) {
  const Component = tags[as];
  return (
    <MotionConfig reducedMotion="user">
      <Component className={className} variants={group} initial="hidden" whileInView="visible" viewport={viewport}>
        {children}
      </Component>
    </MotionConfig>
  );
}

export function RevealItem({
  children,
  className,
  as = "div",
}: {
  children: ReactNode;
  className?: string;
  as?: Tag;
}) {
  const Component = tags[as];
  return (
    <Component className={className} variants={item}>
      {children}
    </Component>
  );
}
