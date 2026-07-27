import Link from "next/link";
import { Reveal, RevealItem } from "@/components/ui/reveal";

export function WorkWithUs() {
  return (
    <section className="mx-auto max-w-3xl px-6 py-24 text-center sm:py-28">
      <Reveal stagger>
        <RevealItem>
          <h2 className="font-sans text-[clamp(2rem,4vw,3rem)] leading-[1.05] font-medium tracking-[-0.03em] text-[#111]">
            Want to work with us?
          </h2>
        </RevealItem>
        <RevealItem>
          <p className="mx-auto mt-4 max-w-md font-geist text-lg text-[#111]/50">
            Fill out our form and we&apos;ll get back to you as soon as possible.
          </p>
        </RevealItem>
        <RevealItem>
          <Link
            href="/contact"
            className="mt-8 inline-flex items-center justify-center rounded-lg bg-[#0A090B] px-6 py-3 font-geist text-sm font-semibold text-white transition duration-150 ease-out hover:bg-[#22252b] active:scale-[0.97]"
          >
            Get in Touch
          </Link>
        </RevealItem>
      </Reveal>
    </section>
  );
}
