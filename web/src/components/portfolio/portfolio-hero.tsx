export function PortfolioHero() {
  return (
    <section className="mx-auto w-full max-w-[1440px] px-6 pt-32 pb-8 sm:px-12 sm:pt-40 lg:px-16">
      <p className="font-sans text-sm font-bold tracking-[0.1em] text-[#111]/45 uppercase">
        -portfolio
      </p>

      <div className="mt-4 flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
        <h1 className="max-w-xl font-sans text-[clamp(2.5rem,4.4vw,4rem)] leading-[0.9] font-medium tracking-[-0.04em] text-[#111]">
          A <span className="text-[#1b46f4]">collection</span> of{" "}
          <span className="font-serif text-[1.1em] italic">our work</span>
        </h1>

        <p className="max-w-md font-geist text-lg text-[#111]/75 sm:text-right">
          Over the years, we&apos;ve had the opportunity to work on ambitious,
          impactful projects. Here is a selection of the products, platforms
          and experiences we&apos;ve brought to life.
        </p>
      </div>
    </section>
  );
}
