"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, MotionConfig } from "framer-motion";
import { fadeUp, fadeUpStagger } from "@/lib/motion";

export function SoftwareHero() {
  return (
    <section className="relative overflow-hidden bg-white pt-36 sm:pt-40">
      <MotionConfig reducedMotion="user">
        <motion.div
          variants={fadeUpStagger}
          initial="hidden"
          animate="visible"
          className="mx-auto max-w-4xl px-6 text-center"
        >
          <motion.h1
            variants={fadeUp}
            className="font-sans text-[clamp(2.75rem,6vw,5.25rem)] leading-[1.02] font-medium tracking-[-0.03em] text-[#111]"
          >
            Software built for{" "}
            <span className="text-[#1B46F4]">every</span>{" "}
            <span className="font-serif italic">industry.</span>
          </motion.h1>

          <motion.p
            variants={fadeUp}
            className="mx-auto mt-6 max-w-xl font-geist text-lg leading-relaxed text-[#111]/50"
          >
            GACKS is a team of designers and developers dedicated to making
            custom software that fits your business, whatever industry
            you&apos;re in.
          </motion.p>

          <motion.div
            variants={fadeUp}
            className="mt-8 flex flex-wrap items-center justify-center gap-4"
          >
            <Link
              href="/contact"
              className="rounded-lg bg-[#111] px-6 py-3 font-geist text-sm font-semibold tracking-[-0.01em] text-white transition duration-150 ease-out hover:bg-gray-800 active:scale-[0.97]"
            >
              Get in Touch
            </Link>
            <Link
              href="/portfolio"
              className="rounded-lg border-2 border-[#111] px-6 py-3 font-geist text-sm font-semibold tracking-[-0.01em] text-[#111] transition duration-150 ease-out hover:bg-gray-50 active:scale-[0.97]"
            >
              View our works
            </Link>
          </motion.div>
        </motion.div>

        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          className="mt-8 w-full"
        >
          {/* Small screens: a single framed product screen. */}
          <div className="mx-auto max-w-2xl px-6 lg:hidden">
            <div className="relative aspect-video w-full overflow-hidden rounded-xl border border-gray-200 shadow-[0px_12px_34px_-16px_rgba(0,0,0,0.3)]">
              <Image
                src="/software/closer-wide.png"
                alt="Create purchase order screen in the GACKS platform"
                fill
                priority
                sizes="100vw"
                className="object-cover object-top"
              />
            </div>
          </div>

          {/* Large screens: full-bleed collage of three overlapping product
              screens fanned around a straight, front-and-center screen —
              matching the Gacks Branding Figma hero. */}
          <div className="relative hidden h-[36vw] w-full lg:block">
            {/* Left — seed-buying app (exported already tilted counter-clockwise),
                bleeding off the left edge. */}
            <div className="absolute top-[6%] left-[-9%] z-10 w-[46%] drop-shadow-[0px_18px_40px_rgba(0,0,0,0.16)]">
              <Image
                src="/software/hero-screen-app.png"
                alt="Seed-buying app built by GACKS"
                width={614}
                height={501}
                sizes="45vw"
                className="h-auto w-full"
              />
            </div>

            {/* Right — analytics dashboard, tilted +15° and bleeding off the
                right edge. */}
            <div className="absolute top-[22%] left-[66%] z-10 w-[48%] rotate-15 overflow-hidden rounded-xl border border-gray-200 shadow-[0px_16px_40px_-16px_rgba(0,0,0,0.28)]">
              <Image
                src="/software/hero-dashboard.png"
                alt="Sales and customer analytics dashboard"
                width={1919}
                height={1079}
                sizes="52vw"
                className="h-auto w-full"
              />
            </div>

            {/* Center — purchase-order screen, straight, front and largest;
                bleeds off the bottom edge. */}
            <div className="absolute top-[24%] left-1/2 z-20 w-[56%] -translate-x-1/2 overflow-hidden rounded-xl border border-gray-800 shadow-[0px_26px_56px_-20px_rgba(0,0,0,0.5)]">
              <Image
                src="/software/closer-wide.png"
                alt="Create purchase order screen in the GACKS platform"
                width={1906}
                height={1079}
                priority
                sizes="56vw"
                className="h-auto w-full"
              />
            </div>
          </div>
        </motion.div>
      </MotionConfig>
    </section>
  );
}
