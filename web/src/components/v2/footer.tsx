import { Link } from "@/i18n/navigation";
import type { ReactNode } from "react";
import { getFooterColumns } from "@/lib/navigation";
import { useT } from "@/lib/i18n";
import { organization, whatsappGreeting, whatsappUrl } from "@/lib/site";
import { FooterWordmark } from "./footer-wordmark";
import { GacksLogo } from "./header";
import { LocalTime } from "./local-time";
import { ThemeToggle } from "./theme-toggle";
import { Container } from "./ui";

// v2 footer: a statement on the left, links on the right, and the GACKS
// wordmark set huge across the bottom, bleeding off the page. The yellow
// square from the logo stands in as its full stop; letters turn brand blue
// under the cursor.

// On hover each tile fades into its platform colour and the icon turns white
// (TikTok keeps its cyan and red split on black).
const socials: { label: string; href: string; bg: string; hover?: string; icon: ReactNode }[] = [
  {
    label: "Instagram",
    bg: "linear-gradient(45deg, #FEDA75 0%, #FA7E1E 25%, #D62976 50%, #962FBF 75%, #4F5BD5 100%)",
    href: "https://www.instagram.com/gacksconsulting/",
    icon: (
      <>
        <rect width="18" height="18" x="3" y="3" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r="0.6" fill="currentColor" />
      </>
    ),
  },
  {
    label: "Facebook",
    bg: "#1877F2",
    href: "https://www.facebook.com/profile.php?id=61591654810647",
    icon: <path d="M14 8h3V4h-3a4 4 0 0 0-4 4v3H7v4h3v6h4v-6h3l1-4h-4V8.5a.5.5 0 0 1 .5-.5Z" />,
  },
  {
    label: "TikTok",
    bg: "#000000",
    hover: "group-hover:[filter:drop-shadow(1px_1px_0_#FE2C55)_drop-shadow(-1px_-1px_0_#25F4EE)]",
    href: "https://www.tiktok.com/@gacksconsulting",
    icon: <path d="M14 3v11.5a3.5 3.5 0 1 1-3.5-3.5M14 3c.4 2.6 2.2 4.4 5 4.6" />,
  },
  {
    label: "LinkedIn",
    bg: "#0A66C2",
    href: "https://www.linkedin.com/company/gacks/",
    icon: (
      <>
        <rect width="18" height="18" x="3" y="3" rx="2" />
        <path d="M8 10v7M8 7v.01M12 17v-4a2 2 0 0 1 4 0v4M12 10v7" />
      </>
    ),
  },
];

export function Footer() {
  const t = useT();
  const footerColumns = getFooterColumns(t);
  const phone = organization.telephone.replace(/^\+230(\d{4})(\d{4})$/, "+230 $1 $2");
  return (
    <footer className="overflow-hidden border-t border-line bg-canvas text-fg">
      <Container className="grid gap-12 pt-16 pb-12 sm:pt-20 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-0">
        {/* Statement */}
        <div className="lg:border-r lg:border-line lg:pr-12">
          <GacksLogo />
          <p className="mt-8 max-w-[420px] text-[28px] leading-[1.15] font-medium tracking-[-0.025em] text-balance text-fg sm:text-[34px]">
            {t("Websites, software and design, built in", "Des sites web, des logiciels et du design, conçus à")}{" "}
            <span className="text-brand-display">{t("Mauritius", "Maurice")}</span>
          </p>
          <ul className="mt-8 flex gap-2">
            {socials.map((s) => (
              <li key={s.label}>
                <a
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  data-analytics-label={`social_click:footer:${s.label.toLowerCase()}`}
                  className="group relative grid size-11 place-items-center overflow-hidden rounded-[10px] bg-surface text-muted ring-1 ring-line transition-[color,box-shadow] duration-200 hover:text-white hover:ring-transparent"
                >
                  <span
                    aria-hidden
                    className="absolute inset-0 opacity-0 transition-opacity duration-200 ease-out group-hover:opacity-100"
                    style={{ background: s.bg }}
                  />
                  <svg viewBox="0 0 24 24" className={`relative size-[18px] transition-[filter] duration-200 ${s.hover ?? ""}`} fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                    {s.icon}
                  </svg>
                </a>
              </li>
            ))}
          </ul>
          <LocalTime className="mt-8 block text-sm text-muted" />
        </div>

        {/* Links */}
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-[1.2fr_0.8fr_0.8fr_1.5fr] lg:pl-12">
          {footerColumns.map((column) => (
            <div key={column.title}>
              <p className="text-[13px] text-faint">{column.title}</p>
              <ul className="mt-4 grid gap-2.5">
                {column.links.map((link) => (
                  <li key={link.label}>
                    <Link href={link.href} className="text-sm text-muted transition-colors hover:text-fg">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
          <div>
            <p className="text-[13px] text-faint">Contact</p>
            <ul className="mt-4 grid gap-2.5 text-sm text-muted">
              <li>
                <a href={`mailto:${organization.email}`} className="break-words transition-colors hover:text-fg">
                  {organization.email}
                </a>
              </li>
              <li>
                <a href={`tel:${organization.telephone}`} className="tabular-nums transition-colors hover:text-fg">
                  {phone}
                </a>
              </li>
              <li>
                <a
                  href={whatsappUrl(whatsappGreeting(t))}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-analytics-label="whatsapp_click:footer"
                  className="transition-colors hover:text-fg"
                >
                  WhatsApp
                </a>
              </li>
            </ul>
          </div>
        </div>
      </Container>

      {/* Above the wordmark, whose oversized letters reach up into this row */}
      <Container className="relative z-10 flex items-center justify-between gap-4 border-t border-line py-6 text-sm text-faint">
        <p className="flex flex-wrap items-center gap-x-5 gap-y-1">
          <span>© {new Date().getFullYear()} GACKS. {t("All rights reserved.", "Tous droits réservés.")}</span>
          <Link href="/privacy" className="transition-colors hover:text-fg">
            {t("Privacy policy", "Politique de confidentialité")}
          </Link>
        </p>
        <ThemeToggle placement="top" />
      </Container>

      {/* The wordmark, cut by the bottom of the page */}
      <Container>
        <FooterWordmark />
      </Container>
    </footer>
  );
}
