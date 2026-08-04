import { DemoForm } from "@/components/blog/demo-form";
import { Reveal, RevealItem } from "@/components/ui/reveal";

// The article's conversion block: a dark slab carrying the pitch on the left
// and the booking form on the right. It gets an id so in-body links ("book a
// 15-minute demo") can jump straight to it, and so the sticky mobile bar knows
// when it has arrived.

const PROMISES = [
  "A screen-share audit of your Meta Pixel and Conversions API setup",
  "Where your WordPress forms are dropping leads — and the fix",
  "What a CRM would actually change for your follow-up speed",
  "A straight answer on cost and timeline before you spend anything",
];

export function DemoCta() {
  return (
    <section
      id="book-a-demo"
      className="mx-auto max-w-[1312px] scroll-mt-24 px-6 py-16 sm:px-12 lg:py-24"
    >
      <div className="overflow-hidden rounded-3xl bg-[#111]">
        <div className="grid gap-10 p-8 sm:p-12 lg:grid-cols-[1fr_minmax(0,460px)] lg:gap-16 lg:p-16">
          <Reveal stagger className="flex flex-col justify-center">
            <RevealItem>
              <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1 font-geist text-[11px] font-semibold tracking-[0.06em] text-[#FFE733] uppercase">
                Free · 15 minutes · no obligation
              </span>
            </RevealItem>

            <RevealItem>
              <h2 className="mt-6 font-sans text-[clamp(2rem,3.6vw,3.25rem)] leading-[0.98] font-medium tracking-[-0.045em] text-white">
                See where your leads are
                <span className="block font-serif font-normal italic tracking-normal text-[#FFE733]">
                  actually going.
                </span>
              </h2>
            </RevealItem>

            <RevealItem>
              <p className="mt-6 max-w-md font-geist text-[1.0625rem] leading-relaxed text-white/60">
                Fifteen minutes on a call with the people who would do the work.
                We&apos;ll open your site and your ad account together and show
                you the gaps in plain language.
              </p>
            </RevealItem>

            <RevealItem>
              <ul className="mt-8 space-y-3.5">
                {PROMISES.map((promise) => (
                  <li
                    key={promise}
                    className="relative max-w-md pl-7 font-geist text-[0.9375rem] leading-relaxed text-white/75"
                  >
                    <svg
                      aria-hidden
                      viewBox="0 0 24 24"
                      className="absolute top-[0.25em] left-0 size-[18px] text-[#FFE733]"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth={2.4}
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="m4 12.5 5 5L20 6.5" />
                    </svg>
                    {promise}
                  </li>
                ))}
              </ul>
            </RevealItem>

            <RevealItem>
              <p className="mt-8 font-geist text-sm text-white/40">
                Calls run in English or French. We work with clients in
                Mauritius, the UAE and across the African continent — GMT+2 to
                GMT+4 is our home turf.
              </p>
            </RevealItem>
          </Reveal>

          <DemoForm />
        </div>
      </div>
    </section>
  );
}
