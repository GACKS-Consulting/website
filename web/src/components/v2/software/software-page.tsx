import Image from "next/image";
import { Link } from "@/i18n/navigation";
import type { ReactNode } from "react";
import { routes } from "@/lib/navigation";
import { whatsappUrl } from "@/lib/site";
import { useT, type T } from "@/lib/i18n";
import { getFishly, getSelectedWork } from "@/lib/work";
import { FinalCta } from "../home/sections";
import { Reveal, RevealGroup, RevealItem } from "../reveal";
import { StartProjectButton, WhatsAppIcon } from "../start-project";
import { TagChips } from "../tag-chips";
import { ArrowLink, ButtonLink, Container, Label, PhoneFrame, Section, SectionHeading, buttonClass, cx } from "../ui";
import { ModuleIndex } from "./module-index";
import { ToolsToPlatform } from "./tools-to-platform";

// v2 /software: custom development for larger companies. No prices; every
// engagement ends in a scoping conversation.

function Icon({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={cx("size-5", className)} fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      {children}
    </svg>
  );
}

const getIndustries = (t: T) => [
  t("Retail", "Commerce de détail"),
  t("Hospitality", "Hôtellerie et restauration"),
  t("Real estate", "Immobilier"),
  t("Education", "Éducation"),
  t("Logistics", "Logistique"),
  t("Healthcare", "Santé"),
  t("Manufacturing", "Industrie"),
  t("Agriculture", "Agriculture"),
  t("Seafood & food supply", "Produits de la mer et approvisionnement alimentaire"),
];

const getOffers = (t: T) => [
  {
    title: t("ERP & operations", "ERP et opérations"),
    body: t(
      "Inventory, procurement, batches and deliveries in one connected view, built for how your business actually runs.",
      "Stock, achats, lots et livraisons dans une seule vue connectée, conçue pour le fonctionnement réel de votre entreprise.",
    ),
    icon: <><path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z" /><path d="m3.3 7 8.7 5 8.7-5M12 22V12" /></>,
  },
  {
    title: t("CRM & sales", "CRM et ventes"),
    body: t(
      "Every lead and customer in one place, with a pipeline shaped around your sales cycle and reports your team will open.",
      "Chaque prospect et chaque client au même endroit, avec un pipeline adapté à votre cycle de vente et des rapports que votre équipe ouvrira vraiment.",
    ),
    icon: <><circle cx="9" cy="7" r="4" /><path d="M2 21v-2a4 4 0 0 1 4-4h6a4 4 0 0 1 4 4v2M16 3.1a4 4 0 0 1 0 7.8M22 21v-2a4 4 0 0 0-3-3.9" /></>,
  },
  {
    title: t("Dashboards & reporting", "Tableaux de bord et rapports"),
    body: t(
      "One shared source of truth, so “what are our numbers this month” has a single answer.",
      "Une source de vérité partagée : « quels sont nos chiffres ce mois-ci ? » n’a plus qu’une seule réponse.",
    ),
    icon: <><rect width="7" height="9" x="3" y="3" rx="1" /><rect width="7" height="5" x="14" y="3" rx="1" /><rect width="7" height="9" x="14" y="12" rx="1" /><rect width="7" height="5" x="3" y="16" rx="1" /></>,
  },
  {
    title: t("Mobile apps", "Applications mobiles"),
    body: t(
      "Apps for drivers, field teams and customers, connected to the same system as the office.",
      "Des applications pour les chauffeurs, les équipes terrain et les clients, connectées au même système que le bureau.",
    ),
    icon: <><rect width="14" height="20" x="5" y="2" rx="2" /><path d="M12 18h.01" /></>,
  },
  {
    title: t("Integrations", "Intégrations"),
    body: t(
      "We connect what you already use, from accounting to payment providers, so data is entered once.",
      "Nous connectons ce que vous utilisez déjà, de la comptabilité aux prestataires de paiement, pour que les données ne soient saisies qu’une seule fois.",
    ),
    icon: <><path d="M9 17H7A5 5 0 0 1 7 7h2M15 7h2a5 5 0 1 1 0 10h-2M8 12h8" /></>,
  },
  {
    title: t("Group platforms", "Plateformes de groupe"),
    body: t(
      "For groups of companies: one view across businesses, with each company's records kept separate.",
      "Pour les groupes d’entreprises : une vue d’ensemble, avec les données de chaque société gardées séparées.",
    ),
    icon: <><path d="M3 21h18M6 18V9M10 18V9M14 18V9M18 18V9M12 2l9 5H3Z" /></>,
  },
];

const getSteps = (t: T) => [
  [
    t("Discovery", "Découverte"),
    t("We map your workflows, people and edge cases before writing code.", "Nous cartographions vos processus, vos équipes et vos cas particuliers avant d’écrire du code."),
  ],
  ["Architecture", t("Data model, integrations and access agreed up front.", "Modèle de données, intégrations et accès convenus dès le départ.")],
  [
    t("Phased delivery", "Livraison par phases"),
    t("Short cycles, a pilot with one team, then the rollout.", "Des cycles courts, un pilote avec une équipe, puis le déploiement."),
  ],
  [t("Run & support", "Exploitation et support"), t("Monitoring, maintenance and a named contact.", "Supervision, maintenance et un interlocuteur dédié.")],
];

const getEngagements = (t: T) => [
  {
    id: "single-workflow",
    name: t("Single workflow", "Un seul processus"),
    blurb: t(
      "Digitise one essential workflow, tailored to the way your team works.",
      "Numérisez un processus essentiel, adapté à la façon de travailler de votre équipe.",
    ),
    features: [
      t("Up to 3 connected modules", "Jusqu’à 3 modules connectés"),
      t("Up to 3 user roles", "Jusqu’à 3 rôles d’utilisateurs"),
      t("Essential reporting", "Rapports essentiels"),
      t("Two refinement rounds", "Deux tours de retouches"),
    ],
  },
  {
    id: "full-platform",
    name: t("Full platform", "Plateforme complète"),
    blurb: t("A connected system across several parts of your business.", "Un système connecté couvrant plusieurs parties de votre activité."),
    features: [
      t("Multiple connected modules", "Plusieurs modules connectés"),
      t("Role-based access for every team", "Accès par rôle pour chaque équipe"),
      t("Custom dashboards & reporting", "Tableaux de bord et rapports sur mesure"),
      t("Third-party integrations", "Intégrations avec des outils tiers"),
    ],
    highlight: true,
  },
  {
    id: "enterprise",
    name: t("Enterprise", "Grande entreprise"),
    blurb: t("A bespoke system built around a complex operation.", "Un système sur mesure bâti autour d’une activité complexe."),
    features: [
      t("Bespoke architecture", "Architecture sur mesure"),
      t("Unlimited modules & integrations", "Modules et intégrations illimités"),
      t("Dedicated support", "Support dédié"),
      t("Cloud or on-premise deployment", "Déploiement cloud ou sur site"),
    ],
  },
];


export function SoftwarePage() {
  const t = useT();
  const fishly = getFishly(t);
  const industries = getIndustries(t);
  const offers = getOffers(t);
  const steps = getSteps(t);
  const engagements = getEngagements(t);
  const moreWork = getSelectedWork(t).filter((w) => ["mauguard", "agreecult", "tripally"].includes(w.slug));
  return (
    <div data-v2 className="bg-canvas text-fg">
      {/* Hero */}
      <section className="pt-28 pb-20 sm:pt-32 sm:pb-28">
        <Container>
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <h1 className="rise max-w-[800px] text-[40px] leading-[1.05] font-medium tracking-[-0.03em] text-balance text-fg sm:text-[56px] lg:text-[64px]">
                {t("All your tools, one", "Tous vos outils, une seule")} <span className="text-brand-display">{t("platform", "plateforme")}</span>
              </h1>
              <p
                className="rise mt-6 max-w-[580px] text-[17px] leading-[1.6] text-muted sm:text-lg dark:text-fg/80"
                style={{ animationDelay: "60ms" }}
              >
                {t(
                  "Custom software for companies that have outgrown spreadsheets and off-the-shelf tools. We build the system around how your business already runs, then deliver it in phases.",
                  "Des logiciels sur mesure pour les entreprises qui ont dépassé les tableurs et les outils standards. Nous bâtissons le système autour du fonctionnement actuel de votre activité, puis nous le livrons par phases.",
                )}
              </p>
            </div>
            <div className="rise flex shrink-0 flex-wrap gap-3" style={{ animationDelay: "120ms" }}>
              <StartProjectButton location="software-hero" service="custom" size="lg">
                {t("Discuss a project", "Discuter d’un projet")}
              </StartProjectButton>
              <ButtonLink href={routes.workCustom} variant="secondary" size="lg">
                {t("See platforms we built", "Voir les plateformes que nous avons créées")}
              </ButtonLink>
            </div>
          </div>

          <div className="rise mt-14 sm:mt-20" style={{ animationDelay: "200ms" }}>
            <ToolsToPlatform />
          </div>
        </Container>
      </section>

      {/* Industries */}
      <section className="border-y border-line">
        <Container className="flex flex-col gap-4 py-8 sm:flex-row sm:items-center sm:gap-10">
          <p className="shrink-0 text-sm text-muted">{t("Built for teams in", "Conçu pour les équipes de")}</p>
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            {industries.map((i) => (
              <li key={i} className="flex items-center gap-2 text-sm text-fg/85">
                <span aria-hidden className="size-1 rounded-full bg-line-strong" />
                {i}
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* What we build */}
      <Section bordered={false}>
        <Container>
          <SectionHeading label={t("What we build", "Ce que nous créons")} title={t("Systems shaped around your operation,", "Des systèmes façonnés autour de votre activité,")} muted={t("not a template", "pas un modèle")} />
          <RevealGroup as="ul" className="mt-12 grid border-t border-line sm:grid-cols-2 lg:grid-cols-3">
            {offers.map((o) => (
              <RevealItem
                as="li"
                key={o.title}
                className="border-b border-line py-7 sm:pr-8 lg:[&:not(:nth-child(3n+1))]:border-l lg:[&:not(:nth-child(3n+1))]:pl-8 max-lg:sm:even:border-l max-lg:sm:even:pl-8"
              >
                <Icon className="text-brand-text">{o.icon}</Icon>
                <p className="mt-4 text-[15px] font-medium text-fg">{o.title}</p>
                <p className="mt-1.5 text-sm leading-relaxed text-muted">{o.body}</p>
              </RevealItem>
            ))}
          </RevealGroup>
          <Reveal className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-2 text-sm text-muted">
            {t("Selling products in a shop and online?", "Vous vendez en boutique et en ligne ?")}
            <ArrowLink href={routes.asteli}>{t("Asteli might already fit", "Asteli pourrait déjà convenir")}</ArrowLink>
          </Reveal>
        </Container>
      </Section>

      {/* Modules already built */}
      <Section>
        <Container>
          <SectionHeading
            label={t("Our experience", "Notre expérience")}
            wide
            title={t("Modules built for real businesses,", "Des modules conçus pour de vraies entreprises,")}
            muted={t("from invoicing to full accounting", "de la facturation à la comptabilité complète")}
          />
          <ModuleIndex />
        </Container>
      </Section>

      {/* Process */}
      <Section>
        <Container>
          <SectionHeading label={t("How we work", "Notre méthode")} title={t("From discovery to rollout,", "De la découverte au déploiement,")} muted={t("in four phases", "en quatre phases")} />
          <RevealGroup as="ol" className="relative mt-12 grid gap-x-8 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
            <span aria-hidden className="absolute top-[18px] right-0 left-0 hidden h-px bg-line-strong lg:block" />
            {steps.map(([title, body], i) => (
              <RevealItem as="li" key={title} className="relative grid grid-cols-[36px_minmax(0,1fr)] gap-x-4 lg:block">
                <span className="row-span-2 grid size-9 place-items-center rounded-[10px] bg-surface-2 font-mono text-xs text-brand-text shadow-[var(--highlight)] ring-1 ring-line-strong">
                  0{i + 1}
                </span>
                <p className="col-start-2 self-center text-[15px] font-medium text-fg lg:mt-5">{title}</p>
                <p className="col-start-2 mt-1 text-sm leading-relaxed text-muted lg:mt-2">{body}</p>
              </RevealItem>
            ))}
          </RevealGroup>
        </Container>
      </Section>

      {/* Platforms we built */}
      <Section>
        <Container>
          <SectionHeading
            label={t("Platforms we built", "Plateformes que nous avons créées")}
            title={t("Real systems,", "De vrais systèmes,")}
            muted={t("running real operations", "au service de vraies opérations")}
            action={<ArrowLink href={routes.workCustom}>{t("All software & apps", "Tous les logiciels et applications")}</ArrowLink>}
          />
          <Reveal className="mt-12">
            <Link
              href={routes.workCustom}
              className="group grid overflow-hidden rounded-[16px] bg-surface ring-1 ring-line transition-[box-shadow] duration-150 hover:ring-line-strong lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)]"
            >
              <div className="overflow-hidden border-line max-lg:border-b lg:border-r">
                <Image src={fishly.shot.src} alt={fishly.shot.alt} width={fishly.shot.width} height={fishly.shot.height} sizes="(min-width: 1024px) 700px, 100vw" className="w-full" />
              </div>
              <div className="flex flex-col p-6 sm:p-8">
                <p className="text-sm text-faint">{t("Featured platform", "Plateforme à la une")}</p>
                <p className="mt-3 text-[28px] leading-[1.15] font-medium tracking-[-0.025em] text-fg">{fishly.name}</p>
                <p className="mt-1 text-[15px] text-muted">{fishly.oneLiner}</p>
                <p className="mt-4 text-[15px] leading-relaxed text-muted">{fishly.summary}</p>
                <TagChips items={fishly.tags} className="mt-5" />
                <span className="mt-8 inline-flex items-center gap-1.5 text-sm font-medium text-fg lg:mt-auto lg:pt-8">
                  {t("See the platform", "Voir la plateforme")}
                  <span aria-hidden className="text-muted transition-[color,transform] duration-150 group-hover:translate-x-0.5 group-hover:text-fg">→</span>
                </span>
              </div>
            </Link>
          </Reveal>
          <RevealGroup as="ul" className="mt-3 grid gap-3 md:grid-cols-3">
            {moreWork.map((w) => (
              <RevealItem as="li" key={w.slug}>
                <Link href={routes.workCustom} className="group flex h-full flex-col overflow-hidden rounded-[16px] bg-surface ring-1 ring-line transition-[box-shadow] duration-150 hover:ring-line-strong">
                  <div className="relative flex h-[200px] items-end justify-center overflow-hidden bg-surface-2/60">
                    {w.device === "desktop" ? (
                      <Image src={w.shot.src} alt={w.shot.alt} width={w.shot.width} height={w.shot.height} sizes="400px" className="absolute inset-x-5 top-5 w-[calc(100%-2.5rem)] rounded-t-[8px] ring-1 ring-line-strong" />
                    ) : (
                      <PhoneFrame className="absolute top-5 w-[42%] max-w-[150px]">
                        <Image src={w.shot.src} alt={w.shot.alt} width={w.shot.width} height={w.shot.height} sizes="160px" className="w-full" />
                      </PhoneFrame>
                    )}
                  </div>
                  <div className="border-t border-line p-5">
                    <p className="text-[15px] font-medium text-fg">{w.name}</p>
                    <p className="mt-1 text-sm leading-relaxed text-muted">{w.oneLiner}</p>
                  </div>
                </Link>
              </RevealItem>
            ))}
          </RevealGroup>
        </Container>
      </Section>

      {/* Engagements */}
      <Section>
        <Container>
          <SectionHeading label={t("Engagements", "Formules d’accompagnement")} title={t("Start small or go all in.", "Commencez petit ou voyez grand.")} muted={t("Scoped together, quoted per phase", "Cadrées ensemble, chiffrées phase par phase")} />
          <RevealGroup as="ul" className="mt-12 grid gap-3 lg:grid-cols-3">
            {engagements.map((e) => (
              <RevealItem
                as="li"
                key={e.name}
                className={cx(
                  "flex flex-col rounded-[16px] p-6 ring-1 sm:p-8",
                  e.highlight ? "bg-surface-2 shadow-[var(--highlight)] ring-line-strong" : "bg-surface ring-line",
                )}
              >
                <p className="flex items-center gap-2 text-[17px] font-medium text-fg">
                  {e.name}
                  {e.highlight ? <span className="text-xs font-normal text-brand-text">{t("Most common", "Le plus fréquent")}</span> : null}
                </p>
                <p className="mt-2 text-[15px] leading-relaxed text-muted">{e.blurb}</p>
                <ul className="mt-6 grid gap-2.5 border-t border-line pt-6">
                  {e.features.map((f) => (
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
                    location={`software-engagement-${e.id}`}
                    service="custom"
                   
                    variant={e.highlight ? "primary" : "secondary"}
                    className="w-full"
                  >
                    {t("Discuss this", "En discuter")}
                  </StartProjectButton>
                </div>
              </RevealItem>
            ))}
          </RevealGroup>
          <Reveal className="mt-3 flex flex-col gap-4 rounded-[16px] bg-surface p-6 ring-1 ring-line sm:flex-row sm:items-center sm:justify-between sm:px-8">
            <div>
              <Label>{t("Not sure where to start?", "Vous ne savez pas par où commencer ?")}</Label>
              <p className="mt-2 text-[15px] text-muted">{t("Tell us how your business runs today and we’ll suggest the first phase.", "Dites-nous comment votre entreprise fonctionne aujourd’hui et nous vous proposerons une première phase.")}</p>
            </div>
            <a
              href={whatsappUrl(t("Hi GACKS, I'd like to discuss a custom software project.", "Bonjour GACKS, j’aimerais discuter d’un projet de logiciel sur mesure."))}
              target="_blank"
              rel="noopener noreferrer"
              data-analytics-label="whatsapp_click:software-engagements"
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
