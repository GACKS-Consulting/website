const industries = [
  "Retail",
  "Hospitality",
  "Real Estate",
  "Education",
  "Logistics",
  "Healthcare",
  "Manufacturing",
];

export function IndustriesMarquee() {
  // Two identical copies sit side by side; translating the track -50% loops
  // seamlessly. Movement is disabled under prefers-reduced-motion (globals.css).
  return (
    <section className="overflow-hidden bg-[#111] py-6">
      <div className="flex w-max marquee-track animate-[marquee_35s_linear_infinite]">
        {[0, 1].map((copy) => (
          <ul
            key={copy}
            aria-hidden={copy === 1}
            className="flex shrink-0 items-center"
          >
            {industries.map((industry) => (
              <li key={industry} className="flex items-center">
                <span className="px-8 font-serif text-[clamp(2.5rem,5vw,4.5rem)] leading-none text-white italic">
                  {industry}
                </span>
                <span className="size-2 shrink-0 rounded-full bg-white/80" />
              </li>
            ))}
          </ul>
        ))}
      </div>
    </section>
  );
}
