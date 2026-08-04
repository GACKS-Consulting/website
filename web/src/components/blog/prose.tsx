import type { ReactNode } from "react";

// Typography primitives for long-form article bodies. These exist instead of a
// prose plugin so headings, callouts and tables carry the same type scale,
// tracking and brand colours as the rest of the site — and so every H2 gets an
// id, which the table of contents, the anchor links and Google's jump-to
// sitelinks all depend on.

export function Lede({ children }: { children: ReactNode }) {
  return (
    // The id marks where the read begins — DemoFab watches it to know when to
    // introduce itself.
    <p
      id="article-lede"
      className="font-geist text-[clamp(1.125rem,1.5vw,1.3rem)] leading-[1.65] tracking-[-0.01em] text-[#111]/70"
    >
      {children}
    </p>
  );
}

export function H2({ id, children }: { id: string; children: ReactNode }) {
  return (
    <h2
      id={id}
      // scroll-mt clears the fixed header when a TOC link jumps here.
      className="mt-16 scroll-mt-28 font-sans text-[clamp(1.75rem,2.6vw,2.375rem)] leading-[1.1] font-medium tracking-[-0.04em] text-[#111]"
    >
      {children}
    </h2>
  );
}

export function H3({ children }: { children: ReactNode }) {
  return (
    <h3 className="mt-10 font-sans text-[clamp(1.25rem,1.7vw,1.5rem)] leading-[1.2] font-medium tracking-[-0.03em] text-[#111]">
      {children}
    </h3>
  );
}

export function P({ children }: { children: ReactNode }) {
  return (
    <p className="mt-5 font-geist text-[clamp(1rem,1.15vw,1.0625rem)] leading-[1.75] tracking-[-0.005em] text-[#111]/72">
      {children}
    </p>
  );
}

export function UL({ children }: { children: ReactNode }) {
  return (
    <ul className="mt-5 space-y-3 font-geist text-[clamp(1rem,1.15vw,1.0625rem)] leading-[1.7] text-[#111]/72">
      {children}
    </ul>
  );
}

export function LI({ children }: { children: ReactNode }) {
  return (
    <li className="relative pl-6">
      <span
        aria-hidden
        className="absolute top-[0.65em] left-0 size-[7px] rounded-[2px] bg-[#1B46F4]"
      />
      {children}
    </li>
  );
}

export function OL({ children }: { children: ReactNode }) {
  return (
    <ol className="mt-5 space-y-4 font-geist text-[clamp(1rem,1.15vw,1.0625rem)] leading-[1.7] text-[#111]/72">
      {children}
    </ol>
  );
}

export function NumberedLI({
  step,
  title,
  children,
}: {
  step: number;
  title: string;
  children: ReactNode;
}) {
  return (
    <li className="relative pl-11">
      <span
        aria-hidden
        className="absolute top-0 left-0 inline-flex size-7 items-center justify-center rounded-lg bg-[#111] font-geist text-xs font-bold text-white"
      >
        {step}
      </span>
      <strong className="font-semibold text-[#111]">{title}</strong>
      <span className="block">{children}</span>
    </li>
  );
}

export function Strong({ children }: { children: ReactNode }) {
  return <strong className="font-semibold text-[#111]">{children}</strong>;
}

/** Pull-out box for the one thing a section is really saying. */
export function Callout({
  label = "Worth knowing",
  children,
}: {
  label?: string;
  children: ReactNode;
}) {
  return (
    <aside className="mt-8 rounded-2xl border border-[#1B46F4]/15 bg-[#1B46F4]/[0.04] p-6">
      <p className="font-geist text-[11px] font-semibold tracking-[0.08em] text-[#1B46F4] uppercase">
        {label}
      </p>
      <div className="mt-2 font-geist text-[0.9375rem] leading-[1.7] text-[#111]/75">
        {children}
      </div>
    </aside>
  );
}

/** Answer-first summary near the top — the block AI search tends to quote. */
export function KeyTakeaways({ points }: { points: string[] }) {
  return (
    <aside className="mt-10 rounded-2xl border border-[#e6e9ec] bg-white p-6 shadow-[0_4px_18px_-12px_rgba(17,17,17,0.35)] sm:p-8">
      <h2 className="font-sans text-lg font-medium tracking-[-0.03em] text-[#111]">
        Key takeaways
      </h2>
      <ul className="mt-4 space-y-3">
        {points.map((point) => (
          <li
            key={point}
            className="relative pl-7 font-geist text-[0.9375rem] leading-[1.65] text-[#111]/72"
          >
            <CheckIcon />
            {point}
          </li>
        ))}
      </ul>
    </aside>
  );
}

function CheckIcon() {
  return (
    <svg
      aria-hidden
      viewBox="0 0 24 24"
      className="absolute top-[0.3em] left-0 size-[18px] text-[#1B46F4]"
      fill="none"
      stroke="currentColor"
      strokeWidth={2.4}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="m4 12.5 5 5L20 6.5" />
    </svg>
  );
}

/** Horizontally scrollable on narrow screens — the page body never scrolls. */
export function Table({
  head,
  rows,
  caption,
}: {
  head: string[];
  rows: ReactNode[][];
  caption?: string;
}) {
  return (
    <div className="mt-8 overflow-x-auto rounded-2xl border border-[#e6e9ec]">
      <table className="w-full min-w-[560px] border-collapse text-left">
        {caption ? <caption className="sr-only">{caption}</caption> : null}
        <thead>
          <tr className="bg-[#f6f7f8]">
            {head.map((cell) => (
              <th
                key={cell}
                scope="col"
                className="px-5 py-3.5 font-geist text-[11px] font-semibold tracking-[0.06em] text-[#111]/55 uppercase"
              >
                {cell}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) => (
            <tr key={i} className="border-t border-[#eef1f2] align-top">
              {row.map((cell, j) => (
                <td
                  key={j}
                  className={`px-5 py-4 font-geist text-[0.9375rem] leading-[1.6] ${
                    j === 0 ? "font-semibold text-[#111]" : "text-[#111]/70"
                  }`}
                >
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/** Rendered FAQ. The JSON-LD twin is built from the same array on the page. */
export function FaqList({
  faqs,
}: {
  faqs: { question: string; answer: string }[];
}) {
  return (
    <div className="mt-8 divide-y divide-[#eef1f2] border-y border-[#eef1f2]">
      {faqs.map((faq) => (
        <details key={faq.question} className="group py-5">
          <summary className="flex cursor-pointer list-none items-start justify-between gap-6 font-sans text-[1.0625rem] font-medium tracking-[-0.02em] text-[#111]">
            {faq.question}
            <span
              aria-hidden
              className="mt-1 shrink-0 text-[#1B46F4] transition-transform duration-200 ease-out group-open:rotate-45"
            >
              <svg
                viewBox="0 0 24 24"
                className="size-5"
                fill="none"
                stroke="currentColor"
                strokeWidth={2}
                strokeLinecap="round"
              >
                <path d="M12 5v14M5 12h14" />
              </svg>
            </span>
          </summary>
          <p className="mt-3 max-w-[62ch] font-geist text-[0.9375rem] leading-[1.7] text-[#111]/70">
            {faq.answer}
          </p>
        </details>
      ))}
    </div>
  );
}
