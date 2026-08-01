import { Reveal, RevealItem } from "@/components/ui/reveal";
import { WipeButton } from "@/components/ui/wipe-button";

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
          <WipeButton
            href="/contact"
            wipeColor="#FFE733"
            wipeTextColor="#111111"
            className="mt-8 inline-flex rounded-lg bg-[#0A090B] px-6 py-3 font-geist text-sm font-semibold text-white"
          >
            Get in Touch
          </WipeButton>
        </RevealItem>
      </Reveal>
    </section>
  );
}
