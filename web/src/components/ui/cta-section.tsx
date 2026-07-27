import Image from "next/image";
import Link from "next/link";

export function CtaSection() {
  return (
    <section className="mx-auto max-w-8xl px-6 py-12 sm:px-12 lg:px-24">
      <div className="relative mx-auto flex w-full max-w-[1312px] items-center overflow-hidden rounded-2xl bg-[#1B46F4] sm:aspect-[1312/345]">
        {/* 3D logo artwork, bleeding off the top/right/bottom on the right side */}
        <Image
          src="/cta_logo_art.png"
          alt=""
          width={1670}
          height={942}
          priority
          className="pointer-events-none absolute top-[70%] left-[-10%] h-[180%] w-auto max-w-none -translate-y-1/2 select-none sm:left-0 md:left-[15%] lg:left-[20%]"
        />

        <div className="relative z-10 px-8 py-8 sm:px-14 sm:py-10">
          <div className="max-w-md">
            <h2 className="font-sans text-[clamp(1.625rem,1rem+2vw,2.625rem)] leading-[1.1] font-medium text-white">
              Have an idea? Let&apos;s make it real.
            </h2>
            <p className="mt-4 max-w-[280px] font-geist text-[clamp(0.875rem,0.8rem+0.25vw,1rem)] leading-relaxed font-medium text-white/90">
              Contact us and let&apos;s get started on your project in a
              matter of days.
            </p>
            <Link
              href="/contact"
              className="mt-6 inline-flex items-center gap-2 rounded-lg bg-yellow-400 px-5 py-3 font-geist text-[clamp(0.875rem,0.8rem+0.25vw,1rem)] font-semibold text-gray-900 transition duration-150 ease-out hover:bg-yellow-300 active:scale-[0.97]"
            >
              Start a Project
              <span aria-hidden="true">↗</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
