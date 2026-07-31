"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, MotionConfig } from "framer-motion";
import { fadeUp, fadeUpStagger } from "@/lib/motion";

// The Figma hero is a 1440×900 frame. Everything below the fold-line — the
// abstract wave and the product-screen collage — is positioned in `vw` off the
// SAME anchor (the bottom of the hero), so the whole composition scales with
// the viewport exactly as it does on the 1440 artboard.
//
// Figma → vw conversions (÷ 1440):
//   wave        x -209  y 402  w 1858  h 1041
//   collage band                 h  299  (601 → 900, clipped by the hero)
//   incidents   x    0         w  213      dashboard x 212 y 601 w 876 h 493
//   trips       x 1088         w  266      servis    x 1335      w 105

export function HomeHero() {
  return (
    <section className="relative isolate overflow-hidden bg-white">
      {/* Abstract wave. Opaque by design — its top edge is the visible seam
          that sits just behind the hero buttons on the artboard. */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-[55vw] lg:hidden">
        <Image
          src="/home/hero-wave.png"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
      </div>
      <Image
        src="/home/hero-wave.png"
        alt=""
        width={1858}
        height={1041}
        priority
        sizes="130vw"
        className="pointer-events-none absolute bottom-[-37.7vw] left-[-14.5vw] -z-10 hidden w-[129vw] max-w-none select-none lg:block"
      />

      <MotionConfig reducedMotion="user">
        <motion.div
          variants={fadeUpStagger}
          initial="hidden"
          animate="visible"
          // 922 = the artboard's 874px text box plus the 24px gutters, so the
          // headline gets exactly the measure it has in Figma.
          className="mx-auto max-w-[922px] px-6 pt-28 text-center sm:pt-32 lg:pt-[9rem]"
        >
          <motion.h1
            variants={fadeUp}
            className="font-sans text-[clamp(2.5rem,5.83vw,5.25rem)] leading-[0.795] font-medium tracking-[-0.05em] text-[#111]"
          >
            Grow your <span className="text-[#1B46F4]">business</span> with
            {/* Block, not a natural wrap: the artboard's 874px text box breaks
                after "with", and that break has to survive every viewport. */}
            <span className="block font-serif font-normal italic tracking-normal">
              High Quality Software
            </span>
          </motion.h1>

          <motion.p
            variants={fadeUp}
            className="mx-auto mt-8 max-w-[822px] font-geist text-[clamp(1rem,1.25vw,1.125rem)] leading-relaxed tracking-[-0.01em] text-[#111]/50"
          >
            GACKS is a group of developers based in Mauritius dedicated to
            improving your business operations and help you scale to more
            customers with affordable software solutions.
          </motion.p>

          <motion.div
            variants={fadeUp}
            className="mt-8 flex flex-wrap items-center justify-center gap-[21px]"
          >
            <Link
              href="/contact"
              className="rounded-lg bg-[#1B46F4] px-6 py-2 font-geist text-base font-semibold tracking-[-0.05em] text-white transition duration-150 ease-out hover:bg-[#1739cc] active:scale-[0.97]"
            >
              Get in Touch
            </Link>
            <Link
              href="/portfolio"
              className="rounded-lg border-2 border-[#111] bg-white px-6 py-2 font-geist text-base font-semibold tracking-[-0.05em] text-[#111] transition duration-150 ease-out hover:bg-gray-50 active:scale-[0.97]"
            >
              View our works
            </Link>
          </motion.div>

          <motion.div
            variants={fadeUp}
            className="mt-14 flex flex-wrap items-center justify-center gap-x-8 gap-y-4"
          >
            <p className="font-sans text-xs font-bold tracking-[0.1em] text-[#111]/30 uppercase">
              Trusted by
            </p>
            <Image
              src="/computer_club_logo.svg"
              alt="Computer Club"
              width={63}
              height={68}
              className="h-[67px] w-auto opacity-25"
            />
            <Image
              src="/medally_logo.svg"
              alt="Medally"
              width={147}
              height={34}
              className="h-[31px] w-auto opacity-[0.37]"
            />
          </motion.div>
        </motion.div>

        {/* Product collage. Below lg it collapses to the single wide dashboard,
            still bleeding off the bottom edge. */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          className="relative mt-11 h-[46vw] overflow-hidden lg:h-[20.76vw]"
        >
          <div className="absolute inset-x-6 top-0 lg:hidden">
            <div className="overflow-hidden rounded-lg border border-[#e6e6e6] shadow-[0px_4.6px_18.4px_0px_rgba(0,0,0,0.05)]">
              <Image
                src="/home/hero-dashboard.png"
                alt="Fishly sales and customer dashboard built by GACKS"
                width={1919}
                height={1079}
                priority
                sizes="100vw"
                className="h-auto w-full"
              />
            </div>
          </div>

          <Image
            src="/home/hero-app-incidents.png"
            alt="Community incident-reporting app built by GACKS"
            width={213}
            height={313}
            sizes="15vw"
            className="absolute bottom-0 left-0 hidden w-[14.79vw] max-w-none lg:block"
          />

          <div className="absolute top-0 left-[14.72vw] hidden w-[60.83vw] overflow-hidden rounded-lg border-[1.15px] border-[#e6e6e6] shadow-[0px_4.6px_18.4px_0px_rgba(0,0,0,0.05)] lg:block">
            <Image
              src="/home/hero-dashboard.png"
              alt="Fishly sales and customer dashboard built by GACKS"
              width={1919}
              height={1079}
              priority
              sizes="61vw"
              className="h-auto w-full"
            />
          </div>

          <Image
            src="/home/hero-app-trips.png"
            alt="Tripally trip-planning app built by GACKS"
            width={266}
            height={313}
            sizes="19vw"
            className="absolute bottom-0 left-[75.56vw] hidden w-[18.47vw] max-w-none lg:block"
          />

          <Image
            src="/home/hero-app-servis.png"
            alt="Servis service-marketplace app built by GACKS"
            width={105}
            height={313}
            sizes="8vw"
            className="absolute bottom-0 left-[92.71vw] hidden w-[7.29vw] max-w-none lg:block"
          />
        </motion.div>
      </MotionConfig>
    </section>
  );
}
