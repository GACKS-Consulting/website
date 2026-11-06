import Image from "next/image";
import Link from "next/link";
import { articles } from "@/lib/blog";
import { homeFaq } from "@/lib/faq";
import { routes } from "@/lib/navigation";
import { organization, whatsappUrl } from "@/lib/site";
import { visibleStats } from "@/lib/stats";
import { visibleTestimonials } from "@/lib/testimonials";
import { fishly, liveSites, selectedWork } from "@/lib/work";
import { AsteliMock } from "../asteli-mock";
import { ReservliPhone } from "../reservli-mock";
import { Reveal, RevealGroup, RevealItem } from "../reveal";
import { StartProjectButton, WhatsAppIcon } from "../start-project";
import { WebsiteCarousel } from "../website-carousel";
import { CountUp } from "../count-up";
import {
  ArrowLink,
  BrowserFrame,
  Container,
  Label,
  PhoneFrame,
  PlaceholderMark,
  Section,
  SectionHeading,
  Tag,
  TagLine,
  buttonClass,
  cx,
} from "../ui";

/* ------------------------------------------------------------------ */
/* 2. Proof bar                                                        */
/* ------------------------------------------------------------------ */

const clientLogos = [
  { src: "/v2/client-01.png", width: 117, height: 32, alt: "Computer Club" },
  { src: "/v2/client-02.png", width: 84, height: 28, alt: "Chill Travel & Tours" },
  { src: "/v2/client-03.png", width: 86, height: 38, alt: "Star Candle & Soap" },
];

export function ProofBar() {
  const stats = visibleStats();
  return (
    <section className="border-y border-line">
      <Container>
      <Reveal className="grid gap-10 py-10 lg:grid-cols-[1fr_auto] lg:items-center lg:gap-16">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:gap-10">
          <p className="max-w-[180px] text-sm text-muted">Trusted by businesses across Mauritius</p>
          <ul className="flex flex-wrap items-center gap-x-10 gap-y-4">
            {clientLogos.map((logo) => (
              <li key={logo.src}>
                <Image
                  src={logo.src}
                  alt={logo.alt}
                  width={logo.width}
                  height={logo.height}
                  className="h-7 w-auto opacity-60 transition-opacity duration-150 hover:opacity-100 dark:invert"
                />
              </li>
            ))}
          </ul>
        </div>
        {stats.length ? (
          <dl className="grid grid-cols-2 gap-x-10 gap-y-6 sm:grid-cols-3">
            {stats.map((stat) => (
              <div key={stat.label} title={`${stat.definition} As of ${stat.asOf}.`}>
                <dt className="sr-only">{stat.label}</dt>
                <dd>
                  <span className="block text-[28px] leading-none font-medium tracking-[-0.025em] text-fg tabular-nums">
                    <CountUp value={stat.value} />
                  </span>
                  <span className="mt-2 block text-[13px] text-faint">{stat.label}</span>
                </dd>
              </div>
            ))}
          </dl>
        ) : null}
      </Reveal>
      </Container>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* 3. Services overview                                                */
/* ------------------------------------------------------------------ */

export function ServicesOverview() {
  const cards = [
    {
      href: routes.websites,
      tag: "For SMEs",
      title: "Websites",
      cta: "Explore websites",
      span: "lg:col-span-5",
      body: "Hand-made websites and online stores that load fast and bring in enquiries. From Rs 8,500.",
      visual: (
        <Image
          src={liveSites[1].shot.src}
          alt={liveSites[1].shot.alt}
          width={liveSites[1].shot.width}
          height={liveSites[1].shot.height}
          sizes="(min-width: 768px) 560px, 100vw"
          className="absolute top-0 left-6 w-[150%] max-w-none rounded-tl-[10px] ring-1 ring-line-strong lg:w-[170%]"
        />
      ),
    },
    {
      href: routes.products,
      tag: "For SMEs",
      title: "Asteli & Reservli",
      cta: "Explore our products",
      span: "lg:col-span-7",
      body: "Ready-to-run software for shops, salons and barbers. Set up for you, supported locally.",
      visual: (
        <div className="absolute inset-x-6 top-0 flex gap-3">
          <div className="min-w-0 flex-1 overflow-hidden rounded-t-[10px] ring-1 ring-line-strong">
            <AsteliMock view="store" className="h-[300px]" />
          </div>
          <PhoneFrame className="w-[200px] shrink-0 rounded-b-none max-sm:hidden">
            <ReservliPhone />
          </PhoneFrame>
        </div>
      ),
    },
    {
      href: routes.custom,
      tag: "For enterprises",
      title: "Custom development",
      cta: "Explore custom development",
      span: "lg:col-span-7",
      body: "ERPs, platforms and mobile apps built around your operation and delivered in phases.",
      visual: (
        <Image
          src={fishly.shot.src}
          alt={fishly.shot.alt}
          width={fishly.shot.width}
          height={fishly.shot.height}
          sizes="(min-width: 768px) 560px, 100vw"
          className="absolute top-0 left-6 w-[130%] max-w-none rounded-tl-[10px] ring-1 ring-line-strong"
        />
      ),
    },
    {
      href: routes.design,
      tag: "For both",
      title: "Design",
      cta: "Explore design",
      span: "lg:col-span-5",
      body: "Brand identity, business materials and digital & print design that make you recognisable.",
      visual: (
        <Image
          src="https://assets.gacksconsulting.com/home/service-04-brand.webp"
          alt="Tripally brand guideline card designed by GACKS"
          width={289}
          height={267}
          sizes="320px"
          className="absolute top-0 left-1/2 w-[62%] max-w-[300px] -translate-x-1/2 rounded-t-lg"
        />
      ),
    },
  ];

  return (
    <Section id="services" bordered={false}>
      <Container>
        <SectionHeading label="What we do" title="Four ways we help." muted="Pick where you are" />
        <RevealGroup className="mt-14 grid gap-3 lg:grid-cols-12">
          {cards.map((card) => (
            <RevealItem key={card.title} className={cx("flex", card.span)}>
            <Link
              href={card.href}
              className="group flex flex-1 flex-col overflow-hidden rounded-[16px] bg-surface ring-1 ring-line transition-[box-shadow] duration-150 hover:ring-line-strong"
            >
              <div className="p-6 sm:p-8">
                <Tag>{card.tag}</Tag>
                <h3 className="mt-3 text-[22px] font-medium tracking-[-0.02em] text-fg">{card.title}</h3>
                <p className="mt-2 max-w-[440px] text-[15px] leading-relaxed text-muted">{card.body}</p>
                <p className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-fg">
                  {card.cta}
                  <span aria-hidden className="text-muted transition-[color,transform] duration-150 group-hover:translate-x-0.5 group-hover:text-fg">→</span>
                </p>
              </div>
              <div className="relative mt-auto h-[220px] overflow-hidden sm:h-[280px]">{card.visual}</div>
            </Link>
            </RevealItem>
          ))}
        </RevealGroup>
      </Container>
    </Section>
  );
}

/* ------------------------------------------------------------------ */
/* 6. Websites                                                         */
/* ------------------------------------------------------------------ */

const websiteTicks = ["Mobile-first", "Fast loading", "SEO set up", "English & French", "Online payments"];

export function Websites() {
  return (
    <Section id="websites">
      <Container>
        <SectionHeading
          label="Websites"
          title="Websites for Mauritian businesses."
          muted="Live, not mock-ups"
          action={<ArrowLink href={routes.workWebsites}>All website work</ArrowLink>}
        />
      </Container>

      <Reveal className="mt-14">
        <WebsiteCarousel sites={liveSites} />
      </Reveal>

      <Container>
        <Reveal className="mt-12 grid gap-8 rounded-[16px] bg-surface ring-1 ring-line p-6 sm:p-8 lg:grid-cols-[1fr_auto] lg:items-center">
          <div>
            <p className="text-[20px] leading-snug font-medium tracking-[-0.02em] text-fg">
              Packages from Rs 8,500. Online stores from Rs 19,500.
              <span className="text-muted"> Hosting & care from Rs 1,000/month.</span>
            </p>
            <TagLine items={websiteTicks} className="mt-4" />
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <StartProjectButton location="websites" service="websites">
              Get a website
            </StartProjectButton>
            <ArrowLink href={routes.websites}>See packages</ArrowLink>
          </div>
        </Reveal>
      </Container>
    </Section>
  );
}

/* ------------------------------------------------------------------ */
/* 7. Selected work                                                    */
/* ------------------------------------------------------------------ */

export function SelectedWork() {
  return (
    <Section id="work">
      <Container>
        <SectionHeading
          label="Selected work"
          title="Apps and platforms we've shipped"
          action={<ArrowLink href={routes.work}>View all work</ArrowLink>}
        />
        <RevealGroup as="ul" className="mt-14 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {selectedWork.map((project) => {
            return (
              <RevealItem
                as="li"
                key={project.slug}
                className="group flex flex-col overflow-hidden rounded-[16px] bg-surface ring-1 ring-line"
              >
                <div className="relative flex h-[280px] items-end justify-center overflow-hidden bg-surface-2/60">
                  {project.device === "desktop" ? (
                    <Image
                      src={project.shot.src}
                      alt={project.shot.alt}
                      width={project.shot.width}
                      height={project.shot.height}
                      sizes="(min-width: 1024px) 400px, 100vw"
                      className="absolute inset-x-6 top-6 w-[calc(100%-3rem)] rounded-t-lg border border-line-strong"
                    />
                  ) : project.slug === "buzz" || project.slug === "gently" ? (
                    <PhoneFrame className="absolute top-6 w-[46%] max-w-[190px]">
                      <Image
                        src={project.shot.src}
                        alt={project.shot.alt}
                        width={project.shot.width}
                        height={project.shot.height}
                        sizes="200px"
                        className="w-full"
                      />
                    </PhoneFrame>
                  ) : (
                    <Image
                      src={project.shot.src}
                      alt={project.shot.alt}
                      width={project.shot.width}
                      height={project.shot.height}
                      sizes="260px"
                      className="absolute top-4 h-[150%] w-auto"
                    />
                  )}
                </div>
                <div className="border-t border-line p-5">
                  <div className="flex items-center justify-between gap-3">
                    <p className="text-[15px] font-medium text-fg">{project.name}</p>
                    <span className="font-mono text-[11px] text-faint">{project.year}</span>
                  </div>
                  <p className="mt-1 text-sm leading-relaxed text-muted">{project.oneLiner}</p>
                  <TagLine items={project.tags} className="mt-3" />
                </div>
              </RevealItem>
            );
          })}
        </RevealGroup>
      </Container>
    </Section>
  );
}

/* ------------------------------------------------------------------ */
/* 8. Testimonials                                                     */
/* ------------------------------------------------------------------ */

export function Testimonials() {
  const items = visibleTestimonials();
  if (!items.length) return null;
  return (
    <Section id="clients">
      <Container>
        <SectionHeading label="Clients" title="In their words" />
        <RevealGroup as="ul" className="mt-14 grid gap-3 md:grid-cols-3">
          {items.map((t) => (
            <RevealItem
              as="li"
              key={t.company}
              className={cx(
                "flex flex-col rounded-[16px] bg-surface p-6 ring-1 sm:p-8",
                t.placeholder ? "ring-line-strong" : "ring-line",
              )}
            >
              {t.placeholder ? <PlaceholderMark>Placeholder</PlaceholderMark> : null}
              <blockquote className="mt-4 text-[17px] leading-relaxed text-fg">“{t.quote}”</blockquote>
              <div className="mt-auto flex items-center gap-3 pt-8">
                <span className="grid size-10 place-items-center rounded-full bg-surface-2 text-sm font-medium text-muted">
                  {t.company.charAt(0)}
                </span>
                <div>
                  <p className="text-sm font-medium text-fg">{t.name}</p>
                  <p className="text-sm text-muted">
                    {t.role}, {t.company}
                  </p>
                </div>
              </div>
            </RevealItem>
          ))}
        </RevealGroup>
      </Container>
    </Section>
  );
}

/* ------------------------------------------------------------------ */
/* 9. Why GACKS                                                        */
/* ------------------------------------------------------------------ */

const advantages = [
  ["Local team", "Based in Mauritius, in your time zone. We can meet in person."],
  ["Local payments", "MIPS online checkout on your store, and Juice, blink and my.t money recorded in Asteli."],
  ["Data protection", "Built with the Data Protection Act 2017 in mind: role-based access, and your data exportable on request."],
  ["Clear pricing in rupees", "Packages up front. Custom work quoted phase by phase."],
  ["We stay after launch", "Hosting, care plans and real support on WhatsApp."],
  ["English & French", "Sites and software for how Mauritius actually speaks."],
];

export function WhyGacks() {
  return (
    <Section id="why">
      <Container className="grid gap-14 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
        <Reveal>
          <Label className="mb-4">Why GACKS</Label>
          <h2 className="text-[30px] leading-[1.08] font-medium tracking-[-0.025em] text-balance text-fg sm:text-[44px]">
            Your business shouldn&apos;t have to adapt to its software
          </h2>
          <p className="mt-6 max-w-[520px] text-[17px] leading-[1.6] text-muted sm:text-lg">
            Most businesses we meet aren&apos;t short on software. They&apos;re drowning in it. We start
            from how you already work and build the technology around it, then we stay to look after it.
          </p>
          <div className="mt-8 flex flex-wrap gap-5">
            <ArrowLink href={routes.about}>About us</ArrowLink>
            <ArrowLink href="/blog/your-business-shouldnt-adapt-to-its-software">Read the article</ArrowLink>
          </div>
        </Reveal>
        <RevealGroup as="dl" className="grid border-t border-line sm:grid-cols-2">
          {advantages.map(([title, body]) => (
            <RevealItem key={title} className="border-b border-line py-6 sm:odd:pr-8 sm:even:border-l sm:even:pl-8">
              <dt className="text-[15px] font-medium text-fg">{title}</dt>
              <dd className="mt-1.5 text-sm leading-relaxed text-muted">{body}</dd>
            </RevealItem>
          ))}
        </RevealGroup>
      </Container>
    </Section>
  );
}

/* ------------------------------------------------------------------ */
/* 10. From the blog                                                   */
/* ------------------------------------------------------------------ */

const dateFormat = new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "short", year: "numeric" });

export function FromTheBlog() {
  const posts = [...articles].sort((a, b) => b.publishedAt.localeCompare(a.publishedAt)).slice(0, 3);
  return (
    <Section id="blog">
      <Container>
        <SectionHeading label="From the blog" title="How we think about software and brands" action={<ArrowLink href={routes.blog}>All articles</ArrowLink>} />
        <RevealGroup as="ul" className="mt-12 border-t border-line">
          {posts.map((post) => (
            <RevealItem as="li" key={post.slug} className="border-b border-line">
              <Link
                href={`/blog/${post.slug}`}
                className="group grid gap-2 py-6 sm:grid-cols-[140px_1fr_200px_24px] sm:items-center sm:gap-6"
              >
                <time dateTime={post.publishedAt} className="font-mono text-xs text-faint">
                  {dateFormat.format(new Date(post.publishedAt))}
                </time>
                <span className="text-[17px] font-medium tracking-[-0.01em] text-fg group-hover:text-brand-text">
                  {post.title}
                </span>
                <span className="text-sm text-muted">{post.category}</span>
                <span aria-hidden className="hidden text-muted sm:block">
                  →
                </span>
              </Link>
            </RevealItem>
          ))}
        </RevealGroup>
      </Container>
    </Section>
  );
}

/* ------------------------------------------------------------------ */
/* 11. FAQ                                                             */
/* ------------------------------------------------------------------ */

export function Faq() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: homeFaq.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: f.answer },
    })),
  };
  return (
    <Section id="faq">
      <Container className="grid gap-12 lg:grid-cols-[1fr_1.6fr] lg:gap-20">
        <div>
          <SectionHeading label="FAQ" title="Questions we hear a lot" />
          <p className="mt-5 text-[15px] text-muted">
            Something else?{" "}
            <Link href={routes.contact} className="text-fg underline decoration-line-strong underline-offset-4 hover:decoration-fg">
              Ask us directly
            </Link>
            .
          </p>
        </div>
        <Reveal className="border-t border-line">
          {homeFaq.map((f) => (
            <details key={f.question} className="group border-b border-line">
              <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-6 py-4 text-[16px] font-medium text-fg [&::-webkit-details-marker]:hidden">
                {f.question}
                <span aria-hidden className="text-xl leading-none font-light text-muted transition-transform duration-200 group-open:rotate-45">
                  +
                </span>
              </summary>
              <p className="max-w-[640px] pb-6 text-[15px] leading-relaxed text-muted">{f.answer}</p>
            </details>
          ))}
        </Reveal>
      </Container>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </Section>
  );
}

/* ------------------------------------------------------------------ */
/* 12. Final CTA                                                       */
/* ------------------------------------------------------------------ */

export function FinalCta() {
  const phone = organization.telephone.replace(/^\+230(\d{4})(\d{4})$/, "+230 $1 $2");
  return (
    <section className="pb-24 sm:pb-32">
      <Container>
        <Reveal className="relative overflow-hidden rounded-[20px] bg-surface px-6 py-16 text-center ring-1 ring-line sm:px-12 sm:py-24">
          <div className="relative">
            <h2 className="text-[32px] leading-[1.08] font-medium tracking-[-0.025em] text-fg sm:text-[48px]">
              Have a project in mind?
            </h2>
            <p className="mx-auto mt-4 max-w-[440px] text-[17px] text-muted">
              Tell us what you need. We usually reply the same working day.
            </p>
            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
              <a
                href={whatsappUrl()}
                target="_blank"
                rel="noopener noreferrer"
                data-analytics-label="whatsapp_click:final-cta"
                className={buttonClass("secondary", "lg")}
              >
                <WhatsAppIcon className="size-4 text-[#25D366]" />
                Message us on WhatsApp
              </a>
              <StartProjectButton location="final-cta" step="form" size="lg">
                Fill in a short form
              </StartProjectButton>
            </div>
            <p className="mt-8 font-mono text-xs text-faint">
              <a href={`mailto:${organization.email}`} className="hover:text-fg">
                {organization.email}
              </a>
              <span className="mx-3">·</span>
              <a href={`tel:${organization.telephone}`} className="hover:text-fg">
                {phone}
              </a>
            </p>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}

