import type { ReactNode } from "react";
import Image from "next/image";
import { useT, type T } from "@/lib/i18n";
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

const getDisciplines = (t: T) => [
  {
    title: t("Brand identity", "Identité de marque"),
    items: [
      t("Logo & wordmark", "Logo et logotype"),
      t("Brand colours", "Couleurs de marque"),
      t("Typography system", "Système typographique"),
      t("Brand guidelines", "Charte graphique"),
    ],
    icon: (
      <>
        <path d="M15.7 4.3a2.4 2.4 0 0 1 3.4 3.4L7.5 19.3 3 21l1.7-4.5Z" />
        <path d="m14 6 4 4" />
      </>
    ),
  },
  {
    title: t("Business materials", "Supports d’entreprise"),
    items: [
      t("Business cards", "Cartes de visite"),
      t("Letterheads", "Papier à en-tête"),
      t("Email signatures", "Signatures e-mail"),
      t("Quotes & invoices", "Devis et factures"),
    ],
    icon: (
      <>
        <rect width="18" height="12" x="3" y="6" rx="2" />
        <path d="M7 10h4M7 14h7" />
      </>
    ),
  },
  {
    title: "Digital",
    items: [
      t("Profile & cover graphics", "Visuels de profil et de couverture"),
      t("Post templates", "Modèles de publications"),
      t("Story templates", "Modèles de stories"),
      t("Ads", "Publicités"),
    ],
    icon: (
      <>
        <rect width="12" height="20" x="6" y="2" rx="2.5" />
        <path d="M10 18h4" />
      </>
    ),
  },
  {
    title: "Print",
    items: [
      t("Billboards & posters", "Panneaux et affiches"),
      t("Menus", "Menus"),
      t("Brochures", "Brochures"),
      t("Packaging & stickers", "Emballages et autocollants"),
    ],
    icon: (
      <>
        <path d="M6 9V3h12v6" />
        <rect width="20" height="9" x="2" y="9" rx="2" />
        <path d="M6 14h12v7H6z" />
      </>
    ),
  },
];

const getMaterials = (t: T) => [
  { src: "/design/biz-cards.png", alt: t("Piko business cards in blue and yellow", "Cartes de visite Piko en bleu et jaune"), width: 743, height: 711, caption: t("Business cards", "Cartes de visite"), brand: "Piko" },
  { src: "/design/biz-quotation.png", alt: t("Moriva property quotation", "Devis immobilier Moriva"), width: 870, height: 995, caption: t("Quotation", "Devis"), brand: "Moriva" },
  { src: "/design/biz-receipt.png", alt: t("Lamer Table restaurant receipt", "Reçu du restaurant Lamer Table"), width: 1038, height: 1351, caption: t("Receipt", "Reçu"), brand: "Lamer Table" },
];

const getOutInTheWorld = (t: T) => [
  { src: "/design/print-billboard-lamer.png", alt: t("Roadside billboard for Lamer Table: The coast is served", "Panneau publicitaire au bord de la route pour Lamer Table : The coast is served"), width: 1147, height: 760, caption: t("Billboard", "Panneau"), brand: "Lamer Table", cell: "lg:col-span-5", frame: "aspect-[1147/760]" },
  { src: "/design/print-social-phone.png", alt: t("Piko Instagram post on a phone", "Publication Instagram de Piko sur un téléphone"), width: 458, height: 686, caption: t("Instagram post", "Publication Instagram"), brand: "Piko", cell: "lg:col-span-2", frame: "max-lg:aspect-[4/5] lg:flex-1" },
  { src: "/design/print-billboard-moriva.png", alt: t("Moriva billboard: Find where you belong", "Panneau publicitaire Moriva : Find where you belong"), width: 1225, height: 760, caption: t("Billboard", "Panneau"), brand: "Moriva", cell: "lg:col-span-5", frame: "aspect-[1147/760]" },
];

const getPackages = (t: T) => [
  {
    id: "brand-identity",
    name: t("Brand identity", "Identité de marque"),
    blurb: t("Start or renew your brand with all the essentials.", "Lancez ou renouvelez votre marque avec l’essentiel."),
    features: [
      t("Two logo variants", "Deux variantes de logo"),
      t("Colour palette", "Palette de couleurs"),
      t("Typography guide", "Guide typographique"),
      t("Brand guidelines", "Charte graphique"),
      t("Vector source files", "Fichiers sources vectoriels"),
    ],
    tag: t("Start here", "Pour commencer"),
  },
  {
    id: "business-essentials",
    name: t("Business essentials", "L’essentiel pour l’entreprise"),
    blurb: t("Everything you print or send, in your brand.", "Tout ce que vous imprimez ou envoyez, à votre image."),
    features: [
      t("Business card", "Carte de visite"),
      t("Letterhead", "Papier à en-tête"),
      t("Email signature", "Signature e-mail"),
      t("Quote and invoice templates", "Modèles de devis et de factures"),
      t("Two revision rounds", "Deux tours de révisions"),
    ],
  },
  {
    id: "social-starter",
    name: t("Social starter", "Démarrage réseaux sociaux"),
    blurb: t("What you need to get your social pages going.", "Ce qu’il faut pour lancer vos pages sur les réseaux sociaux."),
    features: [
      t("Profile and cover graphics", "Visuels de profil et de couverture"),
      t("Three post templates", "Trois modèles de publications"),
      t("Three story templates", "Trois modèles de stories"),
      t("Two revision rounds", "Deux tours de révisions"),
      t("Editable source files", "Fichiers sources modifiables"),
    ],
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
  const t = useT();
  const disciplines = getDisciplines(t);
  const materials = getMaterials(t);
  const outInTheWorld = getOutInTheWorld(t);
  const packages = getPackages(t);
  return (
    <div data-v2 className="bg-canvas text-fg">
      {/* Hero */}
      <section className="pt-28 pb-20 sm:pt-32 sm:pb-28">
        <Container>
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <h1 className="rise max-w-[760px] text-[40px] leading-[1.05] font-medium tracking-[-0.03em] text-balance text-fg sm:text-[56px] lg:text-[64px]">
                {t("Make your business look", "Donnez à votre entreprise une image")} <span className="text-brand-display">{t("established", "solide")}</span>
              </h1>
              <p
                className="rise mt-6 max-w-[560px] text-[17px] leading-[1.6] text-muted sm:text-lg dark:text-fg/80"
                style={{ animationDelay: "60ms" }}
              >
                {t(
                  "Logos, brand identities, business documents, social and print design. One look, carried to every place a customer meets you.",
                  "Logos, identités de marque, documents d’entreprise, design pour les réseaux sociaux et l’imprimé. Une seule image, présente partout où un client vous rencontre.",
                )}
              </p>
            </div>
            <div className="rise flex shrink-0 flex-wrap gap-3" style={{ animationDelay: "120ms" }}>
              <StartProjectButton location="design-hero" service="design" size="lg">
                {t("Start a design project", "Lancer un projet de design")}
              </StartProjectButton>
              <ButtonLink href="#work" variant="secondary" size="lg">
                {t("See the work", "Voir les réalisations")}
              </ButtonLink>
            </div>
          </div>

          <div className="rise mt-12 sm:mt-16" style={{ animationDelay: "200ms" }}>
            <IdentitySwitcher />
            <p className="mt-3 text-[13px] text-muted">{t("Three identities from our studio. Switch between them and the whole kit follows.", "Trois identités issues de notre studio. Passez de l’une à l’autre et tout le kit suit.")}</p>
          </div>
        </Container>
      </section>

      {/* What we design */}
      <Section>
        <Container>
          <SectionHeading label={t("What we design", "Ce que nous concevons")} title={t("The same identity,", "La même identité,")} muted={t("everywhere it shows up", "partout où elle apparaît")} />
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
          <SectionHeading label={t("Brand identity", "Identité de marque")} title={t("Building your foundation first,", "Poser d’abord les fondations,")} muted={t("so everything after looks like you", "pour que tout le reste vous ressemble")} />
          <AnnotatedFlatlay />
        </Container>
      </Section>

      {/* Business materials */}
      <Section id="business-materials">
        <Container>
          <SectionHeading label={t("Business materials", "Supports d’entreprise")} title={t("Every document on brand,", "Chaque document à votre image,")} muted={t("from the card to the invoice", "de la carte de visite à la facture")} />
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
          <SectionHeading label={t("Digital & print", "Digital et print")} wide title={t("Show up where your customers are,", "Soyez là où sont vos clients,")} muted={t("on screens and by the roadside", "sur les écrans et au bord de la route")} />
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
          <SectionHeading label={t("How we work", "Notre méthode")} title={t("From first chat to final files,", "De la première discussion aux fichiers finaux,")} muted={t("in four steps", "en quatre étapes")} />
          <DesignSteps />
        </Container>
      </Section>

      {/* Packages */}
      <Section id="packages">
        <Container>
          <SectionHeading label={t("Packages", "Formules")} wide title={t("Three ways to start.", "Trois façons de commencer.")} muted={t("Every quote is fixed before we begin", "Chaque devis est ferme avant que nous commencions")} />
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
                    location={`design-package-${p.id}`}
                    service="design"
                    variant={p.tag ? "primary" : "secondary"}
                    className="w-full"
                  >
                    {t("Get a quote", "Demander un devis")}
                  </StartProjectButton>
                </div>
              </RevealItem>
            ))}
          </RevealGroup>

          <Reveal className="mt-3 flex flex-col gap-4 rounded-[16px] bg-surface p-6 ring-1 ring-line sm:flex-row sm:items-center sm:justify-between sm:px-8">
            <div>
              <Label>{t("Something more specific?", "Besoin de quelque chose de plus précis ?")}</Label>
              <p className="mt-2 text-[15px] text-muted">
                {t(
                  "Menus, packaging, signage or a full rebrand: tell us what you need and we’ll scope it.",
                  "Menus, emballages, signalétique ou refonte complète de la marque : dites-nous ce qu’il vous faut et nous le chiffrerons.",
                )}
              </p>
            </div>
            <a
              href={whatsappUrl(t("Hi GACKS, I'd like to discuss a design project.", "Bonjour GACKS, j’aimerais discuter d’un projet de design."))}
              target="_blank"
              rel="noopener noreferrer"
              data-analytics-label="whatsapp_click:design-packages"
              className={buttonClass("secondary", "md", "shrink-0")}
            >
              <WhatsAppIcon className="size-4 text-[#25D366]" />
              {t("Talk to us on WhatsApp", "Parlez-nous sur WhatsApp")}
            </a>
          </Reveal>
        </Container>
      </Section>

      <FinalCta />
    </div>
  );
}
