import Link from "next/link";
import Image from "next/image";
import { articlePath, formatArticleDate, type Article } from "@/lib/blog";

// Index card. `featured` swaps it to a two-column layout with the cover image
// beside the copy; the compact form stacks. The whole card is one link — the
// heading carries the accessible name, everything else is decoration.

export function ArticleCard({
  article,
  featured = false,
  /** Cover shown on the card. Falls back to a branded placeholder plate. */
  image,
}: {
  article: Article;
  featured?: boolean;
  image?: { src: string; alt: string; width: number; height: number };
}) {
  return (
    <article
      className={`group relative overflow-hidden rounded-2xl border border-[#e6e9ec] bg-white transition-all duration-300 ease-out hover:-translate-y-1 hover:border-[#111]/15 hover:shadow-[0_24px_50px_-30px_rgba(17,17,17,0.55)] ${
        featured ? "lg:grid lg:grid-cols-[1.05fr_1fr]" : ""
      }`}
    >
      <div
        className={`relative overflow-hidden bg-[#f6f7f8] ${
          featured ? "aspect-[16/10] lg:aspect-auto lg:h-full" : "aspect-[16/9]"
        }`}
      >
        {image ? (
          <Image
            src={image.src}
            alt={image.alt}
            width={image.width}
            height={image.height}
            quality={95}
            sizes="(min-width: 1024px) 620px, 100vw"
            className="h-full w-full object-cover object-left-top transition-transform duration-500 ease-out group-hover:scale-[1.03]"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center px-6 text-center font-geist text-xs text-[#111]/35">
            {article.coverLabel}
          </div>
        )}
      </div>

      <div className={`flex flex-col p-6 ${featured ? "sm:p-9" : "sm:p-7"}`}>
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-geist text-xs text-[#111]/40">
          <span className="rounded-full bg-[#1B46F4]/8 px-2.5 py-1 font-semibold text-[#1B46F4]">
            {article.category}
          </span>
          <time dateTime={article.publishedAt}>
            {formatArticleDate(article.publishedAt)}
          </time>
          <span aria-hidden>·</span>
          <span>{article.readMinutes} min read</span>
        </div>

        <h2
          className={`mt-4 font-sans leading-[1.05] font-medium tracking-[-0.04em] text-[#111] ${
            featured
              ? "text-[clamp(1.5rem,2.6vw,2.125rem)]"
              : "text-[clamp(1.25rem,1.9vw,1.5rem)]"
          }`}
        >
          <Link
            href={articlePath(article.slug)}
            // Stretched link: the card is the hit target, the heading is the name.
            className="before:absolute before:inset-0 before:content-[''] hover:text-[#1B46F4] focus-visible:outline-none"
          >
            {article.title}
          </Link>
        </h2>

        <p className="mt-4 font-geist text-[0.9375rem] leading-[1.65] text-[#111]/60">
          {article.excerpt}
        </p>

        <ul className="mt-5 flex flex-wrap gap-2">
          {article.regions.map((region) => (
            <li
              key={region}
              className="rounded-full border border-[#111]/10 px-2.5 py-1 font-geist text-[11px] font-semibold text-[#111]/50"
            >
              {region}
            </li>
          ))}
        </ul>

        <span className="mt-6 inline-flex items-center gap-1.5 font-geist text-sm font-semibold tracking-[-0.02em] text-[#111] transition-colors group-hover:text-[#1B46F4]">
          Read the article
          <svg
            aria-hidden
            viewBox="0 0 20 20"
            className="size-4 transition-transform duration-300 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            fill="none"
            stroke="currentColor"
            strokeWidth={1.8}
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M5 15 15 5" />
            <path d="M7.5 5H15v7.5" />
          </svg>
        </span>
      </div>
    </article>
  );
}
