import type { ReactNode } from "react";
import Image from "next/image";
import { whatsappUrl } from "@/lib/site";
import { FinalCta } from "../home/sections";
import { Reveal, RevealGroup, RevealItem } from "../reveal";
import { StartProjectButton, WhatsAppIcon } from "../start-project";
import { ButtonLink, Container, Label, Section, SectionHeading, buttonClass, cx } from "../ui";
import { AnnotatedFlatlay } from "./annotated-flatlay";
import { DesignSteps } from "./design-steps";
import { IdentitySwitcher } from "./identity-switcher";

// v2 /design. The page has to show the craft it sells, so the hero is a live
// identity canvas and the rest is real work, read like a design review.
// No prices (being phased out): packages describe scope and end in a quote.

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

const disciplines = [
  {
    title: "Brand identity",
    items: ["Logo & wordmark", "Brand colours", "Typography system", "Brand guidelines"],
    icon: (
      <>
        <path d="M15.7 4.3a2.4 2.4 0 0 1 3.4 3.4L7.5 19.3 3 21l1.7-4.5Z" />
        <path d="m14 6 4 4" />
      </>
    ),
  },
  {
    title: "Business materials",
    items: ["Business cards", "Letterheads", "Email signatures", "Quotes & invoices"],
    icon: (
      <>
        <rect width="18" height="12" x="3" y="6" rx="2" />
        <path d="M7 10h4M7 14h7" />
      </>
    ),
  },
  {
    title: "Digital",
    items: ["Profile & cover graphics", "Post templates", "Story templates", "Ads"],
    icon: (
      <>
        <rect width="12" height="20" x="6" y="2" rx="2.5" />
        <path d="M10 18h4" />
      </>
    ),
  },
  {
    title: "Print",
    items: ["Billboards & posters", "Menus", "Brochures", "Packaging & stickers"],
    icon: (
      <>
        <path d="M6 9V3h12v6" />
        <rect width="20" height="9" x="2" y="9" rx="2" />
        <path d="M6 14h12v7H6z" />
      </>
    ),
  },
];

const materials = [
  { src: "/design/biz-cards.png", alt: "Piko business cards in blue and yellow", width: 743, height: 711, caption: "Business cards", brand: "Piko" },
  { src: "/design/biz-quotation.png", alt: "Moriva property quotation", width: 870, height: 995, caption: "Quotation", brand: "Moriva" },
  { src: "/design/biz-receipt.png", alt: "Lamer Table restaurant receipt", width: 1038, height: 1351, caption: "Receipt", brand: "Lamer Table" },
];

const outInTheWorld = [
  { src: "/design/print-billboard-lamer.png", alt: "Roadside billboard for Lamer Table: The coast is served", width: 1147, height: 760, caption: "Billboard", brand: "Lamer Table", cell: "lg:col-span-5", frame: "aspect-[1147/760]" },
  { src: "/design/print-social-phone.png", alt: "Piko Instagram post on a phone", width: 458, height: 686, caption: "Instagram post", brand: "Piko", cell: "lg:col-span-2", frame: "max-lg:aspect-[4/5] lg:flex-1" },
  { src: "/design/print-billboard-moriva.png", alt: "Moriva billboard: Find where you belong", width: 1225, height: 760, caption: "Billboard", brand: "Moriva", cell: "lg:col-span-5", frame: "aspect-[1147/760]" },
];

const packages = [
  {
    name: "Brand identity",
    blurb: "Start or renew your brand with all the essentials.",
    features: ["Two logo variants", "Colour palette", "Typography guide", "Brand guidelines", "Vector source files"],
    tag: "Start here",
  },
  {
    name: "Business essentials",
    blurb: "Everything you print or send, in your brand.",
    features: ["Business card", "Letterhead", "Email signature", "Quote and invoice templates", "Two revision rounds"],
  },
  {
    name: "Social starter",
    blurb: "What you need to get your social pages going.",
    features: ["Profile and cover graphics", "Three post templates", "Three story templates", "Two revision rounds", "Editable source files"],
  },
];

function Credit({ caption, brand }: { caption: string; brand: string }) {
  return (
    <p className="mt-3 flex items-center justify-between gap-3 text-[13px]">
      <span className="text-fg">{caption}</span>
      <span className="font-mono text-[11px] text-faint">{brand}</span>
    </p>
  );
}

export function DesignPage() {
  return (
    <div data-v2 className="bg-canvas text-fg">
      {/* Hero */}
      <section className="pt-28 pb-20 sm:pt-32 sm:pb-28">
        <Container>
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <h1 className="rise max-w-[760px] text-[40px] leading-[1.05] font-medium tracking-[-0.03em] text-balance text-fg sm:text-[56px] lg:text-[64px]">
                Make your business look <span className="text-brand-display">established</span>
              </h1>
              <p
                className="rise mt-6 max-w-[560px] text-[17px] leading-[1.6] text-muted sm:text-lg dark:text-fg/80"
                style={{ animationDelay: "60ms" }}
              >
                Logos, brand identities, business documents, social and print design. One look, carried to every place
                a customer meets you.
              </p>
            </div>
            <div className="rise flex shrink-0 flex-wrap gap-3" style={{ animationDelay: "120ms" }}>
              <StartProjectButton location="design-hero" service="design" size="lg">
                Start a design project
              </StartProjectButton>
              <ButtonLink href="#work" variant="secondary" size="lg">
                See the work
              </ButtonLink>
            </div>
          </div>

          <div className="rise mt-12 sm:mt-16" style={{ animationDelay: "200ms" }}>
            <IdentitySwitcher />
            <p className="mt-3 text-[13px] text-muted">Three identities from our studio. Switch between them and the whole kit follows.</p>
          </div>
        </Container>
      </section>

      {/* What we design */}
      <Section>
        <Container>
          <SectionHeading label="What we design" title="The same identity," muted="everywhere it shows up" />
          <RevealGroup as="ul" className="mt-12 grid grid-cols-2 border-t border-line lg:grid-cols-4">
            {disciplines.map((d) => (
              <RevealItem
                as="li"
                key={d.title}
                className="border-b border-line py-7 pr-4 sm:pr-8 lg:[&:not(:first-child)]:border-l lg:[&:not(:first-child)]:pl-8 max-lg:even:border-l max-lg:even:pl-4 max-lg:sm:even:pl-8"
              >
                <Icon className="text-brand-text">{d.icon}</Icon>
                <p className="mt-4 text-[15px] font-medium text-fg">{d.title}</p>
                <ul className="mt-3 grid gap-1.5">
                  {d.items.map((item) => (
                    <li key={item} className="text-sm text-muted">
                      {item}
                    </li>
                  ))}
                </ul>
              </RevealItem>
            ))}
          </RevealGroup>
        </Container>
      </Section>

      {/* Brand identity */}
      <Section id="branding">
        <Container>
          <SectionHeading label="Brand identity" title="Building your foundation first," muted="so everything after looks like you" />
          <AnnotatedFlatlay />
        </Container>
      </Section>

      {/* Business materials */}
      <Section id="business-materials">
        <Container>
          <SectionHeading label="Business materials" title="Every document on brand," muted="from the card to the invoice" />
          <RevealGroup as="div" className="mt-12 grid gap-6 sm:grid-cols-3">
            {materials.map((m) => (
              <RevealItem as="div" key={m.src}>
                <div className="relative aspect-square overflow-hidden rounded-[16px] bg-white ring-1 ring-line">
                  <Image src={m.src} alt={m.alt} fill sizes="(min-width: 640px) 33vw, 100vw" className="object-contain p-2" />
                </div>
                <Credit caption={m.caption} brand={m.brand} />
              </RevealItem>
            ))}
          </RevealGroup>
        </Container>
      </Section>

      {/* Digital & print */}
      <Section id="work">
        <Container>
          <SectionHeading label="Digital & print" wide title="Show up where your customers are," muted="on screens and by the roadside" />
          <RevealGroup as="div" className="mt-12 grid gap-6 lg:grid-cols-12">
            {outInTheWorld.map((w) => (
              <RevealItem as="div" key={w.src} className={cx("flex flex-col", w.cell)}>
                <div className={cx("relative overflow-hidden rounded-[16px] ring-1 ring-line", w.frame)}>
                  <Image src={w.src} alt={w.alt} fill sizes="(min-width: 1024px) 40vw, 100vw" className="object-cover" />
                </div>
                <Credit caption={w.caption} brand={w.brand} />
              </RevealItem>
            ))}
          </RevealGroup>
        </Container>
      </Section>

      {/* Process */}
      <Section>
        <Container>
          <SectionHeading label="How we work" title="From first chat to final files," muted="in four steps" />
          <DesignSteps />
        </Container>
      </Section>

      {/* Packages */}
      <Section id="packages">
        <Container>
          <SectionHeading label="Packages" wide title="Three ways to start." muted="Every quote is fixed before we begin" />
          <RevealGroup as="ul" className="mt-12 grid gap-3 lg:grid-cols-3">
            {packages.map((p) => (
              <RevealItem
                as="li"
                key={p.name}
                className={cx(
                  "flex flex-col rounded-[16px] p-6 ring-1 sm:p-8",
                  p.tag ? "bg-surface-2 shadow-[var(--highlight)] ring-line-strong" : "bg-surface ring-line",
                )}
              >
                <p className="flex items-center gap-2 text-[17px] font-medium text-fg">
                  {p.name}
                  {p.tag ? <span className="text-xs font-normal text-brand-text">{p.tag}</span> : null}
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
                    location={`design-package-${p.name.toLowerCase().replace(/\s+/g, "-")}`}
                    service="design"
                    variant={p.tag ? "primary" : "secondary"}
                    className="w-full"
                  >
                    Get a quote
                  </StartProjectButton>
                </div>
              </RevealItem>
            ))}
          </RevealGroup>

          <Reveal className="mt-3 flex flex-col gap-4 rounded-[16px] bg-surface p-6 ring-1 ring-line sm:flex-row sm:items-center sm:justify-between sm:px-8">
            <div>
              <Label>Something more specific?</Label>
              <p className="mt-2 text-[15px] text-muted">
                Menus, packaging, signage or a full rebrand: tell us what you need and we&apos;ll scope it.
              </p>
            </div>
            <a
              href={whatsappUrl("Hi GACKS, I'd like to discuss a design project.")}
              target="_blank"
              rel="noopener noreferrer"
              data-analytics-label="whatsapp_click:design-packages"
              className={buttonClass("secondary", "md", "shrink-0")}
            >
              <WhatsAppIcon className="size-4 text-[#25D366]" />
              Talk to us on WhatsApp
            </a>
          </Reveal>
        </Container>
      </Section>

      <FinalCta />
    </div>
  );
}
