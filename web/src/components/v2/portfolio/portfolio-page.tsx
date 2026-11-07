"use client";

import { useCallback, useState } from "react";
import Image from "next/image";
import { AnimatePresence } from "framer-motion";
import { concepts as baseConcepts, getConcepts, Lightbox } from "@/components/portfolio/concepts";
import { useT } from "@/lib/i18n";
import { getLiveSites, type LiveSite } from "@/lib/work";
import { FinalCta } from "../home/sections";
import { NextSiteCard } from "./next-site-card";
import { RevealGroup, RevealItem } from "../reveal";
import { BrowserFrame, Container, Section, SectionHeading, cx } from "../ui";

// v2 website portfolio: live client sites first (every one is a real link),
// then the Figma concept directions, clearly labelled as concepts.

function SiteCard({ site, index }: { site: LiveSite; index: number }) {
  const t = useT();
  return (
    <a
      href={site.url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${site.name}, ${site.kind}. ${t("Visit the live site (opens in a new tab)", "Visiter le site en ligne (s’ouvre dans un nouvel onglet)")}`}
      className="group block"
    >
      <BrowserFrame
        url={site.url.replace("https://", "")}
        className="relative transition-[box-shadow] duration-150 group-hover:ring-fg/25"
      >
        <div className="relative">
          <Image
            src={site.shot.src}
            alt={site.shot.alt}
            width={site.shot.width}
            height={site.shot.height}
            sizes="(min-width: 768px) 570px, 100vw"
            className="aspect-[16/10] w-full object-cover object-top"
          />
          {/* Appears on hover/focus; always visible on touch screens. */}
          <span className="absolute right-3 bottom-3 inline-flex h-8 items-center gap-1.5 rounded-lg bg-canvas/90 px-3 text-[13px] font-medium text-fg ring-1 ring-line-strong opacity-0 transition-opacity duration-150 group-hover:opacity-100 group-focus-visible:opacity-100 [@media(hover:none)]:opacity-100">
            {t("Visit site", "Visiter le site")} <span aria-hidden>↗</span>
          </span>
        </div>
      </BrowserFrame>
      <div className="mt-5 grid grid-cols-[32px_minmax(0,1fr)] gap-x-3">
        <span className="pt-1 font-mono text-xs text-faint">{String(index + 1).padStart(2, "0")}</span>
        <div>
          <p className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
            <span className="text-[17px] font-medium text-fg">{site.name}</span>
            <span className="text-[13px] text-faint">{site.kind}</span>
          </p>
          <p className="mt-1.5 text-[15px] leading-relaxed text-muted">{site.oneLiner}</p>
          <p className="mt-3 font-mono text-xs text-faint transition-colors duration-150 group-hover:text-brand-text">
            {site.url.replace("https://", "")}
          </p>
        </div>
      </div>
    </a>
  );
}

export function PortfolioPage() {
  const t = useT();
  const liveSites = getLiveSites(t);
  const concepts = getConcepts(t);
  const [open, setOpen] = useState<number | null>(null);
  const close = useCallback(() => setOpen(null), []);
  const step = useCallback(
    (delta: number) => setOpen((i) => (i === null ? i : (i + delta + baseConcepts.length) % baseConcepts.length)),
    [],
  );

  return (
    <>

      {/* Live sites: a staggered two-column gallery, the right column set lower. */}
      <section className="pt-10 pb-20 sm:pt-14 sm:pb-28">
        <Container>
          <div className="grid gap-x-8 gap-y-14 md:grid-cols-2">
            {[0, 1].map((col) => (
              <RevealGroup as="ul" key={col} className={cx("grid content-start gap-y-14", col === 1 && "md:pt-32")}>
                {liveSites.map((site, i) =>
                  i % 2 === col ? (
                    <RevealItem as="li" key={site.slug}>
                      <SiteCard site={site} index={i} />
                    </RevealItem>
                  ) : null,
                )}
                {/* With an odd number of sites the right column ends early; this card fills the slot. */}
                {col === 1 && liveSites.length % 2 === 1 ? (
                  <RevealItem as="li">
                    <NextSiteCard index={liveSites.length + 1} />
                  </RevealItem>
                ) : null}
              </RevealGroup>
            ))}
          </div>
        </Container>
      </section>

      {/* Concepts */}
      <Section id="concepts">
        <Container>
          <SectionHeading
            label="Concepts"
            title={t("Design directions", "Des pistes de design")}
            muted={t("we explored", "que nous avons explorées")}
            intro={t(
              "Figma explorations, some for briefs that shipped differently. Open any frame to see the full page.",
              "Des explorations Figma, certaines pour des projets qui ont finalement pris une autre direction. Ouvrez un visuel pour voir la page entière.",
            )}
          />
          <RevealGroup as="ul" className="mt-12 grid grid-cols-2 gap-x-4 gap-y-8 sm:gap-x-6 sm:gap-y-10 lg:grid-cols-3">
            {concepts.map((concept, i) => (
              <RevealItem as="li" key={concept.src}>
                <button
                  type="button"
                  onClick={() => setOpen(i)}
                  className="group block w-full text-left"
                  aria-label={t(`Open ${concept.title} concept`, `Ouvrir le concept ${concept.title}`)}
                >
                  <div className="overflow-hidden rounded-[12px] bg-surface ring-1 ring-line transition-[box-shadow] duration-150 group-hover:ring-line-strong">
                    <Image
                      src={concept.src}
                      alt=""
                      width={concept.width}
                      height={concept.height}
                      unoptimized
                      sizes="(min-width: 1024px) 380px, 50vw"
                      className="aspect-[4/3] w-full object-cover object-top"
                    />
                  </div>
                  <div className="mt-3 flex items-baseline justify-between gap-3">
                    <span className="truncate text-[15px] font-medium text-fg">{concept.title}</span>
                    <span className="shrink-0 truncate text-[13px] text-faint max-sm:hidden">{concept.category}</span>
                  </div>
                </button>
              </RevealItem>
            ))}
          </RevealGroup>
          <p className="mt-8 flex items-center gap-2 text-sm text-faint">
            <span aria-hidden className="inline-block size-1.5 rounded-[1.5px] bg-line-strong" />
            {t("Concepts are design work, not delivered client sites.", "Les concepts sont du travail de design, pas des sites clients livrés.")}
          </p>
        </Container>
      </Section>

      <FinalCta />

      <AnimatePresence>
        {open !== null ? <Lightbox concepts={concepts} index={open} onClose={close} onStep={step} /> : null}
      </AnimatePresence>
    </>
  );
}

