import Image from "next/image";
import { Reveal } from "@/components/ui/reveal";
import { FeaturePills } from "@/components/design/feature-pills";
import {
  CardIcon,
  EmailIcon,
  ReceiptIcon,
} from "@/components/design/design-icons";

// On the artboard this section is a 1440×720 box (y2862–3582) with the copy
// centred and three pieces of collateral scattered behind it. Every value below
// is that box in percentages, so the collage scales as one.
//
// Each export is a 2× node render that Figma already clipped at the artboard
// edge, so the width to use is the export's own (px ÷ 2 ÷ 1440) and it anchors
// to the edge it was clipped against — not the un-clipped node width:
//
//   biz-cards      743px → 371.5  clipped left   →  left 0       top  0.00%  w 25.80%
//   biz-receipt   1038px → 519    clipped right  →  left 63.96%  top  6.29%  w 36.04%
//   biz-quotation  870px → 435    clipped left   →  left 0       top 30.54%  w 30.21%
//
// Below lg the box drops its aspect ratio, the scattered layer is dropped and
// the same three images fall into a plain row under the copy.

const pills = [
  { label: "Business Cards", Icon: CardIcon },
  { label: "Email Signatures", Icon: EmailIcon },
  { label: "Quotes & Invoices", Icon: ReceiptIcon },
];

const collateral = [
  {
    src: "/design/biz-cards.png",
    alt: "Branded business cards for Piko",
    width: 743,
    height: 711,
    className: "top-0 left-0 w-[25.8%]",
  },
  {
    src: "/design/biz-receipt.png",
    alt: "Printed restaurant receipt branded for Lamer Table",
    width: 1038,
    height: 1351,
    className: "top-[6.29%] left-[63.96%] w-[36.04%]",
  },
  {
    src: "/design/biz-quotation.png",
    alt: "Branded property quotation document for Moriva",
    width: 870,
    height: 995,
    className: "top-[30.54%] left-0 w-[30.21%]",
  },
];

export function BusinessMaterials() {
  return (
    <section
      id="business-materials"
      className="scroll-mt-24 overflow-hidden bg-white py-12 sm:py-16"
    >
      <div className="relative mx-auto max-w-[1440px] lg:aspect-[1440/720]">
        {collateral.map((item) => (
          <Image
            key={item.src}
            src={item.src}
            alt=""
            aria-hidden
            width={item.width}
            height={item.height}
            sizes="(max-width: 1024px) 1px, 36vw"
            className={`pointer-events-none absolute hidden max-w-none select-none lg:block ${item.className}`}
          />
        ))}

        <Reveal className="relative z-10 px-6 text-center lg:absolute lg:inset-x-0 lg:top-[17.9%] lg:px-16">
          <p className="font-sans text-xs font-bold tracking-[0.16em] text-[#111]/45 uppercase">
            Business materials
          </p>
          <h2 className="mx-auto mt-3 max-w-[760px] font-sans text-[clamp(2rem,4vw,3rem)] leading-[1.1] font-medium tracking-[-0.03em] text-[#111]">
            Consistent &amp; Professional Documents
          </h2>
          <p className="mx-auto mt-4 max-w-[620px] font-geist text-[clamp(1rem,1.25vw,1.125rem)] leading-relaxed tracking-[-0.02em] text-[#111]/50">
            A strong core brand identity gives you business recognition, trust
            and familiarity across every customer interaction.
          </p>
          <div className="mt-8">
            <FeaturePills pills={pills} />
          </div>
        </Reveal>

        <div className="mt-10 grid grid-cols-3 items-center gap-4 px-6 lg:hidden">
          {collateral.map((item) => (
            <Image
              key={item.src}
              src={item.src}
              alt={item.alt}
              width={item.width}
              height={item.height}
              sizes="30vw"
              className="w-full"
            />
          ))}
        </div>
      </div>
    </section>
  );
}
