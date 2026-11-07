import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { liveSites } from "@/lib/work";
import { routes } from "@/lib/navigation";
import { FinalCta } from "../home/sections";
import { Reveal, RevealGroup, RevealItem } from "../reveal";
import { StartProjectButton, WhatsAppIcon } from "../start-project";
import { WebsiteCarousel } from "../website-carousel";
import { ArrowLink, ButtonLink, Container, Label, Section, SectionHeading, buttonClass, cx } from "../ui";
import { whatsappUrl } from "@/lib/site";
import { BuildSteps } from "./build-steps";
import { SiteCycler } from "./site-cycler";

// v2 /websites. No prices on the page (being phased out): packages describe
// scope and end in a quote request.

function Icon({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={cx("size-5", className)}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      {children}
    </svg>
  );
}

const included = [
  {
    title: "Fast on every phone",
    body: "Most of your visitors are on mobile data. Every page is built to load quickly and work on any screen.",
    icon: <path d="M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z" />,
  },
  {
    title: "Search & AI optimised",
    body: "Set up to rank on Google and to be understood by AI assistants like ChatGPT: clean structure, metadata, structured data and a sitemap from day one.",
    icon: (
      <>
        <circle cx="11" cy="11" r="7" />
        <path d="m21 21-4.3-4.3" />
      </>
    ),
  },
  {
    title: "Designed for your brand",
    body: "A layout made around your business and your customers, never a template with your logo dropped in.",
    icon: (
      <>
        <path d="M15.7 4.3a2.4 2.4 0 0 1 3.4 3.4L7.5 19.3 3 21l1.7-4.5Z" />
        <path d="m14 6 4 4" />
      </>
    ),
  },
  {
    title: "Looked after by us",
    body: "Hosting, updates and changes handled by our team, with support on WhatsApp when you need it.",
    icon: <path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z" />,
  },
  {
    title: "Enquiries and payments",
    body: "Contact forms, WhatsApp buttons and, for stores, local payment providers so customers can act right away.",
    icon: (
      <>
        <rect width="20" height="14" x="2" y="5" rx="2" />
        <path d="M2 10h20" />
      </>
    ),
  },
  {
    title: "Multilingual",
    body: "English, French or both, so your site speaks the way your customers do.",
    icon: (
      <>
        <path d="m5 8 6 6M4 14l6-6 2-3M2 5h12M7 2h1M22 22l-5-10-5 10M14 18h6" />
      </>
    ),
  },
];

const packages = [
  {
    name: "Launch",
    blurb: "A single, focused page to put your business online.",
    features: ["One-page site, fully designed", "Works on every screen", "Contact form and WhatsApp button", "Basic search setup"],
  },
  {
    name: "Business",
    blurb: "A complete website that turns visitors into enquiries.",
    features: ["Up to 5–7 pages", "Search setup and metadata", "Analytics", "Unlimited revisions"],
    highlight: true,
  },
  {
    name: "Online store",
    blurb: "Your store runs on Asteli, our shop software: one system for the website and the shop counter.",
    features: [
      "Storefront in English and French",
      "Point of sale sharing the same stock",
      "Inventory, orders and deliveries",
      "Quotes, invoices and a live dashboard",
    ],
    asteli: true,
  },
];

export function WebsitesPage() {
  return (
    <div data-v2 className="bg-canvas text-fg">
      {/* Hero */}
      <section className="pt-28 pb-20 sm:pt-32 sm:pb-28">
        <Container>
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <h1 className="rise max-w-[760px] text-[40px] leading-[1.05] font-medium tracking-[-0.03em] text-balance text-fg sm:text-[56px] lg:text-[64px]">
                Websites that bring you <span className="text-brand-display">customers</span>
              </h1>
              <p
                className="rise mt-6 max-w-[560px] text-[17px] leading-[1.6] text-muted sm:text-lg dark:text-fg/80"
                style={{ animationDelay: "60ms" }}
              >
                Hand-made websites and online stores for Mauritian businesses, designed, built and looked after by
                our team. These are a few that are live right now.
              </p>
            </div>
            <div className="rise flex shrink-0 flex-wrap gap-3" style={{ animationDelay: "120ms" }}>
              <StartProjectButton location="websites-hero" service="websites" size="lg">
                Get a website
              </StartProjectButton>
              <ButtonLink href={routes.workWebsites} variant="secondary" size="lg">
                See all sites
              </ButtonLink>
            </div>
          </div>

          <div className="rise mt-12 sm:mt-16" style={{ animationDelay: "200ms" }}>
            <SiteCycler />
          </div>
        </Container>
      </section>

      {/* Included */}
      <Section>
        <Container>
          <SectionHeading label="What's included" title="Every site we build," muted="as standard" />
          <RevealGroup as="ul" className="mt-12 grid border-t border-line sm:grid-cols-2 lg:grid-cols-3">
            {included.map((item) => (
              <RevealItem
                as="li"
                key={item.title}
                className="border-b border-line py-7 sm:pr-8 lg:[&:not(:nth-child(3n+1))]:border-l lg:[&:not(:nth-child(3n+1))]:pl-8 max-lg:sm:even:border-l max-lg:sm:even:pl-8"
              >
                <Icon className="text-brand-text">{item.icon}</Icon>
                <p className="mt-4 text-[15px] font-medium text-fg">{item.title}</p>
                <p className="mt-1.5 text-sm leading-relaxed text-muted">{item.body}</p>
              </RevealItem>
            ))}
          </RevealGroup>
        </Container>
      </Section>

      {/* Process */}
      <Section>
        <Container>
          <SectionHeading label="How it works" title="Live in a few weeks," muted="in four steps" />
          <BuildSteps />
        </Container>
      </Section>

      {/* Packages */}
      <Section id="packages">
        <Container>
          <SectionHeading
            label="Packages"
            title="Three ways to start."
            muted="Every quote is fixed before we begin"
          />
          <RevealGroup as="ul" className="mt-12 grid gap-3 lg:grid-cols-3">
            {packages.map((p) =>
              "asteli" in p ? (
                <RevealItem
                  as="li"
                  key={p.name}
                  className="relative flex flex-col overflow-hidden rounded-[16px] bg-surface p-6 ring-1 ring-brand-display/40 sm:p-8"
                >
                  {/* Asteli glow, kept in the corner behind the logo */}
                  <span
                    aria-hidden
                    className="pointer-events-none absolute -top-24 -right-24 size-64 rounded-full bg-[radial-gradient(closest-side,var(--brand-display),transparent)] opacity-25"
                  />
                  {/* Asteli logo, then the package name */}
                  <div className="relative flex items-center gap-2.5">
                    <Image src="/v2/asteli-wordmark-dark.png" alt="Asteli" width={84} height={22} className="hidden h-7 w-auto dark:block" />
                    <Image src="/v2/asteli-wordmark.png" alt="Asteli" width={84} height={22} className="block h-7 w-auto dark:hidden" />
                  </div>
                  <p className="relative mt-6 text-[17px] font-medium text-fg">{p.name}</p>
                  <p className="relative mt-2 text-[15px] leading-relaxed text-muted">{p.blurb}</p>
                  <ul className="relative mt-6 grid gap-2.5 border-t border-line pt-6">
                    {p.features.map((f) => (
                      <li key={f} className="flex items-start gap-2.5 text-sm text-fg/85">
                        <Icon className="mt-0.5 size-4 shrink-0 text-brand-text">
                          <path d="m5 12 5 5L20 7" />
                        </Icon>
                        {f}
                      </li>
                    ))}
                  </ul>
                  <div className="relative mt-auto grid gap-3 pt-8">
                    <StartProjectButton location="websites-package-asteli" service="asteli" className="w-full">
                      Book an Asteli demo
                    </StartProjectButton>
                    <Link
                      href={routes.asteli}
                      className={cx(buttonClass("secondary", "md"), "group w-full gap-2")}
                    >
                      Explore Asteli
                      <span aria-hidden className="text-muted transition-[color,transform] duration-150 group-hover:translate-x-0.5 group-hover:text-fg">→</span>
                    </Link>
                  </div>
                </RevealItem>
              ) : (
              <RevealItem
                as="li"
                key={p.name}
                className={cx(
                  "flex flex-col rounded-[16px] p-6 ring-1 sm:p-8",
                  p.highlight ? "bg-surface-2 shadow-[var(--highlight)] ring-line-strong" : "bg-surface ring-line",
                )}
              >
                <p className="flex items-center gap-2 text-[17px] font-medium text-fg">
                  {p.name}
                  {p.highlight ? <span className="text-xs font-normal text-brand-text">Most popular</span> : null}
                </p>
                <p className="mt-2 text-[15px] leading-relaxed text-muted">{p.blurb}</p>
                <ul className="mt-6 grid gap-2.5 border-t border-line pt-6">
                  {p.features.map((f) => (
                    <li key={f} className="flex items-start gap-2.5 text-sm text-fg/85">
                      <Icon className="mt-0.5 size-4 shrink-0 text-brand-text">
                        <path d="m5 12 5 5L20 7" />
                      </Icon>
                      {f}
                    </li>
                  ))}
                </ul>
                <div className="mt-auto pt-8">
                  <StartProjectButton
                    location={`websites-package-${p.name.toLowerCase()}`}
                    service="websites"
                    variant={p.highlight ? "primary" : "secondary"}
                    className="w-full"
                  >
                    Get a quote
                  </StartProjectButton>
                </div>
              </RevealItem>
              ),
            )}
          </RevealGroup>

          <Reveal className="mt-3 flex flex-col gap-4 rounded-[16px] bg-surface p-6 ring-1 ring-line sm:flex-row sm:items-center sm:justify-between sm:px-8">
            <div>
              <Label>Something more specific?</Label>
              <p className="mt-2 text-[15px] text-muted">
                Booking systems, member areas, integrations: tell us what you need and we&apos;ll scope it.
              </p>
            </div>
            <a
              href={whatsappUrl("Hi GACKS, I'd like to discuss a website project.")}
              target="_blank"
              rel="noopener noreferrer"
              data-analytics-label="whatsapp_click:websites-packages"
              className={buttonClass("secondary", "md", "shrink-0")}
            >
              <WhatsAppIcon className="size-4 text-[#25D366]" />
              Talk to us on WhatsApp
            </a>
          </Reveal>
        </Container>
      </Section>

      {/* Recent launches */}
      <Section>
        <Container>
          <SectionHeading
            label="Recent launches"
            title={`${liveSites.length} sites, all live`}
            action={<ArrowLink href={routes.workWebsites}>View the portfolio</ArrowLink>}
          />
        </Container>
        <Reveal className="mt-12">
          <WebsiteCarousel sites={liveSites} />
        </Reveal>
      </Section>

      <FinalCta />
    </div>
  );
}
