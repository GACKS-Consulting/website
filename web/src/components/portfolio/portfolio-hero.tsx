"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

// Shared hero for the two portfolio pages. The pair only differs by copy, so it
// takes props rather than existing twice.
//
// The tab pair is the part worth keeping: with the work split across two pages,
// the nav dropdown is the only other way to discover the second one, and a
// dropdown is invisible until you hover it. These sit right under the heading,
// so landing on either page shows you the other exists.

const tabs = [
  { href: "/portfolio", label: "Websites" },
  { href: "/portfolio/software", label: "Software & Apps" },
];

export function PortfolioHero({
  title,
  description,
}: {
  title: ReactNode;
  description: string;
}) {
  const pathname = usePathname();

  return (
    <section className="mx-auto w-full max-w-[1440px] px-6 pt-32 pb-8 sm:px-12 sm:pt-40 lg:px-16">
      <p className="font-sans text-sm font-bold tracking-[0.1em] text-[#111]/45 uppercase">
        -portfolio
      </p>

      <div className="mt-4 flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
        <h1 className="max-w-2xl font-sans text-[clamp(2.5rem,4.4vw,4rem)] leading-[0.9] font-medium tracking-[-0.04em] text-[#111]">
          {title}
        </h1>

        <p className="max-w-md font-geist text-lg text-[#111]/75 sm:text-right">
          {description}
        </p>
      </div>

      <nav aria-label="Portfolio sections" className="mt-10 flex flex-wrap gap-2">
        {tabs.map((tab) => {
          const active = pathname === tab.href;

          return (
            <Link
              key={tab.href}
              href={tab.href}
              aria-current={active ? "page" : undefined}
              className={`rounded-lg border px-4 py-2 font-geist text-sm font-semibold tracking-[-0.03em] transition-colors duration-300 ease-out focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111] ${
                active
                  ? "border-[#111] bg-[#111] text-white"
                  : "border-[#111]/12 bg-white text-[#111] hover:border-[#1B46F4] hover:text-[#1B46F4]"
              }`}
            >
              {tab.label}
            </Link>
          );
        })}
      </nav>
    </section>
  );
}
