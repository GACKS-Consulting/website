"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Link } from "@/i18n/navigation";
import { usePathname } from "@/i18n/navigation";
import { routes, getServiceMenu, getSimpleLinks } from "@/lib/navigation";
import { getAsteli, getReservli } from "@/lib/products";
import { useT } from "@/lib/i18n";
import { whatsappUrl } from "@/lib/site";
import { LanguageSwitch } from "./language-switch";
import { ThemeToggle } from "./theme-toggle";
import { StartProjectButton, WhatsAppIcon } from "./start-project";
import { AnimatePresence, MotionConfig, motion } from "framer-motion";
import { buttonClass, cx, Wordmark } from "./ui";
import { ReservliMark } from "./reservli-mock";

type Panel = "services" | "products" | null;

export function GacksLogo() {
  const t = useT();
  return (
    <Link href="/" className="flex items-center gap-2" aria-label={t("GACKS home", "Accueil GACKS")}>
      <Wordmark />
    </Link>
  );
}

export function Header() {
  const t = useT();
  const pathname = usePathname();
  const serviceMenu = getServiceMenu(t);
  const simpleLinks = getSimpleLinks(t);
  const asteli = getAsteli(t);
  const reservli = getReservli(t);
  const [scrolled, setScrolled] = useState(false);
  const [panel, setPanel] = useState<Panel>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const closeTimer = useRef<number | undefined>(undefined);
  const openTimer = useRef<number | undefined>(undefined);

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

  // The bar only turns solid once the page has scrolled (or the mobile sheet
  // is open). Opening a dropdown never changes it: the menu floats instead.
  const solid = scrolled || mobileOpen;

  const navItem =
    "flex h-8 items-center gap-1 rounded-[8px] px-3 text-sm text-muted transition-[color,background-color] duration-150 hover:bg-surface-2/70 hover:text-fg dark:text-fg/90";

  return (
    <header
      className={cx(
        "fixed inset-x-0 top-0 z-50 border-b transition-[background-color,border-color] duration-300",
        solid ? "border-line bg-canvas" : "border-transparent bg-transparent",
      )}
      onMouseLeave={hoverClose}
    >
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-10 focus:rounded-lg focus:bg-fg focus:px-3 focus:py-2 focus:text-canvas"
      >
        {t("Skip to content", "Aller au contenu")}
      </a>
      <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between gap-4 px-4 sm:px-6">
        <GacksLogo />

        <div className="flex items-center gap-1.5">
          {/* Desktop nav, grouped on the right like the actions it leads to. */}
          <nav aria-label={t("Main", "Principale")} className="relative hidden lg:block">
            <ul className="flex items-center gap-0.5">
              {(["services", "products"] as const).map((key) => (
                <li key={key} onMouseEnter={() => hoverOpen(key)}>
                  <button
                    type="button"
                    aria-expanded={panel === key}
                    aria-controls="header-menu"
                    onClick={() => setPanel(panel === key ? null : key)}
                    className={cx(navItem, panel === key && "bg-surface-2/70 text-fg dark:text-fg")}
                  >
                    {key === "services" ? "Services" : t("Products", "Produits")}
                    <svg
                      viewBox="0 0 12 12"
                      className={cx("size-3 opacity-60 transition-transform duration-200", panel === key && "rotate-180")}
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
                const active = pathname === link.href || pathname.startsWith(`${link.href}/`);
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

            <MotionConfig reducedMotion="user">
              <AnimatePresence>
                {panel ? (
                  <motion.div
                    id="header-menu"
                    initial={{ opacity: 0, y: -4, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -4, scale: 0.98 }}
                    transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
                    onMouseEnter={() => window.clearTimeout(closeTimer.current)}
                    className="absolute top-full left-0 origin-top-left pt-3"
                  >
                    <div className="w-[560px] overflow-hidden rounded-[14px] bg-surface shadow-[0_24px_64px_-24px_rgb(0_0_0/0.55)] ring-1 ring-line-strong">
                      <AnimatePresence mode="wait" initial={false}>
                        <motion.div
                          key={panel}
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          exit={{ opacity: 0 }}
                          transition={{ duration: 0.12 }}
                        >
                          {panel === "services" ? (
                            <>
                              <ul className="grid gap-0.5 p-2">
                                {serviceMenu.map((item, i) => (
                                  <MenuItem
                                    key={item.href}
                                    href={item.href}
                                    icon={<MenuIcon tone={SERVICE_TONES[i]}>{SERVICE_ICONS[i]}</MenuIcon>}
                                    title={item.label}
                                    meta={item.href === routes.design ? item.tag : undefined}
                                    description={item.description}
                                  />
                                ))}
                              </ul>
                              <MenuFooter>
                                <span>{t("Not sure what you need?", "Vous ne savez pas ce qu’il vous faut ?")}</span>
                                <Link
                                  href={routes.contact}
                                  onClick={() => setPanel(null)}
                                  className="font-medium text-fg transition-colors duration-150 hover:text-brand-text"
                                >
                                  {t("Start a project", "Lancer un projet")} →
                                </Link>
                              </MenuFooter>
                            </>
                          ) : (
                            <>
                              <ul className="grid gap-0.5 p-2">
                                <MenuItem
                                  href={routes.asteli}
                                  icon={<Image src="/v2/asteli-icon.png" alt="" width={32} height={32} className="size-8 rounded-[8px]" />}
                                  title={asteli.name}
                                  meta={asteli.status}
                                  description={asteli.oneLiner}
                                />
                                <MenuItem
                                  href={routes.reservli}
                                  icon={<ReservliMark className="size-8 rounded-[8px] text-[13px]" />}
                                  title={reservli.name}
                                  meta={reservli.status}
                                  description={reservli.oneLiner}
                                />
                              </ul>
                            </>
                          )}
                        </motion.div>
                      </AnimatePresence>
                    </div>
                  </motion.div>
                ) : null}
              </AnimatePresence>
            </MotionConfig>
          </nav>

          <span aria-hidden className="mx-2 hidden h-4 w-px bg-line-strong lg:block" />
          <ThemeToggle className="max-lg:hidden dark:text-fg/90" />
          <LanguageSwitch className="ml-1 max-lg:hidden" />
          <a
            href={whatsappUrl()}
            target="_blank"
            rel="noopener noreferrer"
            data-analytics-label="whatsapp_click:header"
            aria-label="WhatsApp"
            className="grid size-9 place-items-center rounded-lg text-muted transition-colors duration-150 hover:bg-surface-2 hover:text-fg max-lg:hidden dark:text-fg/90"
          >
            <WhatsAppIcon className="size-4" />
          </a>
          <StartProjectButton location="header" size="sm" className="ml-1.5 h-8" />
          <button
            type="button"
            className="grid size-9 place-items-center rounded-lg text-fg hover:bg-surface-2 lg:hidden"
            aria-expanded={mobileOpen}
            aria-controls="mobile-menu"
            aria-label={mobileOpen ? t("Close menu", "Fermer le menu") : t("Open menu", "Ouvrir le menu")}
            onClick={() => setMobileOpen((v) => !v)}
          >
            <svg viewBox="0 0 16 16" className="size-4" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden>
              {mobileOpen ? <path d="M3 3l10 10M13 3L3 13" /> : <path d="M2 5h12M2 11h12" />}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile sheet */}
      <div
        id="mobile-menu"
        hidden={!mobileOpen}
        className="fixed inset-x-0 top-16 bottom-0 overflow-y-auto bg-canvas lg:hidden"
      >
        <nav aria-label={t("Mobile", "Mobile")} className="flex min-h-full flex-col px-4 pt-4 pb-8">
          <MobileGroup title="Services">
            {serviceMenu.map((item) => (
              <MobileLink key={item.href} href={item.href} label={item.label} hint={item.href === routes.design ? item.tag : undefined} />
            ))}
          </MobileGroup>
          <MobileGroup title={t("Products", "Produits")}>
            <MobileLink href={routes.asteli} label="Asteli" hint={asteli.status} />
            <MobileLink href={routes.reservli} label="Reservli" hint={reservli.status} />
          </MobileGroup>
          <MobileGroup title={t("Company", "Entreprise")}>
            {simpleLinks.map((link) => (
              <MobileLink key={link.href} href={link.href} label={link.label} />
            ))}
            <MobileLink href={routes.contact} label="Contact" />
          </MobileGroup>

          <div className="mt-auto grid gap-2 pt-8">
            <div className="mb-2 flex items-center justify-between border-t border-line pt-4">
              <span className="text-sm text-muted">{t("Theme", "Thème")}</span>
              <ThemeToggle />
            </div>
            <div className="mb-2 flex items-center justify-between">
              <span className="text-sm text-muted">{t("Language", "Langue")}</span>
              <LanguageSwitch />
            </div>
            <a
              href={whatsappUrl()}
              target="_blank"
              rel="noopener noreferrer"
              data-analytics-label="whatsapp_click:mobile-menu"
              className={buttonClass("secondary", "lg")}
            >
              <WhatsAppIcon className="size-4 text-[#25D366]" />
              {t("Message on WhatsApp", "Écrire sur WhatsApp")}
            </a>
            <StartProjectButton location="mobile-menu" size="lg">
              {t("Fill in a form", "Remplir un formulaire")}
            </StartProjectButton>
          </div>
        </nav>
      </div>
    </header>
  );
}

// Line icons for the Services menu, in serviceMenu order: browser, layers, pen.
const SERVICE_ICONS = [
  <><rect key="a" width="20" height="16" x="2" y="4" rx="2" /><path key="b" d="M2 9h20M6 6.5h.01M9 6.5h.01" /></>,
  <><path key="a" d="m12 2 9 5-9 5-9-5 9-5Z" /><path key="b" d="m3 12 9 5 9-5M3 17l9 5 9-5" /></>,
  <><path key="a" d="M15.7 4.3a2.4 2.4 0 0 1 3.4 3.4L7.5 19.3 3 21l1.7-4.5Z" /><path key="b" d="m14 6 4 4" stroke="#FFD60A" /></>,
];

// Tiles in the logo palette: white on blue, ink on yellow,
// and white on ink with a yellow nib.
const SERVICE_TONES = [
  "bg-[#1B46F4] text-white",
  "bg-[#FFD60A] text-[#111111]",
  "bg-[#111111] text-white ring-1 ring-white/10",
];

function MenuIcon({ tone, children }: { tone: string; children: React.ReactNode }) {
  return (
    <span
      className={cx(
        "grid size-8 place-items-center rounded-[8px] shadow-[inset_0_1px_0_rgb(255_255_255/0.22),0_1px_2px_rgb(0_0_0/0.25)] transition-transform duration-150 ease-out group-hover:-rotate-6",
        tone,
      )}
    >
      <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
        {children}
      </svg>
    </span>
  );
}

function MenuItem({
  href,
  icon,
  title,
  meta,
  description,
}: {
  href: string;
  icon: React.ReactNode;
  title: string;
  meta?: string;
  description: string;
}) {
  return (
    <li>
      <Link
        href={href}
        className="group grid grid-cols-[32px_minmax(0,1fr)] gap-3 rounded-[10px] p-3 transition-colors duration-150 hover:bg-surface-2/70"
      >
        {icon}
        <span>
          <span className="flex items-baseline gap-2">
            <span className="text-sm font-medium text-fg">{title}</span>
            {meta && <span className="text-xs text-faint">{meta}</span>}
          </span>
          <span className="mt-0.5 block text-[13px] leading-relaxed text-muted">{description}</span>
        </span>
      </Link>
    </li>
  );
}

function MenuFooter({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex items-center justify-between gap-4 border-t border-line bg-surface-2/40 px-5 py-3 text-[13px] text-muted">
      {children}
    </div>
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
