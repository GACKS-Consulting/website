"use client";

import PixelBlast from "@/components/PixelBlast";

// The home hero's animated pixel field, lifted into a component so the blog
// index and every article can sit on the same background without re-deriving
// the mask geometry each time.
//
// Three layers, in paint order:
//   1. PixelBlast itself, masked so the field only lives in the side gutters.
//   2. An opaque white column down the middle, soft-edged, that keeps the
//      headline column pristine while the sides fade out naturally.
//   3. A bottom fade to white so the section dissolves into the page instead of
//      ending on a hard line of coloured squares.
//
// It is absolutely positioned and pointer-events-none, so the parent only needs
// `relative isolate overflow-hidden`.

const SIDE_MASK =
  "linear-gradient(to right, black 0%, black 24%, transparent 45%, transparent 55%, black 76%, black 100%)";

export function PixelBackdrop({
  /** Height of the bottom fade, as a share of the section. */
  fadeHeight = "38%",
  /** Width of the protected centre column. */
  centreWidth = "min(1120px,82vw)",
}: {
  fadeHeight?: string;
  centreWidth?: string;
} = {}) {
  return (
    <>
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10"
        style={{ WebkitMaskImage: SIDE_MASK, maskImage: SIDE_MASK }}
      >
        <PixelBlast
          variant="square"
          pixelSize={4}
          colors={["#1B46F4", "#FACC15", "#0A090B"]}
          patternScale={5}
          patternDensity={0.42}
          enableRipples={false}
          speed={0.5}
          transparent
          edgeFade={0.1}
          className="h-full w-full"
        />
      </div>

      <div
        aria-hidden
        className="pointer-events-none absolute inset-y-0 left-1/2 z-[-5] -translate-x-1/2"
        style={{
          width: centreWidth,
          background:
            "linear-gradient(to right, transparent 0%, white 12%, white 88%, transparent 100%)",
        }}
      />

      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 bg-gradient-to-b from-transparent to-white"
        style={{ height: fadeHeight }}
      />
    </>
  );
}
