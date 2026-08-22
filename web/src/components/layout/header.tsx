"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, useReducedMotion } from "framer-motion";
import { navLinks } from "@/lib/navigation";
import { Logo } from "@/components/ui/logo";
import { WipeButton } from "@/components/ui/wipe-button";
import { easeOut } from "@/lib/motion";
import { whatsappUrl } from "@/lib/site";

export function Header() {
  const pathname = usePathname();
  const reduceMotion = useReducedMotion();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);

  const primaryLinks = navLinks.filter((link) => link.href !== "/contact");

  // The header is an opaque white surface across every page, including the
  // dark About hero, so navigation always uses the standard dark treatment.
  const lightOnDark = false;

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
      className="group fixed inset-x-0 top-0 z-50 border-b border-gray-200 bg-white"
    >
      <div className="relative mx-auto flex max-w-[1440px] items-center justify-between px-4 py-4 transition-[padding] duration-250 ease-out group-data-[scrolled=true]:py-2.5">
        <Logo
          iconSize={36}
          textClassName={`text-[clamp(1.5rem,2.4vw,2.18rem)] font-bold tracking-[-0.05em] transition-colors duration-200 ease-out ${
            lightOnDark ? "text-white" : "text-gray-950"
          }`}
        />

        <div className="flex items-center gap-3 sm:gap-[21px]">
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
            href={whatsappUrl()}
            wipeColor={lightOnDark ? "#FFE733" : "#1B46F4"}
            wipeTextColor={lightOnDark ? "#111111" : "#ffffff"}
            className={`inline-flex shrink-0 rounded-lg px-3 py-2 font-geist text-sm font-semibold tracking-[-0.04em] sm:px-5 sm:text-base sm:tracking-[-0.05em] ${
              lightOnDark
                ? "bg-white text-gray-950"
                : "bg-gray-950 text-white"
            }`}
          >
            <WhatsAppMark />
            <span>WhatsApp</span>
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

function WhatsAppMark() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      width="18"
      height="18"
      className="block shrink-0 text-[#25D366]"
      style={{ width: 18, height: 18 }}
      fill="none"
    >
      <path
        d="M20.5 11.9a8.5 8.5 0 0 1-12.6 7.45L3.5 20.5l1.18-4.27A8.5 8.5 0 1 1 20.5 11.9Z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M8.5 7.5c.4-.4 1-.3 1.3.2l1 1.8c.2.4.1.9-.2 1.2l-.8.8a9.2 9.2 0 0 0 2.7 2.7l.8-.8c.3-.3.8-.4 1.2-.2l1.8 1c.5.3.6.9.2 1.3l-.7.7c-.7.7-1.8.9-2.7.5a13.4 13.4 0 0 1-5.8-5.8c-.4-.9-.2-2 .5-2.7l.7-.7Z"
        fill="currentColor"
      />
    </svg>
  );
}
