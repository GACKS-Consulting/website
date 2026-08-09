"use client";

import Link from "next/link";
import { motion, MotionConfig } from "framer-motion";
import { fadeUp, fadeUpStagger } from "@/lib/motion";
import { PixelBackdrop } from "@/components/blog/pixel-backdrop";
import { SplitHeading } from "@/components/blog/split-heading";
import { WipeArrow, WipeButton } from "@/components/ui/wipe-button";
import { formatArticleDate, type Article } from "@/lib/blog";

// Same animated pixel field as the home hero, with the article's H1 sitting in
// the protected white column down the middle. The headline uses GSAP SplitText
// (line-masked lift) while everything below it uses the site's framer-motion
// fadeUp cascade — the two are timed to overlap so the block reads as one move.

export function ArticleHero({
  article,
  children,
}: {
  article: Article;
  /** The H1 as JSX, so clauses can carry the serif-italic treatment. */
  children: React.ReactNode;
}) {
  return (
    <header className="relative isolate overflow-hidden bg-white pt-32 pb-4 sm:pt-36">
      <PixelBackdrop fadeHeight="46%" />

      <MotionConfig reducedMotion="user">
        <div className="mx-auto max-w-[900px] px-6 text-center">
          {/* Crawlable breadcrumb trail; the JSON-LD twin is on the page. */}
          <motion.nav
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            aria-label="Breadcrumb"
            className="font-geist text-sm tracking-[-0.01em] text-[#111]/40"
          >
            <ol className="flex flex-wrap items-center justify-center gap-2">
              <li>
                <Link href="/" className="transition-colors hover:text-[#111]">
                  Home
                </Link>
              </li>
              <li aria-hidden>/</li>
              <li>
                <Link href="/blog" className="transition-colors hover:text-[#111]">
                  Blog
                </Link>
              </li>
              <li aria-hidden>/</li>
              <li className="text-[#111]/70">{article.category}</li>
            </ol>
          </motion.nav>

          <SplitHeading
            as="h1"
            delay={0.12}
            className="mt-6 font-sans text-[clamp(2.25rem,5vw,4.25rem)] leading-[0.98] font-medium tracking-[-0.05em] text-[#111]"
          >
            {children}
          </SplitHeading>

          <motion.div
            variants={fadeUpStagger}
            initial="hidden"
            animate="visible"
            // Held back until the split lines are most of the way up.
            transition={{ delayChildren: 0.45 }}
          >
            <motion.p
              variants={fadeUp}
              className="mx-auto mt-7 max-w-[680px] font-geist text-[clamp(1.0625rem,1.4vw,1.25rem)] leading-[1.6] tracking-[-0.01em] text-[#111]/55"
            >
              {article.description}
            </motion.p>

            <motion.div
              variants={fadeUp}
              className="mt-8 flex flex-wrap items-center justify-center gap-x-3 gap-y-2 font-geist text-sm text-[#111]/45"
            >
              <span className="font-semibold text-[#111]/70">
                {article.author.name}
              </span>
              <Dot />
              <time dateTime={article.publishedAt}>
                {formatArticleDate(article.publishedAt)}
              </time>
              <Dot />
              <span>{article.readMinutes} min read</span>
            </motion.div>

            {article.regions.length > 0 ? (
              <motion.ul
                variants={fadeUp}
                className="mt-6 flex flex-wrap items-center justify-center gap-2"
              >
                {article.regions.map((region) => (
                  <li
                    key={region}
                    className="rounded-full border border-[#111]/10 bg-white/70 px-3 py-1 font-geist text-xs font-semibold tracking-[-0.01em] text-[#111]/60 backdrop-blur-sm"
                  >
                    {region}
                  </li>
                ))}
              </motion.ul>
            ) : null}

            <motion.div variants={fadeUp} className="mt-9">
              <WipeButton
                href="/contact"
                wipeColor="#1B46F4"
                wipeTextColor="#ffffff"
                contentClassName="gap-1.5"
                className="inline-flex rounded-lg bg-[#111] px-6 py-3 font-geist text-base font-semibold tracking-[-0.03em] text-white"
              >
                Get in touch
                <WipeArrow />
              </WipeButton>
            </motion.div>
          </motion.div>
        </div>
      </MotionConfig>
    </header>
  );
}

function Dot() {
  return <span aria-hidden className="size-[3px] rounded-full bg-[#111]/25" />;
}
