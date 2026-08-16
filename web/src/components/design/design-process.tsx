import Image from "next/image";
import { Reveal, RevealItem } from "@/components/ui/reveal";
import {
  CardIcon,
  ColorSwatchIcon,
  FileIcon,
  PenToolIcon,
  TrendUpIcon,
} from "@/components/design/design-icons";

// Figma: four 639×300 cards in a 2×2 grid, rounded-8, 32px padding, alternating
// white / brand blue. Inside each, a 57×64 icon and an Instrument Serif italic
// numeral 48/-2.4 sit on one row, then Figtree Medium 32/-1.28 at 93.72% over
// Geist 22/-0.66 at 50% ink.
//
// The artboard ships every card with placeholder copy ("Discover" × 4 and one
// repeated line); the steps below are the real process written to match.

export type ProcessCard = {
  number: string;
  title: string;
  body: string;
  tone: "light" | "blue";
  /** Optional card-specific icon. Falls back to the shared process icon. */
  iconSrc?: string;
  /** Vector icon for process cards that do not use an image asset. */
  icon?: "card" | "color-swatch" | "file" | "pen-tool";
};

const processIcons = {
  card: CardIcon,
  "color-swatch": ColorSwatchIcon,
  file: FileIcon,
  "pen-tool": PenToolIcon,
} as const;

const steps: ProcessCard[] = [
  {
    number: "01",
    title: "Discover",
    icon: "card",
    body: "We learn your business, your customers and the competitors you are up against.",
    tone: "light",
  },
  {
    number: "02",
    title: "Define",
    icon: "color-swatch",
    body: "We agree the direction — positioning, tone and the look the brand should own.",
    tone: "blue",
  },
  {
    number: "03",
    title: "Design",
    icon: "pen-tool",
    body: "We craft the identity and every asset that carries it, then refine it with you.",
    tone: "blue",
  },
  {
    number: "04",
    title: "Deliver",
    icon: "file",
    body: "We hand over guidelines and print-ready exports in SVG, PDF and PNG.",
    tone: "light",
  },
];

const tones = {
  light: {
    card: "border-[#E3E4E4] bg-white",
    icon: "text-[#1B46F4]",
    numeral: "text-[#111]",
    title: "text-[#111]",
    body: "text-[#111]/50",
  },
  blue: {
    card: "border-[#1B46F4] bg-[#1B46F4]",
    icon: "text-white",
    numeral: "text-white",
    title: "text-white",
    body: "text-[#F6F8FF]/80",
  },
} as const;

type ProcessCardsProps = {
  eyebrow: string;
  heading: string;
  description: string;
  steps: ProcessCard[];
  compact?: boolean;
};

export function ProcessCards({
  eyebrow,
  heading,
  description,
  steps,
  compact = false,
}: ProcessCardsProps) {
  return (
    <section className="mx-auto max-w-[1440px] px-6 py-12 sm:py-16 lg:px-16">
      <Reveal>
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="font-sans text-sm font-bold tracking-[0.1em] text-[#111]/45 uppercase">
              {eyebrow}
            </p>
            <h2 className="mt-3 max-w-[583px] font-sans text-[clamp(2rem,3.33vw,3rem)] leading-[1.05] font-medium tracking-[-0.05em] text-[#111]">
              {heading}
            </h2>
          </div>
          <p className="max-w-[449px] font-geist text-[clamp(1rem,1.25vw,1.125rem)] leading-relaxed tracking-[-0.03em] text-[#111]/50 lg:text-right">
            {description}
          </p>
        </div>
      </Reveal>

      {/* Mobile swipes the steps sideways instead of stacking four tall cards:
          80%-wide cards leave the next one peeking, and the gradient fades the
          right edge so the row reads as scrollable. Grid returns from sm up. */}
      <div className="relative">
        <Reveal
          stagger
          className="mt-10 -mx-6 flex snap-x snap-mandatory scroll-px-6 items-stretch gap-4 overflow-x-auto px-6 scrollbar-none sm:mx-0 sm:grid sm:grid-cols-1 sm:gap-8 sm:overflow-visible sm:px-0 lg:grid-cols-2 [&::-webkit-scrollbar]:hidden"
        >
          {steps.map((step) => {
            const t = tones[step.tone];
            const Icon = step.icon ? processIcons[step.icon] : TrendUpIcon;
            return (
              <RevealItem
                key={step.number}
                className="w-[80%] shrink-0 snap-start sm:w-auto sm:shrink"
              >
                <div
                  className={`flex h-full flex-col justify-between rounded-lg border ${
                    compact ? "gap-8 p-6 sm:gap-10" : "gap-10 p-8 sm:gap-16"
                  } ${t.card}`}
                >
                  <div className="flex items-start justify-between">
                    {step.iconSrc ? (
                      <Image
                        src={step.iconSrc}
                        alt=""
                        width={51}
                        height={51}
                        className={`${compact ? "h-12 w-[43px]" : "h-16 w-[57px]"} object-contain object-left ${
                          step.tone === "blue" ? "brightness-0 invert" : ""
                        }`}
                      />
                    ) : (
                      <Icon
                        className={`${compact ? "h-12 w-[43px]" : "h-16 w-[57px]"} ${t.icon}`}
                      />
                    )}
                    <span
                      className={`font-serif ${compact ? "text-4xl" : "text-5xl"} leading-none tracking-[-0.05em] italic ${t.numeral}`}
                    >
                      {step.number}
                    </span>
                  </div>
                  <div className="max-w-[373px]">
                    <h3
                      className={`font-sans ${compact ? "text-[clamp(1.35rem,1.8vw,1.65rem)]" : "text-[clamp(1.5rem,2.22vw,2rem)]"} leading-[0.937] font-medium tracking-[-0.04em] ${t.title}`}
                    >
                      {step.title}
                    </h3>
                    <p
                      className={`mt-3.5 font-geist ${compact ? "text-[clamp(0.95rem,1.2vw,1.1rem)]" : "text-[clamp(1rem,1.53vw,1.375rem)]"} leading-normal tracking-[-0.03em] ${t.body}`}
                    >
                      {step.body}
                    </p>
                  </div>
                </div>
              </RevealItem>
            );
          })}
        </Reveal>

        {/* Right-edge fade: the only static cue that the row keeps going. */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 -right-6 w-10 bg-linear-to-l from-white to-transparent sm:hidden"
        />
      </div>
    </section>
  );
}

export function DesignProcess() {
  return (
    <ProcessCards
      eyebrow="Our design process"
      heading="Handling your brand with care, every step of the way"
      description="At GACKS, we have a structured approach in order to provide you with the best quality work possible."
      steps={steps}
    />
  );
}
