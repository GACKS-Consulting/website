import Image from "next/image";
import { useLocale } from "next-intl";
import { Link } from "@/i18n/navigation";
import { caseStudyPath, getCaseStudies, type CaseStudy } from "@/lib/case-studies";
import { useT } from "@/lib/i18n";
import { FinalCta } from "../home/sections";
import { Reveal } from "../reveal";
import { Container, Marker } from "../ui";

// Case study index: each study is a large card with the client's site on the
// left and the story's headline on the right.

function StudyCard({ study }: { study: CaseStudy }) {
  const t = useT();
  return (
    <Link
      href={caseStudyPath(study.slug)}
      className="group grid overflow-hidden rounded-[16px] bg-surface ring-1 ring-line transition-[box-shadow] duration-150 hover:ring-line-strong lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)]"
    >
      <div className="relative aspect-[16/10] overflow-hidden border-line max-lg:border-b lg:aspect-auto lg:min-h-[420px] lg:border-r">
        <Image
          src={study.cover.src}
          alt={study.coverAlt}
          width={study.cover.width}
          height={study.cover.height}
          sizes="(min-width: 1024px) 620px, 100vw"
          quality={90}
          className="absolute inset-0 h-full w-full object-cover object-left-top"
        />
      </div>
      <div className="flex flex-col p-6 sm:p-10">
        <p className="flex items-center gap-2 text-sm text-muted">
          <Marker />
          {study.client}
          <span aria-hidden className="text-faint">·</span>
          <span className="text-faint">{study.industry}</span>
        </p>
        <h2 className="mt-5 text-[28px] leading-[1.15] font-medium tracking-[-0.025em] text-balance text-fg sm:text-[36px]">
          {study.title}
        </h2>
        <p className="mt-4 text-[16px] leading-relaxed text-muted">{study.excerpt}</p>
        <ul className="mt-6 flex flex-wrap gap-1.5">
          {study.services.map((service) => (
            <li key={service} className="rounded-[6px] px-2 py-0.5 text-xs text-muted ring-1 ring-line">
              {service}
            </li>
          ))}
        </ul>
        <div className="mt-8 flex items-center justify-end border-t border-line pt-5 lg:mt-auto">
          <span className="inline-flex items-center gap-1.5 text-sm font-medium text-fg">
            {t("Read the case study", "Lire l’étude de cas")}
            <span aria-hidden className="text-muted transition-[color,transform] duration-150 group-hover:translate-x-0.5 group-hover:text-fg">
              →
            </span>
          </span>
        </div>
      </div>
    </Link>
  );
}

export function CaseStudiesPage() {
  const t = useT();
  const studies = getCaseStudies(useLocale());

  return (
    <div data-v2 className="bg-canvas text-fg">
      <section className="pt-28 pb-10 sm:pt-32 sm:pb-12">
        <Container>
          <h1 className="rise max-w-[820px] text-[40px] leading-[1.05] font-medium tracking-[-0.03em] text-balance text-fg sm:text-[56px] lg:text-[64px]">
            {t("What changed for the", "Ce qui a changé pour les")}{" "}
            <span className="text-brand-display">{t("businesses we work with", "entreprises avec qui nous travaillons")}</span>
          </h1>
          <p
            className="rise mt-6 max-w-[560px] text-[17px] leading-[1.6] text-muted sm:text-lg dark:text-fg/80"
            style={{ animationDelay: "60ms" }}
          >
            {t(
              "The problem a client brought us, what we built, and how their day-to-day work runs now.",
              "Le problème qu’un client nous a confié, ce que nous avons construit, et comment son travail au quotidien fonctionne aujourd’hui.",
            )}
          </p>
        </Container>
      </section>

      <section className="pb-24 sm:pb-32">
        <Container className="space-y-8">
          {studies.map((study) => (
            <Reveal key={study.slug}>
              <StudyCard study={study} />
            </Reveal>
          ))}
        </Container>
      </section>

      <FinalCta />
    </div>
  );
}
