import Link from "next/link";
import { ImagePlaceholder } from "@/components/ui/image-placeholder";

const trustedByLogos = ["Computer Club", "Medally"];

const productPreviews = ["App screenshot", "Dashboard screenshot", "App screenshot"];

export function HomeView() {
  return (
    <div>
      <section className="mx-auto max-w-5xl px-6 pt-20 pb-6 text-center">
        <h1 className="text-4xl font-semibold tracking-tight text-gray-900 sm:text-5xl">
          Grow your <span className="text-blue-600">business</span> with
        </h1>
        <p className="mt-1 font-serif text-4xl italic text-gray-900 sm:text-5xl">
          High Quality Software
        </p>

        <p className="mx-auto mt-6 max-w-2xl text-gray-500">
          GACKS is a group of developers based in Mauritius dedicated to
          improving your business operations and helping you scale to more
          customers with affordable software solutions.
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <Link
            href="/contact"
            className="rounded-lg bg-blue-600 px-6 py-3 text-sm font-medium text-white hover:bg-blue-700"
          >
            Get in Touch
          </Link>
          <Link
            href="/portfolio"
            className="rounded-lg border border-gray-900 px-6 py-3 text-sm font-medium text-gray-900 hover:bg-gray-50"
          >
            View our works
          </Link>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-6 py-12">
        <p className="text-center text-xs font-medium tracking-wide text-gray-400 uppercase">
          Trusted by
        </p>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-10">
          {trustedByLogos.map((name) => (
            <ImagePlaceholder key={name} label={name} className="h-10 w-36" />
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 pb-20">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
          {productPreviews.map((label, index) => (
            <ImagePlaceholder
              key={`${label}-${index}`}
              label={label}
              className="aspect-video w-full sm:aspect-[3/4]"
            />
          ))}
        </div>
      </section>
    </div>
  );
}
