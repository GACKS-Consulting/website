import Link from "next/link";
import { ImagePlaceholder } from "@/components/ui/image-placeholder";

export function CtaSection() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-12">
      <div className="relative overflow-hidden rounded-2xl bg-blue-600 px-8 py-14 sm:px-14">
        <div className="relative z-10 max-w-md">
          <h2 className="font-sans text-[48px] leading-tight font-medium text-white">
            Have an idea? Let&apos;s make it real.
          </h2>
          <p className="mt-4 max-w-xs font-geist text-[18px] font-medium text-blue-100">
            Contact us and let&apos;s get started on your project in a matter of
            days.
          </p>
          <Link
            href="/contact"
            className="mt-8 inline-flex items-center gap-2 rounded-lg bg-yellow-400 px-5 py-3 font-geist text-[18px] font-semibold text-gray-900 hover:bg-yellow-300"
          >
            Start a Project
            <span aria-hidden="true">↗</span>
          </Link>
        </div>

        <ImagePlaceholder
          label="Logo artwork"
          className="pointer-events-none absolute inset-y-0 right-0 hidden w-1/2 bg-transparent text-blue-200/50 lg:flex"
        />
      </div>
    </section>
  );
}
