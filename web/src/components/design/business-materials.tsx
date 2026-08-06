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
// Below lg the same thing happens, just in a portrait box: the copy still sits
// centred *over* the collage and the three pieces keep the desktop arrangement
// (cards top-left, receipt right, quotation bottom-left), each anchored to the
// edge Figma clipped it against so they bleed off the frame the same way. Only
// the box ratio and the percentages change — one set of images, positioned
// twice — so mobile reads as the same design rather than a separate one.
//
// A phone has none of the 1440 box's side margins, so there the copy lands on
// top of the artwork instead of beside it. The scrim below keeps it legible:
// white at the centre fading to transparent at the edges, so the collage still
// shows through around the text. Same trick as the home hero's centre layer.

const pills = [
  { label: "Business Cards", Icon: CardIcon },
  { label: "Email Signatures", Icon: EmailIcon },
  { label: "Quotes & Invoices", Icon: ReceiptIcon },
];

// The unprefixed classes place the piece on the portrait mobile box; the `lg:`
// ones move it onto the 1440×720 desktop box. Anything the mobile side anchors
// that desktop doesn't (a `right`/`bottom` edge) has to be reset with `-auto`,
// or both edges would apply at lg and stretch the image.
const collateral = [
  {
    src: "/design/biz-cards.png",
    alt: "Branded business cards for Piko",
    width: 743,
    height: 711,
    className: "top-0 left-0 w-[52%] lg:top-0 lg:left-0 lg:w-[25.8%]",
    sizes: "(min-width: 1024px) 26vw, 52vw",
  },
  {
    src: "/design/biz-receipt.png",
    alt: "Printed restaurant receipt branded for Lamer Table",
    width: 1038,
    height: 1351,
    // Clipped on its right edge, so `right-0` reproduces the desktop bleed.
    className:
      "top-[6%] right-0 w-[42%] lg:top-[6.29%] lg:right-auto lg:left-[63.96%] lg:w-[36.04%]",
    sizes: "(min-width: 1024px) 36vw, 42vw",
  },
  {
    src: "/design/biz-quotation.png",
    alt: "Branded property quotation document for Moriva",
    width: 870,
    height: 995,
    className:
      "bottom-0 left-0 w-[47%] lg:top-[30.54%] lg:bottom-auto lg:left-0 lg:w-[30.21%]",
    sizes: "(min-width: 1024px) 31vw, 50vw",
  },
];

export function BusinessMaterials() {
  return (
    <section
      id="business-materials"
      className="scroll-mt-24 overflow-hidden bg-white py-12 sm:py-16"
    >
      {/* The box ends where the last piece ends. Any slack below the bottom
          piece reads as extra section padding, which made the gap down to the
          next section visibly deeper than the one above it. */}
      <div className="relative mx-auto aspect-[13/20] max-w-[1440px] sm:aspect-[5/6] lg:aspect-[1440/720]">
        {collateral.map((item) => (
          <Image
            key={item.src}
            src={item.src}
            alt={item.alt}
            width={item.width}
            height={item.height}
            sizes={item.sizes}
            className={`pointer-events-none absolute max-w-none select-none ${item.className}`}
          />
        ))}

        {/* The portrait box is sized so the pieces land in the bands above and
            below the copy rather than under it, but the copy's height moves
            with the font and the wrap. This scrim is the safety margin for
            that: a soft white haze confined to the text band, strong enough to
            hold a line that drifts onto artwork, weak enough to leave the
            collage at full strength everywhere else. */}
        {/* Spans the whole box on purpose. Clipping it to the text band instead
            leaves the ellipse still partly opaque where the rectangle ends,
            which draws a hard seam across whatever art it crosses; sized to
            reach zero at the box's own edges, there is nothing to seam. */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 z-[5] lg:hidden"
          style={{
            background:
              "radial-gradient(52% 32% at 50% 49%, rgba(255,255,255,0.92) 0%, rgba(255,255,255,0.8) 45%, rgba(255,255,255,0.5) 72%, rgba(255,255,255,0) 100%)",
          }}
        />

        <Reveal className="absolute inset-x-0 top-1/2 z-10 -translate-y-1/2 px-6 text-center lg:top-[17.9%] lg:translate-y-0 lg:px-16">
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
      </div>
    </section>
  );
}
