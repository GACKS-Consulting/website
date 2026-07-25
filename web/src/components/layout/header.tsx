"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { navLinks } from "@/lib/navigation";
import { ImagePlaceholder } from "@/components/ui/image-placeholder";

export function Header() {
  const pathname = usePathname();
  const primaryLinks = navLinks.filter(
    (link) => link.href !== "/" && link.href !== "/contact",
  );

  return (
    <header className="border-b border-gray-200">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-3">
        <Link href="/" className="flex items-center gap-2">
          <ImagePlaceholder
            label=""
            className="h-7 w-7 rounded-md border border-dashed border-gray-300 bg-gray-50"
          />
          <span className="text-lg font-bold tracking-tight text-gray-900">
            GACKS
          </span>
        </Link>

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
