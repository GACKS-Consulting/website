import type { ReactNode } from "react";
import { ColorSwatchIcon } from "@/components/design/design-icons";

// App-icon style tiles set inline in the hero headline, one per discipline.
// Each takes one of the three brand colours, which is also the palette the
// WebThreads field behind them runs on — the headline and the background end up
// reading as the same system rather than two decorations.
//
// Sized in `em` throughout so they track the headline's clamp() font size
// instead of needing their own breakpoints.
//
// ColorSwatchIcon comes from the Figma-generated set; the monitor and code
// glyphs are drawn here to the same spec (18×18 box, 1.5 stroke, round joins,
// currentColor) because design-icons.tsx is regenerated from Figma and is not a
// place to hand-add paths.

type IconProps = { className?: string };

function MonitorIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 18 18" fill="none" className={className} aria-hidden>
      <path
        d="M2.25 4.5a1.5 1.5 0 0 1 1.5-1.5h10.5a1.5 1.5 0 0 1 1.5 1.5v6a1.5 1.5 0 0 1-1.5 1.5H3.75a1.5 1.5 0 0 1-1.5-1.5v-6ZM6.75 15h4.5M9 12v3"
        stroke="currentColor"
        strokeWidth={1.5}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function CodeIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 18 18" fill="none" className={className} aria-hidden>
      <path
        d="M6 6 3 9l3 3m6-6 3 3-3 3M10.5 4.5l-3 9"
        stroke="currentColor"
        strokeWidth={1.5}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

const tones = {
  brand: "bg-[#1B46F4] text-white",
  website: "bg-[#FACC15] text-[#0A090B]",
  software: "bg-[#0A090B] text-white",
} as const;

export type BadgeKind = keyof typeof tones;

const icons: Record<BadgeKind, ReactNode> = {
  brand: <ColorSwatchIcon className="size-[58%]" />,
  website: <MonitorIcon className="size-[60%]" />,
  software: <CodeIcon className="size-[60%]" />,
};

/**
 * Resting tilt per tile. Deliberately uneven — three identical angles read as a
 * mistake, while a slight scatter reads as intent. Applied by the entrance
 * spring's target (see `badgePop`), so there is no nested transform to fight.
 */
export const badgeTilt: Record<BadgeKind, number> = {
  brand: -7,
  website: 6,
  software: -5,
};

export function HeroBadge({ kind }: { kind: BadgeKind }) {
  return (
    <span
      aria-hidden
      className={`inline-flex size-[0.84em] shrink-0 translate-y-[0.02em] items-center justify-center rounded-[0.22em] align-middle shadow-[0_2px_7px_rgba(17,17,17,0.24)] ${tones[kind]}`}
    >
      {icons[kind]}
    </span>
  );
}
