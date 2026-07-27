import { Reveal } from "@/components/ui/reveal";

export function Philosophy() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-8">
      <Reveal className="rounded-2xl bg-[#0A090B] px-8 py-16 text-center sm:px-16 sm:py-24">
        <p className="font-sans text-xs font-bold tracking-[0.16em] text-white/50 uppercase">
          Our philosophy
        </p>
        <p className="mx-auto mt-6 max-w-4xl font-sans text-[clamp(1.5rem,3vw,2.5rem)] leading-[1.15] font-medium tracking-[-0.02em] text-[#F6F8FF]">
          Great software isn&apos;t just built, it&apos;s crafted. We sweat the
          details others skip, because the gap between good and unforgettable
          lives in the things you almost don&apos;t notice.
        </p>
      </Reveal>
    </section>
  );
}
