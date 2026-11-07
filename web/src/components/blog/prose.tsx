import type { ReactNode } from "react";
import { useT } from "@/lib/i18n";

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
      className="text-[19px] leading-[1.65] text-fg/85"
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
      className="mt-14 scroll-mt-24 text-[26px] leading-[1.2] font-medium tracking-[-0.02em] text-fg sm:text-[30px]"
    >
      {children}
    </h2>
  );
}

export function H3({ children }: { children: ReactNode }) {
  return (
    <h3 className="mt-10 text-[20px] leading-[1.3] font-medium tracking-[-0.015em] text-fg">
      {children}
    </h3>
  );
}

export function P({ children }: { children: ReactNode }) {
  return (
    <p className="mt-5 text-[17px] leading-[1.75] text-fg/80">
      {children}
    </p>
  );
}

export function UL({ children }: { children: ReactNode }) {
  return (
    <ul className="mt-5 space-y-3 text-[17px] leading-[1.7] text-fg/80">
      {children}
    </ul>
  );
}

export function LI({ children }: { children: ReactNode }) {
  return (
    <li className="relative pl-6">
      <span
        aria-hidden
        className="absolute top-[0.65em] left-0 size-1.5 rounded-[1.5px] bg-accent"
      />
      {children}
    </li>
  );
}

export function OL({ children }: { children: ReactNode }) {
  return (
    <ol className="mt-5 space-y-4 text-[17px] leading-[1.7] text-fg/80">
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
        className="absolute top-0.5 left-0 inline-flex size-7 items-center justify-center rounded-[8px] bg-surface-2 font-mono text-xs text-brand-text ring-1 ring-line"
      >
        {step}
      </span>
      <strong className="font-medium text-fg">{title}</strong>
      <span className="block">{children}</span>
    </li>
  );
}

export function Strong({ children }: { children: ReactNode }) {
  return <strong className="font-medium text-fg">{children}</strong>;
}

/** Pull-out box for the one thing a section is really saying. */
export function Callout({
  label,
  children,
}: {
  label?: string;
  children: ReactNode;
}) {
  const t = useT();
  return (
    <aside className="mt-8 rounded-[12px] border-l-2 border-brand bg-surface p-6 ring-1 ring-line">
      <p className="text-sm font-medium text-brand-text">
        {label ?? t("Worth knowing", "À savoir")}
      </p>
      <div className="mt-2 text-[15px] leading-[1.7] text-fg/80">
        {children}
      </div>
    </aside>
  );
}

/** Answer-first summary near the top — the block AI search tends to quote. */
export function KeyTakeaways({ points }: { points: string[] }) {
  const t = useT();
  return (
    <aside className="mt-10 rounded-[16px] bg-surface p-6 ring-1 ring-line sm:p-8">
      <h2 className="text-lg font-medium tracking-[-0.015em] text-fg">
        {t("Key takeaways", "L’essentiel à retenir")}
      </h2>
      <ul className="mt-4 space-y-3">
        {points.map((point) => (
          <li
            key={point}
            className="relative pl-7 text-[15px] leading-[1.65] text-fg/80"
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
      className="absolute top-[0.3em] left-0 size-[18px] text-brand-text"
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
    <div className="mt-8 overflow-x-auto rounded-[12px] ring-1 ring-line">
      <table className="w-full min-w-[560px] border-collapse text-left">
        {caption ? <caption className="sr-only">{caption}</caption> : null}
        <thead>
          <tr className="bg-surface">
            {head.map((cell) => (
              <th
                key={cell}
                scope="col"
                className="px-5 py-3.5 text-[13px] font-medium text-muted"
              >
                {cell}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) => (
            <tr key={i} className="border-t border-line align-top">
              {row.map((cell, j) => (
                <td
                  key={j}
                  className={`px-5 py-4 text-[15px] leading-[1.6] ${
                    j === 0 ? "font-medium text-fg" : "text-muted"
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
    <div className="mt-8 divide-y divide-line border-y border-line">
      {faqs.map((faq) => (
        <details key={faq.question} className="group py-5">
          <summary className="flex cursor-pointer list-none items-start justify-between gap-6 text-[17px] font-medium text-fg [&::-webkit-details-marker]:hidden">
            {faq.question}
            <span
              aria-hidden
              className="mt-1 shrink-0 text-muted transition-transform duration-200 ease-out group-open:rotate-45"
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
          <p className="mt-3 max-w-[62ch] text-[15px] leading-[1.7] text-muted">
            {faq.answer}
          </p>
        </details>
      ))}
    </div>
  );
}
