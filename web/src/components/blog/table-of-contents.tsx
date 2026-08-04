"use client";

import { useEffect, useState } from "react";

// Sticky contents rail with scroll-spy. Every entry is a real anchor, so the
// list is crawlable jump-link markup (Google uses these for "jump to" sitelinks)
// and it still works with JS off.
//
// Spy logic: track which headings are above the reading line and highlight the
// last one. Picking "closest to the top of the viewport" instead would flicker
// on short sections.

export type TocItem = { id: string; label: string };

export function TableOfContents({ items }: { items: TocItem[] }) {
  const [activeId, setActiveId] = useState(items[0]?.id ?? "");

  useEffect(() => {
    const headings = items
      .map((item) => document.getElementById(item.id))
      .filter((el): el is HTMLElement => el !== null);
    if (!headings.length) return;

    function onScroll() {
      // 40% down the viewport reads as "where you're looking".
      const line = window.innerHeight * 0.4;
      let current = headings[0].id;
      for (const heading of headings) {
        if (heading.getBoundingClientRect().top <= line) current = heading.id;
        else break;
      }
      setActiveId(current);
    }

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [items]);

  return (
    <nav aria-label="On this page" className="lg:sticky lg:top-28">
      <p className="font-geist text-[11px] font-semibold tracking-[0.08em] text-[#111]/40 uppercase">
        On this page
      </p>
      <ol className="mt-4 space-y-1 border-l border-[#e6e9ec]">
        {items.map((item) => {
          const active = item.id === activeId;
          return (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                aria-current={active ? "true" : undefined}
                className={`-ml-px block border-l-2 py-1.5 pl-4 font-geist text-sm leading-snug transition-colors duration-150 ease-out ${
                  active
                    ? "border-[#1B46F4] font-semibold text-[#111]"
                    : "border-transparent text-[#111]/45 hover:border-[#111]/20 hover:text-[#111]/80"
                }`}
              >
                {item.label}
              </a>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
