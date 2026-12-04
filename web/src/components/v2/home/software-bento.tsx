"use client";

import { useId, useState } from "react";
import Image from "next/image";
import { routes } from "@/lib/navigation";
import { useT, type T } from "@/lib/i18n";
import { getAsteli, getAsteliFeatures, getReservli, type AsteliView } from "@/lib/products";
import { getFishly } from "@/lib/work";
import { AsteliMock } from "../asteli-mock";
import { ReservliMark, ReservliPhone } from "../reservli-mock";
import { RevealGroup, RevealItem } from "../reveal";
import { StartProjectButton } from "../start-project";
import { ArrowLink, Container, PhoneFrame, Section, SectionHeading, Tag, TagLine, cx } from "../ui";

// Products (Asteli, Reservli) and custom development in one grid:
// Asteli as a full-width feature, then Reservli beside the Fishly case,
// then how enterprise projects run. Four tiles, one job each.

// Line icons in the Lucide style (24px grid, 1.5 stroke): search, layers,
// rocket, life buoy.
const stepIcons = [
  <path key="d" d="m21 21-4.3-4.3M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14Z" />,
  <path key="a" d="m12 2 9 5-9 5-9-5 9-5Zm-9 10 9 5 9-5M3 17l9 5 9-5" />,
  <path key="p" d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09ZM12 15l-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2Zm-3-3H4s.55-3.03 2-4c1.62-1.08 5 0 5 0m1 7v5s3.03-.55 4-2c1.08-1.62 0-5 0-5" />,
  <path key="r" d="M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20Zm0-6a4 4 0 1 0 0-8 4 4 0 0 0 0 8ZM4.93 4.93l4.24 4.24m5.66 5.66 4.24 4.24m0-14.14-4.24 4.24m-5.66 5.66-4.24 4.24" />,
];

const getSteps = (t: T) => [
  [
    t("Discovery", "Découverte"),
    t("We map your workflows, people and edge cases before writing code.", "Nous cartographions vos processus, vos équipes et vos cas particuliers avant d’écrire du code."),
  ],
  [
    "Architecture",
    t("Data model, integrations and access agreed up front.", "Modèle de données, intégrations et accès convenus dès le départ."),
  ],
  [
    t("Phased delivery", "Livraison par phases"),
    t("Short cycles, a pilot with one team, then the rollout.", "Des cycles courts, un pilote avec une équipe, puis le déploiement."),
  ],
  [
    t("Run & support", "Exploitation et support"),
    t("Monitoring, maintenance and a named contact.", "Supervision, maintenance et un interlocuteur dédié."),
  ],
];

const tile = "relative overflow-hidden rounded-[16px] bg-surface ring-1 ring-line";

export function SoftwareBento() {
  const t = useT();
  const asteli = getAsteli(t);
  const reservli = getReservli(t);
  const asteliFeatures = getAsteliFeatures(t);
  const fishly = getFishly(t);
  const steps = getSteps(t);
  const [view, setView] = useState<AsteliView>("store");
  const id = useId();

  return (
    <Section id="software">
      <Container>
        <SectionHeading
          label={t("Software", "Logiciels")}
          title={t("Ready to run for growing businesses.", "Prêts à l’emploi pour les entreprises en croissance.")}
          muted={t("Built from scratch for larger ones", "Conçus sur mesure pour les plus grandes")}
          intro={t(
            "Products we own and keep improving, and custom platforms for companies whose operation doesn't fit a template.",
            "Des produits que nous possédons et améliorons en continu, et des plateformes sur mesure pour les entreprises dont l’activité ne rentre dans aucun modèle.",
          )}
        />

        <RevealGroup className="mt-14 grid gap-3 lg:grid-cols-6">
          {/* Asteli: text and feature list on the left, the product on the right */}
          <RevealItem as="article" className={cx(tile, "grid lg:col-span-6 lg:grid-cols-[360px_minmax(0,1fr)]")}>
            <div className="flex flex-col p-6 sm:p-8">
              <div className="flex items-center gap-3">
                <Image src="/v2/asteli-icon.png" alt="" width={28} height={28} className="rounded-md" />
                <h3 className="text-[17px] font-medium text-fg">{asteli.name}</h3>
                <Tag marker>{asteli.status}</Tag>
              </div>
              <p className="mt-6 text-[22px] leading-[1.3] font-medium tracking-[-0.02em] text-balance text-fg">
                {asteli.oneLiner}
              </p>
              <p className="mt-3 text-[15px] leading-relaxed text-muted">{asteli.description}</p>

              <div role="tablist" aria-label={t("Asteli features", "Fonctionnalités d’Asteli")} aria-orientation="vertical" className="mt-8 grid gap-1">
                {asteliFeatures.map((f) => {
                  const active = view === f.id;
                  return (
                    <button
                      key={f.id}
                      role="tab"
                      id={`${id}-tab-${f.id}`}
                      aria-selected={active}
                      aria-controls={`${id}-panel`}
                      onClick={() => setView(f.id)}
                      className={cx(
                        "rounded-[10px] px-3 py-2.5 text-left transition-[background-color,box-shadow] duration-150",
                        active ? "bg-surface-2 shadow-[var(--highlight)] ring-1 ring-line" : "hover:bg-surface-2/60",
                      )}
                    >
                      <span className={cx("block text-[15px]", active ? "text-fg" : "text-muted")}>{f.label}</span>
                      {active ? <span className="mt-1 block text-[13px] leading-relaxed text-muted">{f.body}</span> : null}
                    </button>
                  );
                })}
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-4 lg:mt-auto lg:pt-8">
                <StartProjectButton location="bento-asteli" service="asteli">
                  {t("Book a demo", "Réserver une démo")}
                </StartProjectButton>
                <ArrowLink href={routes.asteli}>{t("Explore Asteli", "Découvrir Asteli")}</ArrowLink>
              </div>
            </div>

            <div
              id={`${id}-panel`}
              role="tabpanel"
              aria-labelledby={`${id}-tab-${view}`}
              className="relative ml-6 overflow-hidden rounded-tl-[12px] ring-1 ring-line-strong sm:ml-8 lg:mt-8 lg:ml-0"
            >
              <AsteliMock view={view} className="h-[320px] sm:h-[480px] lg:h-full lg:min-h-[560px]" />
            </div>
          </RevealItem>

          {/* Reservli */}
          <RevealItem as="article" className={cx(tile, "flex flex-col lg:col-span-2")}>
            <div className="p-6 sm:p-8">
              <div className="flex items-center gap-3">
                <ReservliMark className="size-7 rounded-md text-[13px]" />
                <h3 className="text-[17px] font-medium text-fg">{reservli.name}</h3>
                <Tag marker>{reservli.status}</Tag>
              </div>
              <p className="mt-6 text-[22px] leading-[1.3] font-medium tracking-[-0.02em] text-balance text-fg">
                {reservli.oneLiner}
              </p>
              <p className="mt-3 text-[15px] leading-relaxed text-muted">{reservli.description}</p>
              <div className="mt-6 flex flex-wrap items-center gap-4">
                <StartProjectButton location="bento-reservli" service="reservli" variant="secondary">
                  {t("Join the waitlist", "Rejoindre la liste d’attente")}
                </StartProjectButton>
              </div>
            </div>
            {/* The phone fills whatever height the row gives it, instead of setting the row's height. */}
            <div className="relative min-h-[300px] flex-1 overflow-hidden">
              <PhoneFrame className="absolute top-0 left-1/2 w-[272px] max-w-[calc(100%-3rem)] -translate-x-1/2 rounded-b-none">
                <ReservliPhone />
              </PhoneFrame>
            </div>
          </RevealItem>

          {/* Custom development: Fishly */}
          <RevealItem as="article" className={cx(tile, "flex flex-col p-6 sm:p-8 lg:col-span-4")}>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <Tag className="text-fg">{t("For larger companies", "Pour les grandes entreprises")}</Tag>
              <ArrowLink href={routes.fishly} className="max-sm:hidden">{t("Read the Fishly case study", "Lire l’étude de cas Fishly")}</ArrowLink>
            </div>
            <h3 className="mt-6 max-w-[520px] text-[22px] leading-[1.3] font-medium tracking-[-0.02em] text-balance text-fg">
              {t("When off-the-shelf stops fitting, we build the system around you", "Quand les solutions toutes faites ne conviennent plus, nous construisons le système autour de vous")}
            </h3>
            <div className="mt-8 overflow-hidden rounded-[10px] ring-1 ring-line">
              <Image
                src="/v2/generated/fishly-dashboard-abstract.webp"
                alt={t("Abstract dashboard illustration with skeleton panels and blue charts", "Illustration abstraite de tableau de bord avec blocs simplifiés et graphiques bleus")}
                width={1586}
                height={992}
                sizes="(min-width: 1024px) 760px, 100vw"
                quality={95}
                className="block w-full dark:hidden"
              />
              <Image
                src="/v2/generated/fishly-dashboard-abstract-dark.webp"
                alt={t("Abstract dashboard illustration with skeleton panels and blue charts", "Illustration abstraite de tableau de bord avec blocs simplifiés et graphiques bleus")}
                width={1585}
                height={992}
                sizes="(min-width: 1024px) 760px, 100vw"
                quality={95}
                className="hidden w-full dark:block"
              />
            </div>
            <div className="mt-4 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
              <p className="text-sm text-fg">
                {fishly.name} <span className="text-muted">· {fishly.oneLiner}</span>
              </p>
              <TagLine items={fishly.tags} />
            </div>
            {/* On phones the case-study link follows the screenshot instead of sitting above the headline. */}
            <ArrowLink href={routes.fishly} className="mt-6 sm:hidden">{t("Read the Fishly case study", "Lire l’étude de cas Fishly")}</ArrowLink>
          </RevealItem>

          {/* How enterprise projects run */}
          <RevealItem as="article" className={cx(tile, "p-6 sm:p-8 lg:col-span-6")}>
            <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <h3 className="text-[22px] leading-[1.3] font-medium tracking-[-0.02em] text-balance text-fg">
                  {t("From discovery to rollout, in four phases", "De la découverte au déploiement, en quatre phases")}
                </h3>
              </div>
              <StartProjectButton location="bento-custom" service="custom" variant="secondary" className="self-start sm:self-auto">
                {t("Discuss a project", "Discuter d’un projet")}
              </StartProjectButton>
            </div>
            <ol className="relative mt-8 grid gap-x-8 gap-y-6 sm:mt-10 sm:grid-cols-2 sm:gap-y-10 lg:grid-cols-4">
              {/* One continuous line through the icons, so the four phases read as a sequence. */}
              <span aria-hidden className="absolute top-[18px] right-0 left-0 hidden h-px bg-line-strong lg:block" />
              {steps.map(([title, body], i) => (
                <li key={title} className="relative grid grid-cols-[36px_minmax(0,1fr)] gap-x-4 lg:block">
                  <span className="row-span-2 grid size-9 place-items-center rounded-[10px] bg-surface-2 text-fg shadow-[var(--highlight)] ring-1 ring-line-strong">
                    <svg viewBox="0 0 24 24" className="size-[18px]" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                      {stepIcons[i]}
                    </svg>
                  </span>
                  <p className="col-start-2 flex items-center gap-2 self-center text-[15px] font-medium text-fg lg:mt-5">
                    <span className="font-mono text-xs font-normal text-brand-text">0{i + 1}</span>
                    {title}
                  </p>
                  <p className="col-start-2 mt-1 text-sm leading-relaxed text-muted lg:mt-2">{body}</p>
                </li>
              ))}
            </ol>
          </RevealItem>
        </RevealGroup>
      </Container>
    </Section>
  );
}
