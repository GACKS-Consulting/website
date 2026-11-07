import type { ReactNode } from "react";
import Image from "next/image";
import { Link } from "@/i18n/navigation";
import { getLiveSites } from "@/lib/work";
import { useT, type T } from "@/lib/i18n";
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

const getIncluded = (t: T) => [
  {
    title: t("Fast on every phone", "Rapide sur tous les téléphones"),
    body: t(
      "Most of your visitors are on mobile data. Every page is built to load quickly and work on any screen.",
      "La plupart de vos visiteurs utilisent les données mobiles. Chaque page est conçue pour se charger vite et fonctionner sur tous les écrans.",
    ),
    icon: <path d="M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z" />,
  },
  {
    title: t("Search & AI optimised", "Optimisé pour la recherche et l’IA"),
    body: t(
      "Set up to rank on Google and to be understood by AI assistants like ChatGPT: clean structure, metadata, structured data and a sitemap from day one.",
      "Conçu pour bien se classer sur Google et être compris par les assistants IA comme ChatGPT : structure claire, métadonnées, données structurées et plan du site dès le premier jour.",
    ),
    icon: (
      <>
        <circle cx="11" cy="11" r="7" />
        <path d="m21 21-4.3-4.3" />
      </>
    ),
  },
  {
    title: t("Designed for your brand", "Conçu pour votre marque"),
    body: t(
      "A layout made around your business and your customers, never a template with your logo dropped in.",
      "Une mise en page pensée autour de votre activité et de vos clients, jamais un modèle auquel on ajoute votre logo.",
    ),
    icon: (
      <>
        <path d="M15.7 4.3a2.4 2.4 0 0 1 3.4 3.4L7.5 19.3 3 21l1.7-4.5Z" />
        <path d="m14 6 4 4" />
      </>
    ),
  },
  {
    title: t("Looked after by us", "Suivi par nos soins"),
    body: t(
      "Hosting, updates and changes handled by our team, with support on WhatsApp when you need it.",
      "Hébergement, mises à jour et modifications pris en charge par notre équipe, avec un support sur WhatsApp quand vous en avez besoin.",
    ),
    icon: <path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z" />,
  },
  {
    title: t("Enquiries and payments", "Demandes et paiements"),
    body: t(
      "Contact forms, WhatsApp buttons and, for stores, local payment providers so customers can act right away.",
      "Formulaires de contact, boutons WhatsApp et, pour les boutiques, prestataires de paiement locaux : vos clients peuvent passer à l’action tout de suite.",
    ),
    icon: (
      <>
        <rect width="20" height="14" x="2" y="5" rx="2" />
        <path d="M2 10h20" />
      </>
    ),
  },
  {
    title: t("Multilingual", "Multilingue"),
    body: t(
      "English, French or both, so your site speaks the way your customers do.",
      "Anglais, français ou les deux : votre site parle comme vos clients.",
    ),
    icon: (
      <>
        <path d="m5 8 6 6M4 14l6-6 2-3M2 5h12M7 2h1M22 22l-5-10-5 10M14 18h6" />
      </>
    ),
  },
];

const getPackages = (t: T) => [
  {
    id: "launch",
    name: t("Launch", "Lancement"),
    blurb: t("A single, focused page to put your business online.", "Une seule page, ciblée, pour mettre votre entreprise en ligne."),
    features: [
      t("One-page site, fully designed", "Site d’une page, entièrement conçu"),
      t("Works on every screen", "Fonctionne sur tous les écrans"),
      t("Contact form and WhatsApp button", "Formulaire de contact et bouton WhatsApp"),
      t("Basic search setup", "Référencement de base"),
    ],
  },
  {
    id: "business",
    name: t("Business", "Entreprise"),
    blurb: t("A complete website that turns visitors into enquiries.", "Un site complet qui transforme les visiteurs en demandes."),
    features: [
      t("Up to 5–7 pages", "Jusqu’à 5 à 7 pages"),
      t("Search setup and metadata", "Référencement et métadonnées"),
      t("Analytics", "Statistiques"),
      t("Unlimited revisions", "Révisions illimitées"),
    ],
    highlight: true,
  },
  {
    id: "online-store",
    name: t("Online store", "Boutique en ligne"),
    blurb: t(
      "Your store runs on Asteli, our shop software: one system for the website and the shop counter.",
      "Votre boutique fonctionne sur Asteli, notre logiciel pour boutiques : un seul système pour le site web et le comptoir.",
    ),
    features: [
      t("Storefront in English and French", "Vitrine en anglais et en français"),
      t("Point of sale sharing the same stock", "Point de vente partageant le même stock"),
      t("Inventory, orders and deliveries", "Inventaire, commandes et livraisons"),
      t("Quotes, invoices and a live dashboard", "Devis, factures et tableau de bord en direct"),
    ],
    asteli: true,
  },
];

export function WebsitesPage() {
  const t = useT();
  const liveSites = getLiveSites(t);
  const included = getIncluded(t);
  const packages = getPackages(t);
  return (
    <div data-v2 className="bg-canvas text-fg">
      {/* Hero */}
      <section className="pt-28 pb-20 sm:pt-32 sm:pb-28">
        <Container>
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <h1 className="rise max-w-[760px] text-[40px] leading-[1.05] font-medium tracking-[-0.03em] text-balance text-fg sm:text-[56px] lg:text-[64px]">
                {t("Websites that bring you", "Des sites web qui vous apportent des")} <span className="text-brand-display">{t("customers", "clients")}</span>
              </h1>
              <p
                className="rise mt-6 max-w-[560px] text-[17px] leading-[1.6] text-muted sm:text-lg dark:text-fg/80"
                style={{ animationDelay: "60ms" }}
              >
                {t(
                  "Hand-made websites and online stores for Mauritian businesses, designed, built and looked after by our team. These are a few that are live right now.",
                  "Des sites web et des boutiques en ligne faits main pour les entreprises mauriciennes, conçus, développés et suivis par notre équipe. Voici quelques-uns de ceux qui sont en ligne en ce moment.",
                )}
              </p>
            </div>
            <div className="rise flex shrink-0 flex-wrap gap-3" style={{ animationDelay: "120ms" }}>
              <StartProjectButton location="websites-hero" service="websites" size="lg">
                {t("Get a website", "Obtenir un site web")}
              </StartProjectButton>
              <ButtonLink href={routes.workWebsites} variant="secondary" size="lg">
                {t("See all sites", "Voir tous les sites")}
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
          <SectionHeading label={t("What’s included", "Ce qui est inclus")} title={t("Every site we build,", "Chaque site que nous créons,")} muted={t("as standard", "de série")} />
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
          <SectionHeading label={t("How it works", "Comment ça marche")} title={t("Live in a few weeks,", "En ligne en quelques semaines,")} muted={t("in four steps", "en quatre étapes")} />
          <BuildSteps />
        </Container>
      </Section>

      {/* Packages */}
      <Section id="packages">
        <Container>
          <SectionHeading
            label={t("Packages", "Formules")}
            title={t("Three ways to start.", "Trois façons de commencer.")}
            muted={t("Every quote is fixed before we begin", "Chaque devis est ferme avant que nous commencions")}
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
                      {t("Book an Asteli demo", "Réserver une démo d’Asteli")}
                    </StartProjectButton>
                    <Link
                      href={routes.asteli}
                      className={cx(buttonClass("secondary", "md"), "group w-full gap-2")}
                    >
                      {t("Explore Asteli", "Découvrir Asteli")}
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
                  {p.highlight ? <span className="text-xs font-normal text-brand-text">{t("Most popular", "Le plus choisi")}</span> : null}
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
                    location={`websites-package-${p.id}`}
                    service="websites"
                    variant={p.highlight ? "primary" : "secondary"}
                    className="w-full"
                  >
                    {t("Get a quote", "Demander un devis")}
                  </StartProjectButton>
                </div>
              </RevealItem>
              ),
            )}
          </RevealGroup>

          <Reveal className="mt-3 flex flex-col gap-4 rounded-[16px] bg-surface p-6 ring-1 ring-line sm:flex-row sm:items-center sm:justify-between sm:px-8">
            <div>
              <Label>{t("Something more specific?", "Besoin de quelque chose de plus précis ?")}</Label>
              <p className="mt-2 text-[15px] text-muted">
                {t(
                  "Booking systems, member areas, integrations: tell us what you need and we’ll scope it.",
                  "Systèmes de réservation, espaces membres, intégrations : dites-nous ce qu’il vous faut et nous le chiffrerons.",
                )}
              </p>
            </div>
            <a
              href={whatsappUrl(t("Hi GACKS, I'd like to discuss a website project.", "Bonjour GACKS, j’aimerais discuter d’un projet de site web."))}
              target="_blank"
              rel="noopener noreferrer"
              data-analytics-label="whatsapp_click:websites-packages"
              className={buttonClass("secondary", "md", "shrink-0")}
            >
              <WhatsAppIcon className="size-4 text-[#25D366]" />
              {t("Talk to us on WhatsApp", "Parlez-nous sur WhatsApp")}
            </a>
          </Reveal>
        </Container>
      </Section>

      {/* Recent launches */}
      <Section>
        <Container>
          <SectionHeading
            label={t("Recent launches", "Derniers lancements")}
            title={t(`${liveSites.length} sites, all live`, `${liveSites.length} sites, tous en ligne`)}
            action={<ArrowLink href={routes.workWebsites}>{t("View the portfolio", "Voir le portfolio")}</ArrowLink>}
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
