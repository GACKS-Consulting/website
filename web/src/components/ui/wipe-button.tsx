"use client";

import type { MouseEventHandler, ReactNode } from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";

const MotionLink = motion.create(Link);

type WipeButtonProps = {
  children: ReactNode;
  className?: string;
  contentClassName?: string;
  href?: string;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
  onClick?: MouseEventHandler<HTMLButtonElement>;
  wipeColor: string;
  wipeTextColor: string;
};

export function WipeArrow() {
  return (
    <motion.span
      aria-hidden="true"
      variants={{
        rest: { x: 0, y: 0 },
        hover: { x: 3, y: -3 },
      }}
      transition={{ type: "spring", stiffness: 420, damping: 24 }}
      className="inline-flex"
    >
      <svg
        viewBox="0 0 20 20"
        fill="none"
        className="size-[1em]"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M5 15 15 5" />
        <path d="M7.5 5H15v7.5" />
      </svg>
    </motion.span>
  );
}

export function WipeButton({
  children,
  className = "",
  contentClassName = "gap-2.5",
  href,
  type = "button",
  disabled = false,
  onClick,
  wipeColor,
  wipeTextColor,
}: WipeButtonProps) {
  const reduceMotion = useReducedMotion();
  const motionProps = {
    initial: "rest",
    animate: "rest",
    whileHover: disabled ? undefined : "hover",
    whileFocus: disabled ? undefined : "hover",
    whileTap: disabled ? undefined : { scale: 0.97 },
  } as const;

  const content = (
    <>
      <span
        className={`relative z-10 inline-flex w-full items-center justify-center ${contentClassName}`}
      >
        {children}
      </span>
      <motion.span
        aria-hidden="true"
        variants={{
          rest: {
            clipPath: "polygon(-30% 0%, 0% 0%, -20% 100%, -50% 100%)",
          },
          hover: {
            clipPath: "polygon(0% 0%, 120% 0%, 100% 100%, 0% 100%)",
          },
        }}
        transition={{
          duration: reduceMotion ? 0 : 0.34,
          ease: [0.22, 1, 0.36, 1],
        }}
        className={`pointer-events-none absolute -inset-px z-20 inline-flex items-center justify-center ${contentClassName}`}
        style={{ backgroundColor: wipeColor, color: wipeTextColor }}
      >
        {children}
      </motion.span>
    </>
  );

  // The UA focus ring is a blue `auto` outline that clashes with the wipe, and
  // it reads as a hover artifact because whileFocus plays the same wipe. Swap it
  // for an on-brand ring that only shows for keyboard focus.
  const sharedClassName = `relative isolate overflow-hidden focus:outline-none focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-offset-2 focus-visible:outline-[#111111] ${className}`;

  if (href) {
    const isExternal = /^https?:\/\//.test(href);

    return (
      <MotionLink
        href={href}
        target={isExternal ? "_blank" : undefined}
        rel={isExternal ? "noopener noreferrer" : undefined}
        {...motionProps}
        className={sharedClassName}
      >
        {content}
      </MotionLink>
    );
  }

  return (
    <motion.button
      type={type}
      disabled={disabled}
      onClick={onClick}
      {...motionProps}
      className={sharedClassName}
    >
      {content}
    </motion.button>
  );
}
