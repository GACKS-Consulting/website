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
  Marker,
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
          <dl className="grid grid-cols-3 gap-x-4 sm:gap-x-10">
            {stats.map((stat) => (
              <div key={stat.label} title={`${stat.definition} As of ${stat.asOf}.`}>
                <dt className="sr-only">{stat.label}</dt>
                <dd>
                  <span className="block text-[22px] leading-none font-medium tracking-[-0.025em] text-fg tabular-nums sm:text-[28px]">
                    <CountUp value={stat.value} />
                  </span>
                  <span className="mt-2 block text-xs text-faint sm:text-[13px]">{stat.label}</span>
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

/** "All website work" as a small button that previews the real sites behind it. */
function AllWebsitesLink() {
  return (
    <Link
      href={routes.workWebsites}
      className={cx(buttonClass("secondary", "md"), "group h-11 gap-3 pr-4 pl-2")}
    >
      <span className="flex -space-x-2" aria-hidden>
        {liveSites.slice(0, 4).map((site) => (
          <Image
            key={site.slug}
            src={site.shot.src}
            alt=""
            width={64}
            height={64}
            sizes="28px"
            className="size-7 rounded-[7px] object-cover object-left-top ring-2 ring-surface-2"
          />
        ))}
      </span>
      All website work
      <span aria-hidden className="text-muted transition-[color,transform] duration-150 group-hover:translate-x-0.5 group-hover:text-fg">
        →
      </span>
    </Link>
  );
}

export function Websites() {
  return (
    <Section id="websites">
      <Container>
        <SectionHeading
          label="Websites"
          title="Websites built for Mauritian businesses"
          action={<AllWebsitesLink />}
        />
      </Container>

      <Reveal className="mt-14">
        <WebsiteCarousel sites={liveSites} />
      </Reveal>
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
        <RevealGroup as="ul" className="mt-10 sm:mt-14 -mx-4 flex snap-x snap-mandatory scroll-px-4 gap-3 overflow-x-auto px-4 pt-1 pb-2 [scrollbar-width:none] sm:mx-0 sm:grid sm:overflow-visible sm:px-0 sm:pt-0 sm:pb-0 [&::-webkit-scrollbar]:hidden sm:grid-cols-2 lg:grid-cols-3">
          {selectedWork.map((project) => {
            return (
              <RevealItem
                as="li"
                key={project.slug}
                className="group flex w-[82vw] shrink-0 snap-start flex-col overflow-hidden rounded-[16px] bg-surface ring-1 ring-line sm:w-auto"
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
        <RevealGroup as="ul" className="mt-10 sm:mt-14 -mx-4 flex snap-x snap-mandatory scroll-px-4 gap-3 overflow-x-auto px-4 pt-1 pb-2 [scrollbar-width:none] sm:mx-0 sm:grid sm:overflow-visible sm:px-0 sm:pt-0 sm:pb-0 [&::-webkit-scrollbar]:hidden md:grid-cols-3">
          {items.map((t) => (
            <RevealItem
              as="li"
              key={t.company}
              className={cx(
                "flex w-[82vw] shrink-0 snap-start flex-col rounded-[16px] bg-surface p-6 ring-1 sm:w-auto sm:p-8",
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

// Line icons in the Lucide style (24px grid, 1.5 stroke).
const icon = {
  pin: <><path d="M20 10c0 4.99-5.54 10.19-7.4 11.8a1 1 0 0 1-1.2 0C9.54 20.19 4 14.99 4 10a8 8 0 0 1 16 0" /><circle cx="12" cy="10" r="3" /></>,
  card: <><rect width="20" height="14" x="2" y="5" rx="2" /><path d="M2 10h20" /></>,
  shield: <><path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" /><path d="m9 12 2 2 4-4" /></>,
  note: <><rect width="20" height="12" x="2" y="6" rx="2" /><circle cx="12" cy="12" r="2" /><path d="M6 12h.01M18 12h.01" /></>,
  chat: <path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z" />,
  languages: <><path d="m5 8 6 6" /><path d="m4 14 6-6 2-3" /><path d="M2 5h12" /><path d="M7 2h1" /><path d="m22 22-5-10-5 10" /><path d="M14 18h6" /></>,
  book: <><path d="M12 7v14" /><path d="M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z" /></>,
};

function Icon({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={cx("size-[18px]", className)} fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      {children}
    </svg>
  );
}

const advantages: { title: string; body: string; icon: React.ReactNode }[] = [
  { title: "Local team", body: "Our team is available to come and meet you in person.", icon: icon.pin },
  { title: "Local payments", body: "We work with multiple providers so your business gets its preferred payment processor.", icon: icon.card },
  { title: "Data protection", body: "Built with the Data Protection Act 2017 in mind.", icon: icon.shield },
  { title: "Clear pricing in Mauritian Rupees (Rs)", body: "Packages up front. Custom work quoted phase by phase.", icon: icon.note },
  { title: "We stay after launch", body: "Hosting, care plans and real support on WhatsApp.", icon: icon.chat },
  { title: "Multilingual", body: "Our team speaks English, Creole and French, so you can work with us in the language you prefer.", icon: icon.languages },
];

const whyArticle = articles.find((a) => a.slug === "your-business-shouldnt-adapt-to-its-software");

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
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href={routes.about} className={cx(buttonClass("secondary", "lg"), "group")}>
              About us
              <span aria-hidden className="text-muted transition-[color,transform] duration-150 group-hover:translate-x-0.5 group-hover:text-fg">→</span>
            </Link>
            <Link
              href="/blog/your-business-shouldnt-adapt-to-its-software"
              className={cx(buttonClass("ghost", "lg"), "group gap-2.5 px-3 text-fg ring-1 ring-line hover:ring-line-strong max-[380px]:px-2.5")}
            >
              <Icon className="text-brand-text">{icon.book}</Icon>
              Read the article
              {whyArticle ? <span className="font-mono text-xs text-faint max-[400px]:hidden">{whyArticle.readMinutes} min</span> : null}
            </Link>
          </div>
        </Reveal>
        <RevealGroup as="ul" className="grid border-t border-line sm:grid-cols-2">
          {advantages.map((item) => (
            <RevealItem
              as="li"
              key={item.title}
              className="border-b border-line py-5 sm:py-7 sm:odd:pr-8 sm:even:border-l sm:even:pl-8"
            >
              <Icon className="size-5 text-brand-text">{item.icon}</Icon>
              <p className="mt-4 text-[15px] font-medium text-fg">{item.title}</p>
              <p className="mt-1.5 text-sm leading-relaxed text-muted">{item.body}</p>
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
        <Reveal className="grid gap-12 overflow-hidden rounded-[20px] bg-surface p-6 ring-1 ring-line sm:p-12 lg:grid-cols-[minmax(0,1fr)_460px] lg:gap-16">
          <div>
            <h2 className="text-[32px] leading-[1.08] font-medium tracking-[-0.025em] text-balance text-fg sm:text-[44px]">
              Have a project in mind?
            </h2>
            <p className="mt-4 max-w-[440px] text-[17px] leading-[1.6] text-muted">
              Tell us what you need. We usually reply the same working day.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <StartProjectButton location="final-cta" step="form" size="lg">
                Fill in a short form
              </StartProjectButton>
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
            </div>
            <p className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted">
              <a
                href={`mailto:${organization.email}`}
                className="inline-flex items-center gap-2 transition-colors duration-150 hover:text-fg"
              >
                <Icon className="size-4 text-faint">
                  <rect width="20" height="16" x="2" y="4" rx="2" />
                  <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                </Icon>
                {organization.email}
              </a>
              <a
                href={`tel:${organization.telephone}`}
                className="inline-flex items-center gap-2 tabular-nums transition-colors duration-150 hover:text-fg"
              >
                <Icon className="size-4 text-faint">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                </Icon>
                {phone}
              </a>
            </p>
          </div>
          {/* Reserved for an illustration later. */}
          <div aria-hidden className="hidden lg:block" />
        </Reveal>
      </Container>
    </section>
  );
}
