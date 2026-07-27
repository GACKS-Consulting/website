import { Reveal, RevealItem } from "@/components/ui/reveal";

const columns = [
  {
    title: "Map your process",
    body: "We start from how your business already works — the steps, the people and the edge cases — not a template.",
  },
  {
    title: "Design around it",
    body: "We shape the data model, interfaces and automations to fit your operation, so the software feels obvious to use.",
  },
  {
    title: "Build & refine",
    body: "We ship in short cycles and adjust with you, so what launches is what your team actually needs day to day.",
  },
];

export function HowWeAdapt() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-12 sm:py-16">
      <Reveal className="text-center">
        <p className="font-sans text-xs font-bold tracking-[0.16em] text-[#111]/45 uppercase">
          How we adapt
        </p>
        <h2 className="mt-4 font-sans text-[clamp(2rem,4vw,3rem)] leading-[1.1] font-medium tracking-[-0.03em] text-[#111]">
          One team, <span className="text-[#1B46F4]">Custom services</span>
        </h2>
      </Reveal>

      <Reveal
        stagger
        className="mt-10 grid grid-cols-1 gap-8 border-t border-gray-200 pt-8 sm:grid-cols-3 sm:gap-0 sm:divide-x sm:divide-gray-200"
      >
        {columns.map((column) => (
          <RevealItem
            key={column.title}
            className="sm:px-8 sm:first:pl-0 sm:last:pr-0"
          >
            <h3 className="font-sans text-[clamp(1.5rem,2.5vw,1.75rem)] font-medium tracking-[-0.03em] text-[#111]">
              {column.title}
            </h3>
            <p className="mt-6 font-sans text-lg leading-[1.5] tracking-[-0.02em] text-[#111]/50">
              {column.body}
            </p>
          </RevealItem>
        ))}
      </Reveal>
    </section>
  );
}
