import { Link } from "@/i18n/navigation";
import { articlePath, formatArticleDate, sortedArticles } from "@/lib/blog";
import { FinalCta } from "../home/sections";

// Closing block for an article: the next article to read, then the shared
// final CTA. "Next" wraps around, so the newest post points at the oldest.

export function ArticleEnd({ slug }: { slug: string }) {
  const index = sortedArticles.findIndex((a) => a.slug === slug);
  const next = sortedArticles.length > 1 ? sortedArticles[(index + 1) % sortedArticles.length] : null;

  return (
    <>
      <div className="mx-auto max-w-[760px] px-4 pt-16 pb-24 sm:px-6 sm:pb-32">
        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-line pt-6 text-sm">
          <Link href="/blog" className="inline-flex items-center gap-1.5 text-muted transition-colors duration-150 hover:text-fg">
            <span aria-hidden>←</span> All articles
          </Link>
          <span className="text-faint">Written by the GACKS team in Mauritius</span>
        </div>

        {next ? (
          <Link
            href={articlePath(next.slug)}
            className="group mt-8 block rounded-[16px] bg-surface p-6 ring-1 ring-line transition-[box-shadow] duration-150 hover:ring-line-strong sm:p-8"
          >
            <p className="text-sm text-faint">Next article</p>
            <p className="mt-3 text-[22px] leading-[1.3] font-medium tracking-[-0.02em] text-balance text-fg transition-colors duration-150 group-hover:text-brand-text">
              {next.title}
            </p>
            <p className="mt-2 line-clamp-2 text-[15px] leading-relaxed text-muted">{next.excerpt}</p>
            <p className="mt-5 flex items-center justify-between gap-4 font-mono text-xs text-faint">
              <span>
                {formatArticleDate(next.publishedAt)} · {next.readMinutes} min read
              </span>
              <span aria-hidden className="font-sans text-base text-muted transition-[color,transform] duration-150 group-hover:translate-x-0.5 group-hover:text-fg">
                →
              </span>
            </p>
          </Link>
        ) : null}
      </div>

      <FinalCta />
    </>
  );
}
