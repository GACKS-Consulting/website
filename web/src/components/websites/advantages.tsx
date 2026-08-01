import Image from "next/image";
import { Reveal, RevealItem } from "@/components/ui/reveal";

// 2×2 grid of 644×353 cards on the 1440 artboard, checkerboarded white / brand
// blue. Card geometry straight off the artboard: 40px gutters, the icon chip at
// (40, 51) sized 99×91 r23, the numeral pinned top-31 right-40, the title 44px
// under the chip and the body 20px under the title.

type Advantage = {
  number: string;
  title: string;
  body: string;
  tone: "light" | "blue";
  icon: { src: string; width: number; height: number };
  /** Body text box width on the artboard — it drives where the copy wraps. */
  bodyWidth: string;
};

const advantages: Advantage[] = [
  {
    number: "01",
    title: "SEO Optimized",
    body: "Clean structure, fast load times and proper metadata from day one.",
    tone: "light",
    icon: { src: "/websites/icon-seo.svg", width: 35, height: 43 },
    bodyWidth: "max-w-[391px]",
  },
  {
    number: "02",
    title: "Fast & Responsive",
    body: "Every site loads instantly and adapts to any screen size.",
    tone: "blue",
    icon: { src: "/websites/icon-responsive.svg", width: 48, height: 36 },
    bodyWidth: "max-w-[357px]",
  },
  {
    number: "03",
    title: "Modern Design",
    body: "A clean, innovative look tailored to your brand - never generic.",
    tone: "blue",
    icon: { src: "/websites/icon-design.svg", width: 48, height: 48 },
    bodyWidth: "max-w-[391px]",
  },
  {
    number: "04",
    title: "Premium Build",
    body: "Hand-coded and hosted with care - no page builders, no shortcuts.",
    tone: "light",
    icon: { src: "/websites/icon-build.svg", width: 51, height: 51 },
    bodyWidth: "max-w-[391px]",
  },
];

const tones = {
  light: {
    card: "border-black bg-white",
    chip: "bg-[#91A6F9]/[0.26]",
    number: "text-[#525252]/[0.14]",
    title: "text-[#111]",
    body: "text-[#111]/50",
  },
  blue: {
    card: "border-white bg-[#1B46F4]",
    chip: "bg-white",
    number: "text-white",
    title: "text-white",
    body: "text-white",
  },
} as const;

export function Advantages() {
  return (
    <section className="bg-white py-12 sm:py-16">
      <div className="mx-auto max-w-[1440px] px-6 lg:px-16">
        <Reveal>
          <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="font-sans text-sm font-bold tracking-[0.1em] text-[#111]/45 uppercase">
                Advantages
              </p>
              <h2 className="mt-3 max-w-[583px] font-sans text-[clamp(2rem,3.33vw,3rem)] leading-[1.354] font-medium tracking-[-0.05em] text-[#111]">
                Why Businesses choose{" "}
                <span className="block font-semibold text-[#1B46F4] italic">
                  GACKS
                </span>
              </h2>
            </div>
            <p className="max-w-[447px] font-geist text-[clamp(1rem,1.53vw,1.375rem)] leading-[1.7] tracking-[-0.03em] text-[#111]/50">
              Four things every website we ship has{" "}
              {/* The artboard breaks here rather than after "in". */}
              <span className="lg:block">
                in common, no matter the size of the project.
              </span>
            </p>
          </div>
        </Reveal>

        <Reveal
          stagger
          className="mt-10 grid grid-cols-1 gap-x-[38px] gap-y-[44px] lg:grid-cols-2"
        >
          {advantages.map((advantage) => {
            const tone = tones[advantage.tone];

            return (
              <RevealItem
                key={advantage.number}
                className={`relative min-h-[353px] overflow-hidden rounded-lg border px-10 pt-[51px] pb-10 ${tone.card}`}
              >
                <span
                  aria-hidden
                  className={`absolute top-[31px] right-10 font-serif text-[clamp(4rem,7.64vw,6.875rem)] leading-[1.073] tracking-[-0.05em] italic ${tone.number}`}
                >
                  {advantage.number}
                </span>

                <div
                  className={`flex h-[91px] w-[99px] items-center justify-center rounded-[23px] ${tone.chip}`}
                >
                  <Image
                    src={advantage.icon.src}
                    alt=""
                    width={advantage.icon.width}
                    height={advantage.icon.height}
                    className="max-w-none"
                  />
                </div>

                <h3
                  className={`mt-11 font-sans text-[clamp(1.5rem,2.22vw,2rem)] leading-[0.937] font-medium tracking-[-0.04em] ${tone.title}`}
                >
                  {advantage.title}
                </h3>
                <p
                  className={`mt-5 ${advantage.bodyWidth} font-geist text-[clamp(1rem,1.53vw,1.375rem)] leading-[1.7] tracking-[-0.03em] ${tone.body}`}
                >
                  {advantage.body}
                </p>
              </RevealItem>
            );
          })}
        </Reveal>
      </div>
    </section>
  );
}
