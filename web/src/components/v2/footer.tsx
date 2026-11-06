import Link from "next/link";
import { footerColumns } from "@/lib/navigation";
import { organization, whatsappUrl } from "@/lib/site";
import { GacksLogo } from "./header";
import { ThemeToggle } from "./theme-toggle";
import { Container } from "./ui";

const socials = [
  ["Instagram", "https://www.instagram.com/gacksconsulting/"],
  ["Facebook", "https://www.facebook.com/profile.php?id=61591654810647"],
  ["TikTok", "https://www.tiktok.com/@gacksconsulting"],
  ["LinkedIn", "https://www.linkedin.com/company/gacks/"],
];

export function Footer() {
  const phone = organization.telephone.replace(/^\+230(\d{4})(\d{4})$/, "+230 $1 $2");
  return (
    <footer className="border-t border-line bg-canvas text-fg">
      <Container className="grid grid-cols-2 gap-x-6 gap-y-10 py-16 md:grid-cols-[1.4fr_repeat(4,1fr)] md:gap-12">
        <div className="col-span-2 md:col-span-1">
          <GacksLogo />
          <p className="mt-4 max-w-[240px] text-sm leading-relaxed text-muted">
            Websites, software and design, built in Mauritius.
          </p>
        </div>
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
              <a href={`mailto:${organization.email}`} className="break-all hover:text-fg">
                {organization.email}
              </a>
            </li>
            <li>
              <a href={`tel:${organization.telephone}`} className="hover:text-fg">
                {phone}
              </a>
            </li>
            <li>
              <a
                href={whatsappUrl()}
                target="_blank"
                rel="noopener noreferrer"
                data-analytics-label="whatsapp_click:footer"
                className="hover:text-fg"
              >
                WhatsApp
              </a>
            </li>
            <li className="text-faint">Based in Mauritius</li>
          </ul>
        </div>
      </Container>
      <Container className="flex flex-col gap-4 border-t border-line py-6 text-sm text-faint sm:flex-row sm:items-center sm:justify-between">
        <p>© {new Date().getFullYear()} GACKS. All rights reserved.</p>
        <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
          {socials.map(([label, href]) => (
            <a key={label} href={href} target="_blank" rel="noopener noreferrer" className="hover:text-fg">
              {label}
            </a>
          ))}
          <ThemeToggle />
        </div>
      </Container>
    </footer>
  );
}
