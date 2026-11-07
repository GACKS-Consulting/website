import { useT, type T } from "@/lib/i18n";
import { routes } from "@/lib/navigation";
import { FinalCta, ProofBar, ServicesOverview } from "../home/sections";
import { Reveal, RevealGroup, RevealItem } from "../reveal";
import { StartProjectButton } from "../start-project";
import { PhilosophyQuote } from "./philosophy-quote";
import { ButtonLink, Container, Label, Section } from "../ui";

// v2 About page. Copy comes from the previous About page (who we are, our
// values, our philosophy), restated in the v2 voice.
// TODO: add team photos and names once available (plan §10).

const getValues = (t: T) => [
  {
    title: t("Business focused", "Axés sur votre activité"),
    body: t(
      "We work closely with you to understand how your business runs, then build the solution that fits it.",
      "Nous travaillons étroitement avec vous pour comprendre le fonctionnement de votre entreprise, puis nous construisons la solution qui lui correspond.",
    ),
    icon: (
      <>
        <circle cx="12" cy="12" r="10" />
        <path d="m16.24 7.76-1.8 5.41a2 2 0 0 1-1.27 1.27L7.76 16.24l1.8-5.41a2 2 0 0 1 1.27-1.27z" />
      </>
    ),
  },
  {
    title: t("Built to last", "Conçu pour durer"),
    body: t(
      "We ship products that hold up: maintainable, reliable and made to grow with you.",
      "Nous livrons des produits qui tiennent dans le temps : maintenables, fiables et faits pour évoluer avec vous.",
    ),
    icon: (
      <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
    ),
  },
  {
    title: t("Genuine impact", "Un impact réel"),
    body: t(
      "We measure our work by the difference it makes to your business, not by lines of code.",
      "Nous mesurons notre travail à la différence qu’il apporte à votre entreprise, pas au nombre de lignes de code.",
    ),
    icon: (
      <path d="M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z" />
    ),
  },
];

export function AboutPage() {
  const t = useT();
  const values = getValues(t);
  return (
    <div data-v2 className="bg-canvas text-fg">
      {/* Hero */}
      <section className="pt-28 pb-20 sm:pt-32 sm:pb-28">
        <Container>
          <h1
            className="rise max-w-[880px] text-[40px] leading-[1.05] font-medium tracking-[-0.03em] text-balance text-fg sm:text-[56px] lg:text-[64px]"
            style={{ animationDelay: "40ms" }}
          >
            {t("A Mauritian team building software that", "Une équipe mauricienne qui crée des logiciels")} <span className="text-brand-display">{t("lasts", "durables")}</span>
          </h1>
          <p
            className="rise mt-6 max-w-[640px] text-[17px] leading-[1.6] text-muted sm:text-lg dark:text-fg/80"
            style={{ animationDelay: "80ms" }}
          >
            {t(
              "We started as a group of university friends with one goal: to create things that last, products that leave an impact. Today we’re designers and developers building websites, software and brands for businesses across Mauritius.",
              "Nous avons commencé comme un groupe d’amis d’université avec un seul objectif : créer des choses qui durent, des produits qui laissent une empreinte. Aujourd’hui, nous sommes designers et développeurs, et nous créons des sites web, des logiciels et des marques pour des entreprises de tout Maurice.",
            )}
          </p>
          <div className="rise mt-10 flex flex-wrap gap-3" style={{ animationDelay: "120ms" }}>
            <StartProjectButton location="about-hero" size="lg" />
            <ButtonLink href={routes.work} variant="secondary" size="lg">
              {t("See our work", "Voir nos réalisations")}
            </ButtonLink>
          </div>
        </Container>
      </section>

      <ProofBar />

      <PhilosophyQuote />

      {/* Values */}
      <Section bordered={false}>
        <Container>
          <Reveal>
            <Label className="mb-4">{t("What we value", "Nos valeurs")}</Label>
            <h2 className="max-w-[680px] text-[32px] leading-[1.1] font-medium tracking-[-0.025em] text-balance text-fg sm:text-[44px]">
              {t("Three things every project has to get right", "Trois choses que chaque projet doit réussir")}
            </h2>
          </Reveal>
          <RevealGroup as="ul" className="mt-14 grid border-t border-line md:grid-cols-3">
            {values.map((value) => (
              <RevealItem
                as="li"
                key={value.title}
                className="border-b border-line py-8 md:border-b-0 md:pr-8 md:[&:not(:first-child)]:border-l md:[&:not(:first-child)]:pl-8"
              >
                <svg
                  viewBox="0 0 24 24"
                  className="size-5 text-brand-text"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden
                >
                  {value.icon}
                </svg>
                <p className="mt-4 text-[17px] font-medium text-fg">{value.title}</p>
                <p className="mt-2 text-[15px] leading-relaxed text-muted">{value.body}</p>
              </RevealItem>
            ))}
          </RevealGroup>
        </Container>
      </Section>

      <div className="border-t border-line">
        <ServicesOverview />
      </div>

      <FinalCta />
    </div>
  );
}
