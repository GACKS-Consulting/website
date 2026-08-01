"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, useReducedMotion } from "framer-motion";
import { navLinks } from "@/lib/navigation";
import { Logo } from "@/components/ui/logo";
import { WipeButton } from "@/components/ui/wipe-button";
import { easeOut } from "@/lib/motion";

export function Header() {
  const pathname = usePathname();
  const reduceMotion = useReducedMotion();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);

  const primaryLinks = navLinks.filter((link) => link.href !== "/contact");

  // Light-on-dark only while over a dark full-bleed hero at the top of the page
  // (e.g. /about). Once scrolled, the white surface fades in and text reverts.
  const lightOnDark = pathname === "/about" && !scrolled;

  // Toggle the sticky "surface" once the page has moved off the very top.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      // First-paint delight: the bar drops in once. Movement is skipped when
      // the user prefers reduced motion (opacity-only fallback).
      initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: easeOut }}
      data-scrolled={scrolled}
      className="group fixed inset-x-0 top-0 z-50"
    >
      {/* Surface: blurred white bar + hairline + soft shadow. It only exists
          once scrolled, and fades via opacity alone (GPU-friendly, no layout). */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 border-b border-gray-200/70 bg-white/80 opacity-0 shadow-[0_1px_0_rgba(17,17,17,0.04),0_10px_30px_-18px_rgba(17,17,17,0.25)] backdrop-blur-md transition-opacity duration-250 ease-out group-data-[scrolled=true]:opacity-100"
      />

      <div className="relative mx-auto flex max-w-[1440px] items-center justify-between px-4 py-4 transition-[padding] duration-250 ease-out group-data-[scrolled=true]:py-2.5">
        <Logo
          iconSize={36}
          textClassName={`text-[clamp(1.5rem,2.4vw,2.18rem)] font-bold tracking-[-0.05em] transition-colors duration-200 ease-out ${
            lightOnDark ? "text-white" : "text-gray-950"
          }`}
        />

        <div className="flex items-center gap-[21px]">
          {/* The Figma artboard is desktop-only, so the link row is the design
              below; on narrow screens it collapses behind a disclosure. */}
          <nav className="hidden lg:block">
            <ul className="flex flex-wrap items-center gap-[21px] font-geist text-base font-semibold tracking-[-0.05em]">
              {primaryLinks.map((link) => {
                const isActive = pathname === link.href;
                const hasDropdown = !!link.dropdownItems?.length;
                const isOpen = openDropdown === link.href;

                return (
                  <li
                    key={link.href}
                    className="relative"
                    onMouseEnter={() =>
                      hasDropdown && setOpenDropdown(link.href)
                    }
                    onMouseLeave={() => hasDropdown && setOpenDropdown(null)}
                  >
                    <Link
                      href={link.href}
                      aria-current={isActive ? "page" : undefined}
                      aria-expanded={hasDropdown ? isOpen : undefined}
                      className={`flex items-center gap-1 transition-colors duration-150 ease-out ${
                        isActive
                          ? lightOnDark
                            ? "text-white"
                            : "text-gray-950"
                          : lightOnDark
                            ? "text-white/75 hover:text-white"
                            : "text-gray-700 hover:text-gray-950"
                      }`}
                    >
                      {link.label}
                      {hasDropdown ? (
                        <svg
                          aria-hidden
                          viewBox="0 0 24 24"
                          className={`size-4 text-current transition-transform duration-150 ease-out ${
                            isOpen ? "rotate-180" : ""
                          }`}
                          fill="none"
                          stroke="currentColor"
                          strokeWidth={2}
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <path d="m6 9 6 6 6-6" />
                        </svg>
                      ) : null}
                    </Link>

                    {hasDropdown ? (
                      <div
                        className={`absolute left-0 top-full pt-3 transition-all duration-150 ease-out ${
                          isOpen
                            ? "visible translate-y-0 opacity-100"
                            : "invisible pointer-events-none -translate-y-1 opacity-0"
                        }`}
                      >
                        <ul className="min-w-[220px] rounded-xl border border-gray-200 bg-white p-2 shadow-[0_10px_30px_-12px_rgba(17,17,17,0.25)]">
                          {link.dropdownItems!.map((item) => (
                            <li key={item.href}>
                              <Link
                                href={item.href}
                                onClick={() => setOpenDropdown(null)}
                                className="block rounded-lg px-3 py-2 font-geist text-base font-semibold tracking-[-0.03em] text-gray-700 transition-colors duration-150 ease-out hover:bg-gray-50 hover:text-gray-950"
                              >
                                {item.label}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ) : null}
                  </li>
                );
              })}
            </ul>
          </nav>

          <WipeButton
            href="/contact"
            wipeColor={lightOnDark ? "#FFE733" : "#1B46F4"}
            wipeTextColor={lightOnDark ? "#111111" : "#ffffff"}
            className={`inline-flex rounded-lg px-6 py-2 font-geist text-base font-semibold tracking-[-0.05em] ${
              lightOnDark
                ? "bg-white text-gray-950"
                : "bg-gray-950 text-white"
            }`}
          >
            Contact Us
          </WipeButton>

          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-expanded={menuOpen}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            className={`transition-colors duration-150 ease-out lg:hidden ${
              lightOnDark ? "text-white" : "text-gray-950"
            }`}
          >
            <svg
              aria-hidden
              viewBox="0 0 24 24"
              className="size-7"
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
              strokeLinecap="round"
            >
              {menuOpen ? (
                <path d="M6 6l12 12M18 6L6 18" />
              ) : (
                <path d="M4 7h16M4 12h16M4 17h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {menuOpen ? (
        <nav className="relative border-t border-gray-200 bg-white px-6 py-4 lg:hidden">
          <ul className="flex flex-col gap-4 font-geist text-base font-semibold tracking-[-0.05em]">
            {primaryLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  aria-current={pathname === link.href ? "page" : undefined}
                  className={
                    pathname === link.href
                      ? "text-gray-950"
                      : "text-gray-700 hover:text-gray-950"
                  }
                >
                  {link.label}
                </Link>

                {link.dropdownItems?.length ? (
                  <ul className="mt-3 flex flex-col gap-3 border-l border-gray-200 pl-4 text-sm font-medium text-gray-600">
                    {link.dropdownItems.map((item) => (
                      <li key={item.href}>
                        <Link
                          href={item.href}
                          onClick={() => setMenuOpen(false)}
                          className="hover:text-gray-950"
                        >
                          {item.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                ) : null}
              </li>
            ))}
          </ul>
        </nav>
      ) : null}
    </motion.header>
  );
}
