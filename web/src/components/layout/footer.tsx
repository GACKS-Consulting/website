import Link from "next/link";
import SplitText from "@/components/SplitText";
import { CopyContactButton } from "@/components/layout/copy-contact-button";

// Artboard: a 1408-wide black slab with a 16px top radius, sitting in a 16px
// gutter. The oversized GACKS wordmark bleeds off the bottom edge and is
// clipped by the slab.

const footerLinks = [
  { href: "/websites", label: "Websites" },
  { href: "/design", label: "Design" },
  { href: "/software", label: "Software" },
  { href: "/portfolio", label: "Website Portfolio" },
  { href: "/portfolio/software", label: "Software Portfolio" },
  { href: "/blog", label: "Blog" },
  { href: "/about", label: "About Us" },
  { href: "/contact", label: "Contact" },
];

const socialLinks = [
  { href: "https://www.instagram.com/gacksconsulting", label: "Instagram" },
  {
    href: "https://www.facebook.com/profile.php?id=61591654810647",
    label: "Facebook",
  },
  { href: "https://www.tiktok.com/@gacksconsulting", label: "TikTok" },
  { href: "https://www.linkedin.com/company/gacks/", label: "LinkedIn" },
];

export function Footer() {
  return (
    // 5% gutters either side, so the slab is 90% of the viewport at any width.
    <footer className="px-[5%]">
      <div className="mx-auto w-full overflow-hidden rounded-t-2xl bg-[#111] sm:relative sm:pt-10 sm:pb-[20vw] lg:pb-[9vw]">
        <div className="flex min-h-[856px] flex-col items-center px-5 pt-[29px] pb-3 text-center sm:hidden">
          <nav aria-label="Footer navigation" className="w-full">
            <ul className="flex flex-col items-center gap-6">
              {footerLinks
                .filter((link) => link.label !== "Blog")
                .map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="font-sans text-2xl font-medium tracking-[-0.03em] text-white transition-colors duration-150 ease-out hover:text-white/70"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
            </ul>
          </nav>

          <div className="mt-[33px] h-px w-full bg-white/20" />

          <div className="mt-8 flex flex-col items-center">
            <div className="flex flex-col gap-[30px] font-sans text-2xl font-semibold tracking-[-0.02em] text-white">
              <a href="mailto:info@gacksconsulting.com">info@gacksconsulting.com</a>
              <a href="tel:+23058018214">+230 5801 8214</a>
            </div>

            <p className="mt-8 font-sans text-[23px] font-medium text-white/[0.37]">
              Based in Mauritius
            </p>
            <ul className="mt-[21px] flex flex-col items-center gap-[13px]">
              {socialLinks
                .filter((social) => social.label !== "LinkedIn")
                .map((social) => (
                  <li key={social.label}>
                    <a
                      href={social.href}
                      target="_blank"
                      rel="noreferrer"
                      className="font-sans text-[23px] font-medium text-white transition-colors duration-150 ease-out hover:text-white/70"
                    >
                      {social.label}
                    </a>
                  </li>
                ))}
            </ul>
          </div>

          <p className="mt-auto font-sans text-sm font-medium tracking-[-0.01em] text-white">
            © ALL RIGHTS RESERVED, 2026
          </p>
          <p className="mt-5 font-sans text-[89.7px] leading-none font-bold tracking-[-0.05em] text-white">
            GACKS
          </p>
        </div>

        <div className="hidden sm:contents">
        <div className="px-[4.4%]">
          <nav>
            <ul className="flex flex-wrap items-center gap-6 lg:justify-end">
              {footerLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="font-sans text-lg font-medium tracking-[-0.03em] text-white transition-colors duration-150 ease-out hover:text-white/70"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="mt-6 h-px w-full bg-white/20" />

          <div className="mt-7 flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex flex-col gap-3 font-sans text-xl font-semibold tracking-[-0.02em] text-white">
              <div className="flex items-center gap-2">
                <a
                  href="mailto:info@gacksconsulting.com"
                  className="transition-colors duration-150 ease-out hover:text-white/70"
                >
                  info@gacksconsulting.com
                </a>
                <CopyContactButton
                  value="info@gacksconsulting.com"
                  label="Email"
                />
              </div>
              <div className="flex items-center gap-2">
                <a
                  href="tel:+23058018214"
                  className="transition-colors duration-150 ease-out hover:text-white/70"
                >
                  +230 5801 8214
                </a>
                <CopyContactButton value="+230 5801 8214" label="Phone" />
              </div>
            </div>

            <div className="flex flex-col gap-3 lg:items-end">
              <p className="font-sans text-lg font-medium text-white/[0.37]">
                Based in Mauritius
              </p>
              <ul className="flex flex-wrap items-center gap-[13px]">
                {socialLinks.map((social, index) => (
                  <li
                    key={social.label}
                    className="flex items-center gap-[13px]"
                  >
                    <a
                      href={social.href}
                      target="_blank"
                      rel="noreferrer"
                      className="font-sans text-lg font-medium text-white transition-colors duration-150 ease-out hover:text-white/70"
                    >
                      {social.label}
                    </a>
                    {index < socialLinks.length - 1 ? (
                      <span
                        aria-hidden="true"
                        className="size-[5px] rounded-full bg-white"
                      />
                    ) : null}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <SplitText
          aria-hidden="true"
          text="GACKS"
          tag="p"
          splitType="chars"
          delay={90}
          duration={0.9}
          ease="power3.out"
          from={{ opacity: 0, y: 140 }}
          to={{ opacity: 1, y: 0 }}
          threshold={0.12}
          rootMargin="-30px"
          className="pointer-events-none absolute right-[1.8vw] -bottom-[4.2vw] font-sans text-[13.5vw] leading-none font-bold whitespace-nowrap text-white select-none"
        />

        {/* Below lg the wordmark is wide enough to run under this line, so the
            copyright is lifted clear of it instead of sitting on the edge. */}
        <p className="absolute bottom-[15vw] left-[4.4%] font-sans text-sm font-medium tracking-[-0.01em] text-white lg:bottom-5">
          © ALL RIGHTS RESERVED, 2026
        </p>
        </div>
      </div>
    </footer>
  );
}
