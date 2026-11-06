import type { ReactNode } from "react";
import { cx } from "./ui";

// Project tags as small quiet chips, each with a tiny line icon (Lucide
// style, 24px grid at 1.5 stroke). Matching is by keyword, case-insensitive,
// so "Web Dashboard" and "Dashboard" share an icon. Unknown tags get a dot.

const icons: [RegExp, ReactNode][] = [
  [/^mobile$/, <><rect key="a" width="14" height="20" x="5" y="2" rx="2" /><path key="b" d="M12 18h.01" /></>],
  [/dashboard/, <><rect key="a" width="7" height="9" x="3" y="3" rx="1" /><rect key="b" width="7" height="5" x="14" y="3" rx="1" /><rect key="c" width="7" height="9" x="14" y="12" rx="1" /><rect key="d" width="7" height="5" x="3" y="16" rx="1" /></>],
  [/ai chat/, <path key="a" d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z" />],
  [/ai (agent|planner)|agentforce/, <><path key="a" d="M12 8V4H8" /><rect key="b" width="16" height="12" x="4" y="8" rx="2" /><path key="c" d="M2 14h2M20 14h2M15 13v2M9 13v2" /></>],
  [/^ai|ai integration/, <><rect key="a" width="16" height="16" x="4" y="4" rx="2" /><rect key="b" width="6" height="6" x="9" y="9" rx="1" /><path key="c" d="M15 2v2M15 20v2M2 15h2M2 9h2M20 15h2M20 9h2M9 2v2M9 20v2" /></>],
  [/^erp$/, <><path key="a" d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z" /><path key="b" d="m3.3 7 8.7 5 8.7-5M12 22V12" /></>],
  [/energy/, <path key="a" d="M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z" />],
  [/emotion/, <><circle key="a" cx="12" cy="12" r="10" /><path key="b" d="M8 14s1.5 2 4 2 4-2 4-2M9 9h.01M15 9h.01" /></>],
  [/react native/, <><circle key="a" cx="12" cy="12" r="1" /><path key="b" d="M20.2 20.2c2.04-2.03.02-7.36-4.5-11.9-4.54-4.52-9.87-6.54-11.9-4.5-2.04 2.03-.02 7.36 4.5 11.9 4.54 4.52 9.87 6.54 11.9 4.5Z" /><path key="c" d="M15.7 15.7c4.52-4.54 6.54-9.87 4.5-11.9-2.03-2.04-7.36-.02-11.9 4.5-4.52 4.54-6.54 9.87-4.5 11.9 2.03 2.04 7.36.02 11.9-4.5Z" /></>],
  [/booking/, <><rect key="a" width="18" height="18" x="3" y="4" rx="2" /><path key="b" d="M16 2v4M8 2v4M3 10h18" /></>],
  [/map/, <><path key="a" d="M14.1 6.06a2 2 0 0 0 1.79 0l3.66-1.83A1 1 0 0 1 21 5.12v12.76a1 1 0 0 1-.55.9l-4.56 2.28a2 2 0 0 1-1.79 0l-3.79-1.9a2 2 0 0 0-1.79 0l-3.66 1.84A1 1 0 0 1 3 20.1V7.34a1 1 0 0 1 .55-.9L8.1 4.17a2 2 0 0 1 1.79 0z" /><path key="b" d="M15 6v15M9 3v15" /></>],
  [/civic/, <><path key="a" d="M3 22h18M6 18v-7M10 18v-7M14 18v-7M18 18v-7M12 2l8 5H4Z" /></>],
  [/marketplace/, <><path key="a" d="m2 7 4.41-4.41A2 2 0 0 1 7.83 2h8.34a2 2 0 0 1 1.42.59L22 7" /><path key="b" d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8M2 7h20v3a3 3 0 0 1-6 0 3 3 0 0 1-6 0 3 3 0 0 1-6 0Z" /></>],
  [/review/, <path key="a" d="M11.53 2.3a.53.53 0 0 1 .94 0l2.31 4.68a2.12 2.12 0 0 0 1.6 1.16l5.16.76a.53.53 0 0 1 .3.9l-3.74 3.64a2.12 2.12 0 0 0-.61 1.88l.88 5.14a.53.53 0 0 1-.77.56l-4.62-2.43a2.12 2.12 0 0 0-1.97 0L6.4 21.01a.53.53 0 0 1-.77-.56l.88-5.14a2.12 2.12 0 0 0-.61-1.88L2.16 9.8a.53.53 0 0 1 .3-.9l5.16-.76a2.12 2.12 0 0 0 1.6-1.16z" />],
  [/wallet/, <><path key="a" d="M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1" /><path key="b" d="M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4" /></>],
  [/salesforce|data cloud/, <path key="a" d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z" />],
];

function iconFor(tag: string) {
  const t = tag.toLowerCase();
  return icons.find(([re]) => re.test(t))?.[1] ?? null;
}

export function TagChips({ items, className }: { items: string[]; className?: string }) {
  return (
    <ul className={cx("flex flex-wrap gap-1.5", className)} aria-label="Tags">
      {items.map((tag) => {
        const icon = iconFor(tag);
        return (
          <li
            key={tag}
            className="inline-flex h-6 items-center gap-1.5 rounded-[6px] bg-surface-2/70 pr-2 pl-1.5 text-xs text-muted ring-1 ring-line"
          >
            {icon ? (
              <svg
                viewBox="0 0 24 24"
                className="size-3 shrink-0 text-faint"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.75"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden
              >
                {icon}
              </svg>
            ) : (
              <span aria-hidden className="size-1 rounded-full bg-faint" />
            )}
            {tag}
          </li>
        );
      })}
    </ul>
  );
}
