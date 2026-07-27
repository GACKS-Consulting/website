"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { fadeUp, fadeUpStagger } from "@/lib/motion";
import { Reveal, RevealItem } from "@/components/ui/reveal";
import { ImagePlaceholder } from "@/components/ui/image-placeholder";
import { CtaSection } from "@/components/ui/cta-section";

const trustedByLogos = [
  { name: "Computer Club", src: "/computer_club_logo.svg", width: 63, height: 68 },
  { name: "Medally", src: "/medally_logo.svg", width: 147, height: 34 },
];

const productPreviews = ["App screenshot", "Dashboard screenshot", "App screenshot"];

const services = [
  {
    number: "01",
    title: "Website Development",
  },
  {
    number: "02",
    title: "Business Software",
  },
  {
    number: "03",
    title: "Mobile Applications",
  },
  {
    number: "04",
    title: "Design & Branding",
  },
];

export function HomeView() {
  return (
    <div>
      <section className="flex min-h-screen w-full flex-col items-center justify-center px-6 py-16 text-center">
        <motion.div
          className="mx-auto max-w-5xl"
          variants={fadeUpStagger}
          initial="hidden"
          animate="visible"
        >
          <motion.h1
            className="text-4xl font-semibold tracking-tight text-gray-900 sm:text-5xl"
            variants={fadeUp}
          >
            Grow your <span className="text-blue-600">business</span> with
          </motion.h1>
          <motion.div variants={fadeUp}>
            <p className="mt-1 font-serif text-4xl italic text-gray-900 sm:text-5xl">
              High Quality Software
            </p>

            <p className="mx-auto mt-6 max-w-2xl text-gray-500">
              GACKS is a group of developers based in Mauritius dedicated to
              improving your business operations and helping you scale to more
              customers with affordable software solutions.
            </p>
          </motion.div>

          <motion.div
            className="mt-8 flex flex-wrap items-center justify-center gap-4"
            variants={fadeUp}
          >
            <Link
              href="/contact"
              className="rounded-lg bg-blue-600 px-6 py-3 text-sm font-medium text-white transition duration-150 ease-out hover:bg-blue-700 active:scale-[0.97]"
            >
              Get in Touch
            </Link>
            <Link
              href="/portfolio"
              className="rounded-lg border border-gray-900 px-6 py-3 text-sm font-medium text-gray-900 transition duration-150 ease-out hover:bg-gray-50 active:scale-[0.97]"
            >
              View our works
            </Link>
          </motion.div>

          <motion.div
            className="mt-16 flex flex-wrap items-center justify-center gap-x-12 gap-y-6"
            variants={fadeUp}
          >
            <p className="text-xs font-medium tracking-wide text-gray-400 uppercase">
              Trusted by
            </p>
            <div className="flex flex-wrap items-center justify-center gap-12">
              {trustedByLogos.map((logo) => (
                <Image
                  key={logo.name}
                  src={logo.src}
                  alt={logo.name}
                  width={logo.width}
                  height={logo.height}
                  className="h-10 w-auto opacity-60"
                />
              ))}
            </div>
          </motion.div>
        </motion.div>
      </section>

      <section className="flex min-h-screen w-full items-center border-t border-gray-200 bg-white py-16">
        <div className="w-full">
          <div className="mx-auto max-w-6xl px-6">
            <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-medium tracking-wide text-gray-400 uppercase">
                Services
              </p>
              <h2 className="mt-2 text-3xl font-semibold text-gray-900 sm:text-4xl">
                Providing you with all
                <br />
                your digital needs
              </h2>
            </div>
            <p className="max-w-xs text-sm text-gray-500 sm:text-right">
              Our team contains a lot of experience people to bla bla bla bla
              do a lot of the the things you may need.
            </p>
          </div>
        </div>

        <div className="mx-auto mt-16 max-w-6xl border-t border-gray-200 px-6">
          <Reveal stagger className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
            {services.map((service, index) => (
              <RevealItem
                key={service.number}
                className={
                  index !== 0
                    ? "flex flex-col bg-[#FBFBFA] pt-6 lg:border-l lg:border-gray-200"
                    : "flex flex-col bg-[#FBFBFA] pt-6"
                }
              >
                <div className="px-6">
                  <p className="text-sm font-normal text-gray-400">
                    {service.number}
                  </p>
                  <h3 className="mt-3 text-xl font-semibold text-gray-900">
                    {service.title}
                  </h3>
                </div>

                <div className="relative mt-8 h-72 w-full overflow-hidden">
                  {service.number === "01" ? (
                    <>
                      <Image
                        src="/01_web_dev_1.svg"
                        alt="Website development preview"
                        width={265}
                        height={274}
                        className="absolute bottom-0 right-2 w-[70%] max-w-none rotate-3"
                      />
                      <Image
                        src="/01_web_dev_2.svg"
                        alt="Website development preview"
                        width={342}
                        height={264}
                        className="absolute bottom-0 left-2 w-[75%] max-w-none -rotate-3"
                      />
                    </>
                  ) : null}

                  {service.number === "02" ? (
                    <Image
                      src="/02_business_software.svg"
                      alt="Business software preview"
                      width={328}
                      height={268}
                      className="absolute bottom-0 left-1/2 w-[90%] max-w-none -translate-x-1/2"
                    />
                  ) : null}

                  {service.number === "03" ? (
                    <Image
                      src="/03_mobile_apps.svg"
                      alt="Mobile applications preview"
                      width={359}
                      height={336}
                      className="absolute bottom-0 left-1/2 w-[80%] max-w-none -translate-x-1/2"
                    />
                  ) : null}

                  {service.number === "04" ? (
                    <Image
                      src="/04_design_brand.svg"
                      alt="Design and branding preview"
                      width={289}
                      height={267}
                      className="absolute bottom-0 left-1/2 w-[85%] max-w-none -translate-x-1/2"
                    />
                  ) : null}
                </div>
              </RevealItem>
            ))}
          </Reveal>
          </div>
        </div>
      </section>

      <section className="flex min-h-screen w-full items-center py-16">
        <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 px-6 lg:grid-cols-2 lg:gap-16">
          <div>
            <p className="text-xs font-semibold tracking-wide text-gray-400 uppercase">
              Featured Product
            </p>
            <h2 className="mt-4 text-3xl font-semibold text-gray-900 sm:text-4xl">
              Digitize your business with a full stack solution
            </h2>
            <p className="mt-6 max-w-sm text-sm text-gray-500">
              This software provide you a website for your customers which
              fully connects to your Backoffice for you to work
            </p>
            <Link
              href="/products"
              className="mt-8 inline-flex items-center gap-2 rounded-lg bg-gray-900 px-5 py-3 text-sm font-medium text-white transition duration-150 ease-out hover:bg-gray-700 active:scale-[0.97]"
            >
              View Product
              <span aria-hidden="true">↗</span>
            </Link>
          </div>

          <ImagePlaceholder
            label="Featured product screenshot"
            className="aspect-[4/3] w-full bg-[#ECECEC]"
          />
        </div>
      </section>

      <CtaSection />
    </div>
  );
}
