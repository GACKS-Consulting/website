import { Link } from "@/i18n/navigation";
import { useLocale } from "next-intl";
import { formatArticleDate, type Article } from "@/lib/blog";
import { useT } from "@/lib/i18n";

// v2 article header: left-aligned in the reading column, breadcrumb above the
// title, the description as a standfirst and a quiet byline row. No backdrop
// and no hero CTA; the single call to action sits at the end of the article.

export function ArticleHero({
  article,
  children,
}: {
  article: Article;
  /** The H1 as JSX, so one phrase can carry the brand blue. */
  children: React.ReactNode;
}) {
  const t = useT();
  const locale = useLocale();
  return (
    <header className="mx-auto max-w-[760px] px-4 pt-28 sm:px-6 sm:pt-32">
      {/* Crawlable breadcrumb trail; the JSON-LD twin is on the page. */}
      <nav aria-label={t("Breadcrumb", "Fil d’Ariane")} className="rise text-sm text-faint">
        <ol className="flex flex-wrap items-center gap-2">
          <li>
            <Link href="/blog" className="inline-flex items-center gap-1.5 transition-colors duration-150 hover:text-fg">
              <span aria-hidden>←</span> Blog
            </Link>
          </li>
          <li aria-hidden>/</li>
          <li className="text-muted">{article.category}</li>
        </ol>
      </nav>

      <h1
        className="rise mt-6 text-[36px] leading-[1.08] font-medium tracking-[-0.03em] text-balance text-fg sm:text-[48px] lg:text-[56px]"
        style={{ animationDelay: "40ms" }}
      >
        {children}
      </h1>

      <p
        className="rise mt-6 text-[18px] leading-[1.6] text-muted sm:text-[20px] dark:text-fg/80"
        style={{ animationDelay: "80ms" }}
      >
        {article.description}
      </p>

      <div
        className="rise mt-8 flex flex-wrap items-center gap-x-3 gap-y-2 border-y border-line py-4 text-sm text-muted"
        style={{ animationDelay: "120ms" }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element -- tiny first-party SVG */}
        <img src="/GACKS%20Logo.svg" alt="" width={24} height={24} className="size-6" />
        <span className="text-fg">{article.author.name}</span>
        <span className="text-faint">{article.author.role}</span>
        <span aria-hidden className="text-faint">·</span>
        <time dateTime={article.publishedAt} className="font-mono text-xs text-faint">
          {formatArticleDate(article.publishedAt, locale)}
        </time>
        <span aria-hidden className="text-faint">·</span>
        <span className="font-mono text-xs text-faint">{article.readMinutes} {t("min read", "min de lecture")}</span>
      </div>

      {article.regions.length > 0 ? (
        <ul className="mt-4 flex flex-wrap gap-1.5">
          {article.regions.map((region) => (
            <li key={region} className="rounded-[6px] px-2 py-0.5 text-xs text-muted ring-1 ring-line">
              {region}
            </li>
          ))}
        </ul>
      ) : null}
    </header>
  );
}
