import Image from "next/image";
import { Reveal } from "@/components/ui/reveal";
import { FeaturePills } from "@/components/design/feature-pills";
import {
  ColorSwatchIcon,
  FileIcon,
  PenToolIcon,
  TypeIcon,
} from "@/components/design/design-icons";

const pills = [
  { label: "Logo & Wordmark", Icon: PenToolIcon },
  { label: "Brand Colours", Icon: ColorSwatchIcon },
  { label: "Typography System", Icon: TypeIcon },
  { label: "Branding Guidelines", Icon: FileIcon },
];

export function BrandIdentity() {
  return (
    <section id="branding" className="scroll-mt-24 bg-white py-12 sm:py-16">
      <Reveal className="mx-auto max-w-[1440px] px-6 text-center lg:px-16">
        <p className="font-sans text-xs font-bold tracking-[0.16em] text-[#111]/45 uppercase">
          Brand identity
        </p>
        <h2 className="mx-auto mt-3 max-w-[900px] font-sans text-[clamp(2rem,4vw,3rem)] leading-[1.1] font-medium tracking-[-0.03em] text-[#111]">
          Building your foundation first
        </h2>
        <p className="mx-auto mt-4 max-w-[880px] font-geist text-[clamp(1rem,1.25vw,1.125rem)] leading-relaxed tracking-[-0.02em] text-[#111]/50">
          A strong core brand identity gives you business recognition, trust and
          familiarity across every customer interaction.
        </p>
        <div className="mt-8">
          <FeaturePills pills={pills} />
        </div>
      </Reveal>

      {/* image 103 — full-bleed 1440×756 flatlay of a finished identity kit */}
      <Reveal className="mt-10 sm:mt-14">
        <Image
          src="/design/brand-identity-flatlay.png"
          alt="Printed brand guidelines, logo sketches, colour swatches and typography sheets laid out on a desk"
          width={2880}
          height={1512}
          sizes="100vw"
          className="w-full select-none"
        />
      </Reveal>
    </section>
  );
}
