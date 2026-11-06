"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { routes, serviceMenu, simpleLinks } from "@/lib/navigation";
import { asteli, reservli } from "@/lib/products";
import { whatsappUrl } from "@/lib/site";
import { ThemeToggle } from "./theme-toggle";
import { StartProjectButton, WhatsAppIcon, useStartProject } from "./start-project";
import { buttonClass, cx, Tag, Wordmark } from "./ui";
import { ReservliMark } from "./reservli-mock";

type Panel = "services" | "products" | null;

export function GacksLogo() {
  return (
    <Link href="/" className="flex items-center gap-2" aria-label="GACKS home">
      <Wordmark />
    </Link>
  );
}

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [panel, setPanel] = useState<Panel>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const closeTimer = useRef<number | undefined>(undefined);
  const openTimer = useRef<number | undefined>(undefined);
  const openDialog = useStartProject();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close menus on navigation (adjusting state during render, not in an effect).
  const [lastPath, setLastPath] = useState(pathname);
  if (lastPath !== pathname) {
    setLastPath(pathname);
    setPanel(null);
    setMobileOpen(false);
  }

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setPanel(null);
        setMobileOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    document.documentElement.style.overflow = mobileOpen ? "hidden" : "";
  }, [mobileOpen]);

  // Hover intent: a short delay before opening and closing so the panel
  // doesn't flicker as the pointer crosses the nav.
  const hoverOpen = (next: Panel) => {
    window.clearTimeout(closeTimer.current);
    window.clearTimeout(openTimer.current);
    openTimer.current = window.setTimeout(() => setPanel(next), panel ? 0 : 120);
  };
  const hoverClose = () => {
    window.clearTimeout(openTimer.current);
    closeTimer.current = window.setTimeout(() => setPanel(null), 150);
  };

  const solid = scrolled || panel !== null || mobileOpen;

  const navItem =
    "flex h-9 items-center gap-1 rounded-lg px-3 text-sm text-muted transition-colors duration-150 hover:text-fg dark:text-fg/75";

  return (
    <header
      className={cx(
        "fixed inset-x-0 top-0 z-50 border-b transition-[background-color,border-color] duration-200",
        // backdrop-filter makes the header the containing block for fixed
        // children, which would collapse the mobile sheet, so it's dropped
        // (and the bar made opaque) while menus are open.
        mobileOpen || panel
          ? "border-line bg-canvas"
          : solid
            ? "border-line bg-canvas/80 backdrop-blur-xl"
            : "border-transparent bg-transparent",
      )}
      onMouseLeave={hoverClose}
    >
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-10 focus:rounded-lg focus:bg-fg focus:px-3 focus:py-2 focus:text-canvas"
      >
        Skip to content
      </a>
      <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between gap-4 px-4 sm:px-6">
        <div className="flex items-center gap-8">
          <GacksLogo />
          <nav aria-label="Main" className="hidden lg:block">
            <ul className="flex items-center">
              {(["services", "products"] as const).map((key) => (
                <li key={key} onMouseEnter={() => hoverOpen(key)}>
                  <button
                    type="button"
                    aria-expanded={panel === key}
                    aria-controls={`menu-${key}`}
                    onClick={() => setPanel(panel === key ? null : key)}
                    className={cx(navItem, panel === key && "text-fg dark:text-fg")}
                  >
                    {key === "services" ? "Services" : "Products"}
                    <svg
                      viewBox="0 0 12 12"
                      className={cx("size-3 transition-transform", panel === key && "rotate-180")}
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      aria-hidden
                    >
                      <path d="M3 4.5 6 7.5 9 4.5" />
                    </svg>
                  </button>
                </li>
              ))}
              {simpleLinks.map((link) => {
                const active = pathname === link.href;
                return (
                  <li key={link.href} onMouseEnter={hoverClose}>
                    <Link
                      href={link.href}
                      aria-current={active ? "page" : undefined}
                      className={cx(navItem, active && "text-fg dark:text-fg")}
                    >
                      {link.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>
        </div>

        <div className="flex items-center gap-1.5">
          <ThemeToggle className="max-lg:hidden" />
          <a
            href={whatsappUrl()}
            target="_blank"
            rel="noopener noreferrer"
            data-analytics-label="whatsapp_click:header"
            className={buttonClass("ghost", "sm", "h-9 max-lg:hidden")}
          >
            <WhatsAppIcon className="size-4" />
            WhatsApp
          </a>
          <StartProjectButton location="header" size="sm" className="h-9" />
          <button
            type="button"
            className="grid size-9 place-items-center rounded-lg text-fg hover:bg-surface-2 lg:hidden"
            aria-expanded={mobileOpen}
            aria-controls="mobile-menu"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            onClick={() => setMobileOpen((v) => !v)}
          >
            <svg viewBox="0 0 16 16" className="size-4" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden>
              {mobileOpen ? <path d="M3 3l10 10M13 3L3 13" /> : <path d="M2 5h12M2 11h12" />}
            </svg>
          </button>
        </div>
      </div>

      {/* Desktop mega menus */}
      <div
        className={cx(
          "absolute inset-x-0 top-full hidden border-b border-line bg-canvas shadow-[0_24px_48px_-24px_rgb(0_0_0/0.5)] transition-[opacity,transform] duration-200 ease-out lg:block",
          panel ? "pointer-events-auto opacity-100" : "pointer-events-none -translate-y-1 opacity-0",
        )}
        onMouseEnter={() => window.clearTimeout(closeTimer.current)}
      >
        <div id="menu-services" hidden={panel !== "services"} className="mx-auto max-w-[1200px] px-6 py-6">
          <div className="grid grid-cols-3 gap-3">
            {serviceMenu.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="group flex flex-col overflow-hidden rounded-xl border border-line bg-surface transition-colors hover:border-line-strong"
              >
                <div className="relative h-36 overflow-hidden border-b border-line">
                  <Image
                    src={item.preview.src}
                    alt={item.preview.alt}
                    fill
                    sizes="380px"
                    className="object-cover object-top"
                  />
                </div>
                <div className="p-4">
                  <p className="text-xs text-faint">{item.tag}</p>
                  <p className="mt-1.5 text-[15px] font-medium text-fg">{item.label}</p>
                  <p className="mt-1 text-sm text-muted">{item.description}</p>
                </div>
              </Link>
            ))}
          </div>
          <div className="mt-4 flex items-center justify-between border-t border-line pt-4 text-sm text-muted">
            <span>Not sure what you need?</span>
            <button
              type="button"
              onClick={() => {
                setPanel(null);
                openDialog?.();
              }}
              className="font-medium text-fg hover:text-brand-text"
            >
              Start a project →
            </button>
          </div>
        </div>

        <div id="menu-products" hidden={panel !== "products"} className="mx-auto max-w-[1200px] px-6 py-6">
          <div className="grid grid-cols-2 gap-3">
            <ProductMenuItem
              href={routes.asteli}
              mark={<Image src="/v2/asteli-icon.png" alt="" width={36} height={36} className="rounded-lg" />}
              name={asteli.name}
              status={asteli.status}
              oneLiner={asteli.oneLiner}
              audience={asteli.audience}
            />
            <ProductMenuItem
              href={routes.reservli}
              mark={<ReservliMark className="size-9" />}
              name={reservli.name}
              status={reservli.status}
              oneLiner={reservli.oneLiner}
              audience={reservli.audience}
            />
          </div>
        </div>
      </div>

      {/* Mobile sheet */}
      <div
        id="mobile-menu"
        hidden={!mobileOpen}
        className="fixed inset-x-0 top-16 bottom-0 overflow-y-auto bg-canvas lg:hidden"
      >
        <nav aria-label="Mobile" className="flex min-h-full flex-col px-4 pt-4 pb-8">
          <MobileGroup title="Services">
            {serviceMenu.map((item) => (
              <MobileLink key={item.href} href={item.href} label={item.label} hint={item.tag} />
            ))}
          </MobileGroup>
          <MobileGroup title="Products">
            <MobileLink href={routes.asteli} label="Asteli" hint={asteli.status} />
            <MobileLink href={routes.reservli} label="Reservli" hint={reservli.status} />
          </MobileGroup>
          <MobileGroup title="Company">
            {simpleLinks.map((link) => (
              <MobileLink key={link.href} href={link.href} label={link.label} />
            ))}
            <MobileLink href={routes.contact} label="Contact" />
          </MobileGroup>

          <div className="mt-auto grid gap-2 pt-8">
            <div className="mb-2 flex items-center justify-between border-t border-line pt-4">
              <span className="text-sm text-muted">Theme</span>
              <ThemeToggle />
            </div>
            <a
              href={whatsappUrl()}
              target="_blank"
              rel="noopener noreferrer"
              data-analytics-label="whatsapp_click:mobile-menu"
              className={buttonClass("secondary", "lg")}
            >
              <WhatsAppIcon className="size-4 text-[#25D366]" />
              Message on WhatsApp
            </a>
            <StartProjectButton location="mobile-menu" step="form" size="lg">
              Fill in a form
            </StartProjectButton>
          </div>
        </nav>
      </div>
    </header>
  );
}

function ProductMenuItem({
  href,
  mark,
  name,
  status,
  oneLiner,
  audience,
}: {
  href: string;
  mark: React.ReactNode;
  name: string;
  status: string;
  oneLiner: string;
  audience: string;
}) {
  return (
    <Link
      href={href}
      className="flex items-start gap-4 rounded-xl border border-line bg-surface p-5 transition-colors hover:border-line-strong"
    >
      {mark}
      <div>
        <p className="flex items-center gap-2 text-[15px] font-medium text-fg">
          {name}
          <Tag marker>{status}</Tag>
        </p>
        <p className="mt-1 text-sm text-muted">{oneLiner}</p>
        <p className="mt-3 text-xs text-faint">For {audience.toLowerCase()}</p>
      </div>
    </Link>
  );
}

function MobileGroup({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="border-b border-line py-4">
      <p className="mb-1 text-xs text-faint">{title}</p>
      <ul>{children}</ul>
    </div>
  );
}

function MobileLink({ href, label, hint }: { href: string; label: string; hint?: string }) {
  return (
    <li>
      <Link href={href} className="flex min-h-11 items-center justify-between text-lg text-fg">
        {label}
        {hint ? <span className="text-xs text-faint">{hint}</span> : null}
      </Link>
    </li>
  );
}
