"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { navLinks } from "@/lib/navigation";
import { Logo } from "@/components/ui/logo";

export function Header() {
  const pathname = usePathname();
  const primaryLinks = navLinks.filter(
    (link) => link.href !== "/" && link.href !== "/contact",
  );

  return (
    <header className="absolute top-0 right-0 left-0 z-50">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-3">
        <Logo iconSize={28} />

        <div className="flex items-center gap-6">
          <nav>
            <ul className="flex flex-wrap items-center gap-6 text-sm">
              {primaryLinks.map((link) => {
                const isActive = pathname === link.href;

                return (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className={
                        isActive
                          ? "font-medium text-gray-900"
                          : "text-gray-500 hover:text-gray-900"
                      }
                    >
                      {link.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <Link
            href="/contact"
            className="rounded-md bg-gray-900 px-4 py-2 text-sm font-medium text-white hover:bg-gray-700"
          >
            Get in Touch
          </Link>
        </div>
      </div>
    </header>
  );
}
