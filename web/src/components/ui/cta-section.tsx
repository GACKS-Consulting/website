import Image from "next/image";
import Link from "next/link";

export function CtaSection() {
  return (
    <section className="mx-auto max-w-8xl px-6 py-12 sm:px-12 lg:px-24">
      <div className="relative overflow-hidden rounded-2xl bg-[#1B46F4]">
        {/* 3D logo artwork, bleeding off the top/right/bottom on the right side */}
        <Image
          src="/cta_logo_art.png"
          alt=""
          width={1670}
          height={942}
          priority
          className="pointer-events-none absolute top-[70%] left-[-10%] h-[180%] w-auto max-w-none -translate-y-1/2 select-none sm:left-0 md:left-[15%] lg:left-[20%]"
        />

        <div className="relative z-10 px-8 py-14 sm:px-14 sm:py-16">
          <div className="max-w-md">
            <h2 className="font-sans text-[clamp(1.875rem,1.1rem+2.4vw,3rem)] leading-[1.1] font-medium text-white">
              Have an idea? Let&apos;s make it real.
            </h2>
            <p className="mt-5 max-w-[280px] font-geist text-[clamp(0.9375rem,0.85rem+0.3vw,1.125rem)] leading-relaxed font-medium text-white/90">
              Contact us and let&apos;s get started on your project in a
              matter of days.
            </p>
            <Link
              href="/contact"
              className="mt-8 inline-flex items-center gap-2 rounded-lg bg-yellow-400 px-5 py-3 font-geist text-[clamp(0.9375rem,0.85rem+0.3vw,1.125rem)] font-semibold text-gray-900 hover:bg-yellow-300"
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
