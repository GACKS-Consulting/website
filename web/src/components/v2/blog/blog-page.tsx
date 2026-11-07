"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { Link } from "@/i18n/navigation";
import { useLocale } from "next-intl";
import { articlePath, formatArticleDate, getSortedArticles, type Article } from "@/lib/blog";
import { useT } from "@/lib/i18n";
import { FinalCta } from "../home/sections";
import { RevealGroup, RevealItem, Reveal } from "../reveal";
import { Container, Marker, cx } from "../ui";

// v2 blog index: one featured article as a large card, the rest as an
// editorial list. Category filters only appear once there is more than one
// category. Covers live here because only the index needs their dimensions.

type Cover = { src: string; alt: string; width: number; height: number };

const COVERS: Record<string, Cover> = {
  "ai-generated-design-isnt-a-brand-strategy": {
    src: "/design/hero-collage.png",
    alt: "Branded business cards, stationery and packaging created by GACKS",
    width: 1440,
    height: 724,
  },
  "your-business-shouldnt-adapt-to-its-software": {
    src: "https://assets.gacksconsulting.com/blogs/aug-01/blog%20thumb.png",
    alt: "Your business shouldn't have to adapt to its software",
    width: 603,
    height: 386,
  },
};

const COVER_ALT_FR: Record<string, string> = {
  "ai-generated-design-isnt-a-brand-strategy": "Cartes de visite, papeterie et emballages de marque créés par GACKS",
  "your-business-shouldnt-adapt-to-its-software": "Votre entreprise ne devrait pas avoir à s’adapter à son logiciel",
};

function CoverImage({ article, sizes, className }: { article: Article; sizes: string; className?: string }) {
  const locale = useLocale();
  const cover = COVERS[article.slug];
  if (!cover) {
    return (
      <div className={cx("grid place-items-center bg-surface-2 p-6 text-center text-xs text-faint", className)}>
        {article.coverLabel}
      </div>
    );
  }
  return (
    <Image
      src={cover.src}
      alt={locale === "fr" ? (COVER_ALT_FR[article.slug] ?? cover.alt) : cover.alt}
      width={cover.width}
      height={cover.height}
      sizes={sizes}
      quality={90}
      className={cx("object-cover object-left-top", className)}
    />
  );
}

function Meta({ article }: { article: Article }) {
  const t = useT();
  const locale = useLocale();
  return (
    <p className="flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-xs text-faint">
      <time dateTime={article.publishedAt}>{formatArticleDate(article.publishedAt, locale)}</time>
      <span aria-hidden>·</span>
      <span>{article.readMinutes} {t("min read", "min de lecture")}</span>
    </p>
  );
}

function ReadLink() {
  const t = useT();
  return (
    <span className="inline-flex items-center gap-1.5 text-sm font-medium text-fg">
      {t("Read the article", "Lire l’article")}
      <span aria-hidden className="text-muted transition-[color,transform] duration-150 group-hover:translate-x-0.5 group-hover:text-fg">
        →
      </span>
    </span>
  );
}

export function BlogPage() {
  const t = useT();
  const locale = useLocale();
  const sortedArticles = useMemo(() => getSortedArticles(locale), [locale]);
  const categories = useMemo(() => [...new Set(sortedArticles.map((a) => a.category))], [sortedArticles]);
  const [category, setCategory] = useState<string | null>(null);

  const visible = category ? sortedArticles.filter((a) => a.category === category) : sortedArticles;
  const featured = visible.find((a) => a.featured) ?? visible[0];
  const rest = visible.filter((a) => a !== featured);

  return (
    <div data-v2 className="bg-canvas text-fg">
      {/* Header */}
      <section className="pt-28 pb-10 sm:pt-32 sm:pb-12">
        <Container>
          <h1 className="rise max-w-[820px] text-[40px] leading-[1.05] font-medium tracking-[-0.03em] text-balance text-fg sm:text-[56px] lg:text-[64px]">
            {t("Field notes from the", "Notes de terrain de l’")} <span className="text-brand-display">{t("GACKS team", "équipe GACKS")}</span>
          </h1>
          <p
            className="rise mt-6 max-w-[560px] text-[17px] leading-[1.6] text-muted sm:text-lg dark:text-fg/80"
            style={{ animationDelay: "60ms" }}
          >
            {t(
              "How we think about software, websites and brands for Mauritian businesses, written from the projects we work on.",
              "Notre regard sur les logiciels, les sites web et les marques pour les entreprises mauriciennes, écrit à partir des projets sur lesquels nous travaillons.",
            )}
          </p>

          {categories.length > 1 ? (
            <div className="rise mt-8 border-t border-line pt-6" style={{ animationDelay: "120ms" }}>
              <div role="group" aria-label={t("Filter by category", "Filtrer par catégorie")} className="flex flex-wrap gap-2">
                {[null, ...categories].map((c) => {
                  const active = category === c;
                  return (
                    <button
                      key={c ?? "all"}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setCategory(c)}
                      className={cx(
                        "inline-flex h-9 items-center gap-2 rounded-[8px] px-3.5 text-sm transition-[color,background-color,box-shadow] duration-150",
                        active
                          ? "bg-surface-2 text-fg shadow-[var(--highlight)] ring-1 ring-line-strong"
                          : "text-muted ring-1 ring-line hover:text-fg",
                      )}
                    >
                      {c ?? t("All articles", "Tous les articles")}
                      <span className="font-mono text-xs text-faint tabular-nums">
                        {c ? sortedArticles.filter((a) => a.category === c).length : sortedArticles.length}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          ) : null}
        </Container>
      </section>

      {/* Featured */}
      {featured ? (
        <section className="pb-12 sm:pb-16">
          <Container>
            <Reveal key={featured.slug}>
              <Link
                href={articlePath(featured.slug)}
                className="group grid overflow-hidden rounded-[16px] bg-surface ring-1 ring-line transition-[box-shadow] duration-150 hover:ring-line-strong lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)]"
              >
                <div className="relative aspect-[16/10] overflow-hidden border-line max-lg:border-b lg:aspect-auto lg:min-h-[420px] lg:border-r">
                  <CoverImage
                    article={featured}
                    sizes="(min-width: 1024px) 620px, 100vw"
                    className="absolute inset-0 h-full w-full"
                  />
                </div>
                <div className="flex flex-col p-6 sm:p-10">
                  <p className="flex items-center gap-2 text-sm text-muted">
                    <Marker />
                    {featured.featured ? t("Featured", "À la une") : t("Latest", "Dernier article")}
                    <span aria-hidden className="text-faint">·</span>
                    <span className="text-faint">{featured.category}</span>
                  </p>
                  <h2 className="mt-5 text-[28px] leading-[1.15] font-medium tracking-[-0.025em] text-balance text-fg sm:text-[36px]">
                    {featured.title}
                  </h2>
                  <p className="mt-4 text-[16px] leading-relaxed text-muted">{featured.excerpt}</p>
                  <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-5 lg:mt-auto">
                    <Meta article={featured} />
                    <ReadLink />
                  </div>
                </div>
              </Link>
            </Reveal>
          </Container>
        </section>
      ) : null}

      {/* The rest, as an editorial list */}
      {rest.length ? (
        <section className="pb-24 sm:pb-32">
          <Container>
            <p className="mb-4 text-sm text-faint">{t("More articles", "Plus d’articles")}</p>
            <RevealGroup as="ul" className="border-t border-line">
              {rest.map((article) => (
                <RevealItem as="li" key={article.slug} className="border-b border-line">
                  <Link
                    href={articlePath(article.slug)}
                    className="group grid grid-cols-[minmax(0,1fr)_96px] items-center gap-5 py-6 sm:grid-cols-[180px_minmax(0,1fr)_140px] sm:gap-8"
                  >
                    <p className="self-start pt-1 font-mono text-xs leading-5 text-faint max-sm:hidden">
                      <time dateTime={article.publishedAt} className="block">
                        {formatArticleDate(article.publishedAt, locale)}
                      </time>
                      <span className="block">{article.readMinutes} {t("min read", "min de lecture")}</span>
                    </p>
                    <div>
                      <p className="text-[13px] text-faint">{article.category}</p>
                      <h3 className="mt-1.5 text-[19px] leading-snug font-medium tracking-[-0.015em] text-fg transition-colors duration-150 group-hover:text-brand-text sm:text-[22px]">
                        {article.title}
                      </h3>
                      <p className="mt-2 line-clamp-2 text-[15px] leading-relaxed text-muted max-sm:hidden">
                        {article.excerpt}
                      </p>
                      <div className="mt-2 sm:hidden">
                        <Meta article={article} />
                      </div>
                    </div>
                    <div className="relative aspect-[4/3] overflow-hidden rounded-[10px] ring-1 ring-line">
                      <CoverImage article={article} sizes="140px" className="absolute inset-0 h-full w-full" />
                    </div>
                  </Link>
                </RevealItem>
              ))}
            </RevealGroup>
          </Container>
        </section>
      ) : (
        <div className="pb-12" />
      )}

      <FinalCta />
    </div>
  );
}
