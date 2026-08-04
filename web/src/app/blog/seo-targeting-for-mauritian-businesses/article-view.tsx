import Link from "next/link";
import { ArticleHero } from "@/components/blog/article-hero";
import { ArticleImage } from "@/components/blog/article-image";
import { ArticleFigure } from "@/components/blog/article-figure";
import { ReadingProgress } from "@/components/blog/reading-progress";
import { DemoFab } from "@/components/blog/demo-fab";
import { StatBand } from "@/components/blog/stat-band";
import { TableOfContents } from "@/components/blog/table-of-contents";
import { DemoCta } from "@/components/blog/demo-cta";
import {
  Callout,
  FaqList,
  H2,
  H3,
  KeyTakeaways,
  LI,
  Lede,
  NumberedLI,
  OL,
  P,
  Strong,
  Table,
  UL,
} from "@/components/blog/prose";
import { articlePath, getArticle } from "@/lib/blog";
import { faqs, toc } from "./content";

const article = getArticle("seo-targeting-for-mauritian-businesses")!;

// Figures are from a live Semrush workspace for a Mauritian e-commerce client,
// so the numbers in the prose are the numbers on screen.
const TRACKING = [
  {
    value: "9.38%",
    label: "Local visibility",
    sub: "+2.50% in seven days, google.mu",
    accent: true,
  },
  { value: "2", label: "Keywords in the top 3", sub: "Positions 2 and 3" },
  { value: "93%", label: "Site health", sub: "0 errors, 241 warnings" },
  { value: "88", label: "Pages crawled", sub: "The whole site, audited weekly" },
];

export function ArticleView() {
  return (
    <div>
      <ReadingProgress targetId="article-body" />
      <DemoFab />

      <ArticleHero article={article}>
        SEO Targeting for{" "}
        <span className="font-serif font-normal italic tracking-normal">
          Mauritian
        </span>{" "}
        Businesses
      </ArticleHero>

      <div className="mx-auto max-w-[1240px] px-6 pt-14 pb-8 sm:px-10">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_240px] lg:gap-16">
          <article id="article-body" className="min-w-0 max-w-[760px]">
            <Lede>
              Ranking number one in Mauritius is not an easy feat — but it is a
              different feat to ranking number one anywhere else. The market is
              small, the competition is thin, and almost every measurement tool
              you will open is pointed at the wrong country by default. That last
              part matters more than anything: most Mauritian businesses are
              reading a dashboard that tells them they do not exist, while they
              are quietly sitting in the top three on Google.mu.
            </Lede>

            <KeyTakeaways
              points={[
                "Scope every tool to Mauritius before you judge anything. A site ranking #2 and #3 on google.mu showed an Authority Score of 7 and zero organic traffic on its US-scoped dashboard.",
                "Position Tracking against google.mu is the only ranking number worth reporting to a Mauritian business. Global visibility scores are noise here.",
                "With a handful of real competitors, full competitor analysis is achievable in an afternoon — authority, referring domains, backlinks and traffic for every player in your niche.",
                "Warnings are not errors. A 93% health score with 241 warnings and zero errors is a healthy site, and chasing the warnings to zero is usually wasted budget.",
                "AI visibility across ChatGPT, Gemini and AI Overviews is currently zero for most Mauritian businesses — which makes it the cheapest opportunity on the board.",
              ]}
            />

            <H2 id="a-different-game">
              Ranking in Mauritius is a different game
            </H2>
            <P>
              In a large market, SEO is a war of attrition against thousands of
              well-funded competitors. In Mauritius, most commercial keywords are
              contested by somewhere between five and thirty local sites, and a
              meaningful share of those have never had a technical audit in their
              lives. The implication is uncomfortable but useful: the ceiling is
              lower, and so is the floor. You do not need a heroic content
              operation to reach page one. You need to not be broken, to target
              the right terms, and to be measured against the right country.
            </P>
            <P>
              The flip side is that search volumes are small. A keyword doing
              1,600 searches a month globally might do forty here. Chasing volume
              is the wrong instinct — chasing <Strong>intent</Strong>{" "}
              is the right one. Forty people searching &ldquo;black seed soap&rdquo; in
              Mauritius are worth considerably more to a soap business than four
              thousand curious readers in the United States who cannot buy from
              you.
            </P>

            <H2 id="scope-your-data">Why your dashboard says zero</H2>
            <P>
              This is the single most common reason a Mauritian business believes
              its SEO is not working. Open Semrush, Ahrefs or any similar tool and
              the root-domain overview defaults to a <Strong>United States</Strong>{" "}
              database. For the client whose data appears throughout this article,
              that overview reads:
            </P>
            <UL>
              <LI>
                <Strong>Authority Score 7</Strong>, Semrush Rank 39.2M and falling
              </LI>
              <LI>
                <Strong>Organic Traffic 0</Strong> and exactly{" "}
                <Strong>1 organic keyword</Strong>
              </LI>
              <LI>
                <Strong>97 referring domains</Strong>, down 2%, with 187 backlinks
                lost
              </LI>
              <LI>
                <Strong>AI visibility 0</Strong> — zero mentions and zero cited
                pages across ChatGPT, Google AI Overviews, AI Mode and Gemini
              </LI>
            </UL>
            <P>
              Read cold, that is a dead website. Now scope the same account to
              Mauritius.
            </P>

            <ArticleImage
              src="/blogs/seo-1.png"
              alt="Semrush Position Tracking scoped to Mauritius on Google showing 9.38 percent visibility up 2.5 percent, two keywords in the top three, and a Site Audit panel showing 93 percent site health with zero errors and 241 warnings across 88 crawled pages"
              width={1541}
              height={480}
              priority
              wide
              caption="Position Tracking set to Mauritius (Google), English — 29 Jul to 4 Aug 2026. The same domain the US dashboard reported as having zero traffic."
            />

            <StatBand stats={TRACKING} />

            <Callout label="Both numbers are true">
              The US overview and the Mauritius tracking describe the same site on
              the same day. Neither is lying. The US database genuinely has almost
              nothing on this domain, because almost nobody in the US searches for
              it and almost no US site links to it. That figure is simply not a
              measurement of whether the business is winning in the only market it
              sells to.
            </Callout>

            <P>
              So the first rule of SEO for a Mauritian business is procedural, not
              strategic: <Strong>set the database to Mauritius, set Position
              Tracking to google.mu, set the language, and never report a global
              number to a local client again.</Strong> Everything downstream
              depends on it.
            </P>

            <H2 id="position-tracking">Reading position tracking properly</H2>
            <P>
              With the scope corrected, the picture becomes actionable.{" "}
              <Strong>Visibility of 9.38%, up 2.50% in a week.</Strong> Visibility
              is a weighted measure of where you rank across your tracked keyword
              set — it is not a percentage of traffic, and comparing it between
              two different keyword sets is meaningless. What matters is the
              direction and the composition underneath it.
            </P>

            <Table
              caption="Tracked keyword positions and weekly movement for a Mauritian e-commerce site"
              head={["Keyword", "Position", "Weekly change", "Visibility"]}
              rows={[
                ["goji berry", "2", "▲ 1", "4.91%"],
                ["black seed soap", "3", "▲ 2", "3.73%"],
                ["soap", "23", "▲ 6", "0.38%"],
                ["candle", "24", "▲ 76", "0.37%"],
                ["hair growth oil", "—", "▼ 67", "0%"],
                ["lip balm", "—", "not ranking", "0%"],
              ]}
            />

            <P>What that table is actually telling you:</P>
            <UL>
              <LI>
                <Strong>Two keywords carry 92% of the visibility.</Strong>{" "}
                The long-tail terms — &ldquo;goji berry&rdquo;, &ldquo;black seed
                soap&rdquo; — are doing all the work. This is the correct shape
                for a small market.
              </LI>
              <LI>
                <Strong>&ldquo;candle&rdquo; jumped 76 positions in a week.</Strong>{" "}
                That is what a technical fix looks like on a low-competition
                keyword. It also means the position is unstable and will move
                again; do not celebrate yet.
              </LI>
              <LI>
                <Strong>&ldquo;hair growth oil&rdquo; fell 67 places out of the
                index.</Strong> Something changed — a page removed, a redirect
                broken, or a competitor moved. This is the row to investigate
                first, because losses are cheaper to reverse than gains are to
                win.
              </LI>
              <LI>
                <Strong>The head terms are stuck in the twenties.</Strong>{" "}
                &ldquo;soap&rdquo; and &ldquo;candle&rdquo; are broad, generic and
                contested. They are not where the next win is.
              </LI>
            </UL>

            <Callout label="The trap">
              Clients ask to rank for &ldquo;soap&rdquo;. Position 23 on
              &ldquo;soap&rdquo; is worth 0.38% visibility; position 3 on
              &ldquo;black seed soap&rdquo; is worth 3.73% — ten times more, from a
              term that is ten times easier to win and attracts someone who
              already knows what they want to buy.
            </Callout>

            <H2 id="keyword-strategy">Choosing keywords in a small market</H2>
            <P>
              The standard advice — find high-volume, low-difficulty keywords —
              breaks down when the entire country generates fewer searches than a
              mid-sized European city. The approach that works here is different:
            </P>
            <OL>
              <NumberedLI step={1} title="Start from what you sell, not from a tool.">
                {" "}
                List every product and service by the words a customer would
                actually type. Volume data for Mauritius is thin and frequently
                reports zero for terms that demonstrably convert.
              </NumberedLI>
              <NumberedLI step={2} title="Take the specific term over the broad one.">
                {" "}
                &ldquo;Black seed soap&rdquo; over &ldquo;soap&rdquo;.
                &ldquo;Wedding photographer Grand Baie&rdquo; over
                &ldquo;photographer&rdquo;. Specificity is both easier to rank and
                closer to a purchase.
              </NumberedLI>
              <NumberedLI step={3} title="Add the place name where it is natural.">
                {" "}
                Mauritians searching for a service routinely add a location —
                Port Louis, Curepipe, Grand Baie, Flic en Flac. Service businesses
                should have a page per area they genuinely serve, and no pages for
                areas they do not.
              </NumberedLI>
              <NumberedLI step={4} title="Cover both languages where it matters.">
                {" "}
                Search behaviour here is bilingual and inconsistent. Some
                categories are searched in English, some in French, plenty in
                both. Track both and let the data decide rather than guessing.
              </NumberedLI>
              <NumberedLI step={5} title="Track losses as closely as gains.">
                {" "}
                In a set this small, one keyword dropping out of the index moves
                your whole visibility number. Weekly tracking catches it while it
                is still cheap to fix.
              </NumberedLI>
            </OL>

            <ArticleFigure
              brief="Keyword map for a Mauritian business: head terms, long-tail product terms and location-modified service terms, each annotated with local volume, difficulty and buying intent."
              alt="Keyword strategy map for a Mauritian business showing head terms, long-tail product terms and location-based service terms with local search volume and intent"
              caption="Placeholder — the keyword map we build before writing a single page."
            />

            <H2 id="competitor-analysis">
              Competitor analysis that means something
            </H2>
            <P>
              This is where a small market becomes an advantage. In the UK you can
              analyse competitors forever and never see the whole board. In
              Mauritius your real competition for a given niche is usually under a
              dozen sites, and you can profile every one of them completely.
            </P>

            <ArticleImage
              src="/blogs/seo-3.png"
              alt="Semrush competitor comparison table showing authority score, referring domains, backlinks, referring IPs, monthly visits and organic traffic for five competing domains"
              width={1183}
              height={251}
              wide
              caption="Five competitors side by side. The rows that matter are not the biggest ones."
            />

            <P>
              Read that table left to right and the strategy writes itself:
            </P>
            <UL>
              <LI>
                <Strong>Authority Score 24, 320 referring domains, 953 organic
                traffic.</Strong> This is the one to beat. Moderate authority,
                sensible link profile, and it is converting that into actual
                traffic. Everything they rank for is a target list.
              </LI>
              <LI>
                <Strong>Authority Score 21, 626 referring domains, 44,700
                backlinks — and 103 organic traffic.</Strong> Forty-four thousand
                backlinks producing almost nothing. That is a low-quality or
                historic link profile, and it is a warning, not a benchmark. Do
                not try to match this number.
              </LI>
              <LI>
                <Strong>Authority Score 5, 122 domains, no traffic data.</Strong>{" "}
                A site that has not started. If this is a direct competitor, the
                niche is genuinely open.
              </LI>
              <LI>
                <Strong>The middle rows — 14 and 20.</Strong> Realistic
                twelve-month targets. Getting from an Authority Score of 7 to the
                high teens is achievable work; getting to 24 is a plan.
              </LI>
            </UL>

            <Callout>
              The 44.7K-backlinks-for-103-visitors row is the most instructive
              line in the whole table. Backlink <em>count</em> is close to
              meaningless. Referring domains, their relevance and their own
              authority are what move rankings — and a huge count with no traffic
              usually signals directory spam or a legacy negative-SEO problem.
            </Callout>

            <H2 id="backlinks">Authority and referring domains</H2>
            <P>
              Twelve months of authority and referring domains for the same
              competitive set, plotted together:
            </P>

            <ArticleImage
              src="/blogs/seo-2.png"
              alt="Twelve-month Semrush charts comparing Authority Score and Referring Domains across five competing domains, with one competitor's referring domains declining from 998 to around 600"
              width={1545}
              height={260}
              wide
              caption="Authority Score and Referring Domains, Oct 2025 to Jul 2026. Note how flat the authority lines are compared to the movement in domains."
            />

            <P>Two things stand out, and both are strategically useful.</P>

            <H3>Authority barely moves</H3>
            <P>
              Every competitor sits between roughly 0 and 25, and none of them
              moves more than a few points across an entire year. Authority Score
              is a slow, logarithmic, third-party estimate — it is a useful
              relative benchmark and a terrible KPI. If someone is selling you a
              monthly retainer with Authority Score as the reported outcome, you
              will be paying for a flat line.
            </P>

            <H3>The leader is bleeding links</H3>
            <P>
              The purple line drops from <Strong>998 referring domains to around
              600</Strong> over twelve months — a 40% decline. Meanwhile two
              competitors are grinding steadily upward. Link profiles decay by
              default: sites close, pages get pruned, directories die. Doing
              nothing is a losing position, and a leader who has stopped
              acquiring links is a leader you can catch.
            </P>
            <P>
              For a Mauritian business the practical link sources are local and
              unglamorous: business directories that are actually maintained,
              chamber of commerce and industry association listings, local press
              and lifestyle sites, supplier and stockist pages, sponsorships, and
              genuine partnerships with complementary businesses. Twenty relevant
              Mauritian domains will outperform two thousand scraped ones, and
              they are attainable.
            </P>

            <H2 id="technical-health">Site health: 0 errors, 241 warnings</H2>
            <P>
              The Site Audit panel in the first screenshot reports{" "}
              <Strong>93% site health, 0 errors, 241 warnings, 88 pages
              crawled.</Strong> That is a healthy site, and it is worth explaining
              why, because the number 241 frightens people into paying for work
              they do not need.
            </P>

            <Table
              caption="How to triage Semrush site audit issues by severity"
              head={["Severity", "What it means", "What to do"]}
              rows={[
                [
                  "Errors",
                  "Genuinely broken — broken internal links, pages returning 4xx/5xx, duplicate titles, non-indexable pages you meant to index.",
                  "Fix all of them. Zero errors is the standard, and this site is already there.",
                ],
                [
                  "Warnings",
                  "Imperfect but rarely fatal — missing alt text, thin meta descriptions, long titles, low word count, images without compression.",
                  "Triage. Fix the ones on pages that matter commercially; ignore the rest. 241 warnings across 88 pages is under three per page.",
                ],
                [
                  "Notices",
                  "Informational — outgoing external links, blocked resources, URLs with parameters.",
                  "Read once, act almost never.",
                ],
              ]}
            />

            <P>
              The warnings worth acting on for a Mauritian site, in order:
              missing or duplicate meta descriptions on commercial pages
              (Google rewrites them, but a good one still lifts click-through),
              image weight (mobile connections here are not uniformly fast),
              missing alt text (accessibility first, image search second), and
              thin category pages that exist but say nothing.
            </P>

            <Callout label="Crawl budget is not your problem">
              88 pages. Google will crawl that comfortably. Crawl budget is a
              genuine constraint above roughly 10,000 URLs — for a site this size
              it is a distraction, and any proposal built around it is selling
              you complexity.
            </Callout>

            <H2 id="ai-search">AI search: the new zero</H2>
            <P>
              The AI visibility panel for this domain reads zero across the board:
              zero mentions and zero cited pages in ChatGPT, Google AI Overviews,
              AI Mode and Gemini. For almost every Mauritian business we look at,
              that is the current number — including businesses ranking well in
              classic search.
            </P>
            <P>
              It is worth being calm about this. AI search referral volume in
              Mauritius today is small, and nobody should be reallocating a budget
              away from things that work. But the cost of positioning for it is
              close to zero, because the work overlaps almost entirely with good
              SEO:
            </P>
            <UL>
              <LI>
                <Strong>Answer questions directly, near the top of the page.</Strong>{" "}
                Language models quote self-contained passages. A paragraph that
                answers the question without needing the three above it is a
                citable passage.
              </LI>
              <LI>
                <Strong>Structured data.</Strong>{" "}
                Organization, LocalBusiness, Product, FAQPage and Article schema make your facts machine-legible
                — for Google&apos;s crawler and for everything downstream of it.
              </LI>
              <LI>
                <Strong>Be mentioned elsewhere.</Strong> Models draw on
                third-party sources. Local press, directories and partner sites
                that describe what you do in plain language are what get repeated
                back.
              </LI>
              <LI>
                <Strong>Real expertise, plainly stated.</Strong> Named authors,
                real credentials, specific numbers, and a willingness to say what
                did not work. Generic marketing copy is exactly what these systems
                filter out.
              </LI>
            </UL>

            <ArticleFigure
              brief="AI visibility panel showing zero mentions across ChatGPT, AI Overviews, AI Mode and Gemini, paired with a checklist of the schema and content changes that produce first citations."
              alt="AI search visibility dashboard showing zero mentions across ChatGPT, Google AI Overviews, AI Mode and Gemini alongside a remediation checklist"
              caption="Placeholder — AI visibility baseline and the fixes that move it."
            />

            <H2 id="local-signals">
              Local signals that actually move Mauritius
            </H2>
            <P>
              Beyond the site itself, a short list does most of the work in this
              market — and most local businesses have done none of it.
            </P>
            <UL>
              <LI>
                <Strong>Google Business Profile, properly filled in.</Strong>{" "}
                Correct category, real opening hours, service areas, photos that
                are not stock, and products or services listed individually. For
                anyone with a physical location this outperforms almost any
                on-site change.
              </LI>
              <LI>
                <Strong>Reviews, requested systematically.</Strong> Not bought,
                not incentivised — asked for, every time, by a process rather than
                by whoever remembers. Volume and recency both count.
              </LI>
              <LI>
                <Strong>Consistent name, address and phone number.</Strong> The
                same format everywhere: your site, your profile, every directory.
                Inconsistency here quietly suppresses local ranking.
              </LI>
              <LI>
                <Strong>MUR pricing and local delivery information.</Strong> A
                page that prices in euros and does not say whether it delivers to
                Rodrigues is failing a local intent test regardless of its
                keywords.
              </LI>
              <LI>
                <Strong>Fast on a mobile connection.</Strong> Test on 4G, not on
                office fibre. Compress the images. This is the most common
                unforced error we find.
              </LI>
            </UL>

            <H2 id="toolstack">The tools we actually use</H2>
            <P>
              No tool ranks a site. They tell you where to point the work — which
              is most of the value, provided they are configured for the right
              country.
            </P>

            <Table
              caption="The SEO toolstack we run for Mauritian clients and what each is for"
              head={["Tool", "What we use it for", "Cost"]}
              rows={[
                [
                  "Semrush",
                  "Position Tracking against google.mu, weekly site audits, competitor profiling, backlink gap analysis. The screenshots in this article are all Semrush.",
                  "Paid",
                ],
                [
                  "Google Search Console",
                  "The only source of truth for what Google actually shows you for. Real impressions, real clicks, real queries — no estimates.",
                  "Free",
                ],
                [
                  "Google Analytics 4",
                  "What visitors do after they land. Pointless without conversion events configured properly.",
                  "Free",
                ],
                [
                  "Google Business Profile",
                  "Local pack ranking, reviews, map visibility. The highest-leverage free tool for any business with a physical presence.",
                  "Free",
                ],
                [
                  "PageSpeed Insights / CrUX",
                  "Core Web Vitals from real field data rather than a lab score. Test the mobile numbers, ignore the desktop vanity score.",
                  "Free",
                ],
              ]}
            />

            <Callout label="Start free">
              If budget is tight, Search Console plus a properly completed Google
              Business Profile will take a Mauritian business most of the way.
              Semrush earns its cost once you need competitor intelligence and
              weekly position tracking you can report on — not before.
            </Callout>

            <H2 id="ninety-day-plan">A 90-day plan</H2>
            <P>
              This is the sequence we run. It is front-loaded with measurement
              because, as the first section of this article demonstrates, the
              wrong scope makes everything after it wrong too.
            </P>
            <OL>
              <NumberedLI step={1} title="Days 1–14 — Measure correctly.">
                {" "}
                Search Console verified, GA4 with real conversion events, Position
                Tracking configured for Mauritius and google.mu with a keyword set
                built from what you sell, and a full site audit. Baseline
                everything so the next 76 days are provable.
              </NumberedLI>
              <NumberedLI step={2} title="Days 15–35 — Fix what is broken.">
                {" "}
                Every error to zero. Triaged warnings on commercial pages.
                Compressed images, sane titles and meta descriptions, internal
                links that make sense, schema markup on the pages that deserve it.
              </NumberedLI>
              <NumberedLI step={3} title="Days 36–60 — Own your specific terms.">
                {" "}
                A real page for each product or service term worth having, written
                for someone about to buy. Location pages only where you genuinely
                serve. Google Business Profile completed and a review process
                started.
              </NumberedLI>
              <NumberedLI step={4} title="Days 61–90 — Earn links and read the data.">
                {" "}
                Local directories, associations, press, suppliers and partners.
                Then read Position Tracking against the day-14 baseline, and put
                the next quarter&apos;s budget where the movement actually was.
              </NumberedLI>
            </OL>

            <Callout label="One thing to take away">
              Before you spend a rupee on SEO, scope your tools to Mauritius. Half
              the businesses we speak to are convinced their site is invisible
              when it is already ranking — and the other half are reporting a
              global number that means nothing to their customers.
            </Callout>

            <H2 id="faq">Frequently asked questions</H2>
            <FaqList faqs={faqs} />

            <div className="mt-16 rounded-2xl border border-[#e6e9ec] bg-[#f6f7f8] p-6 sm:p-8">
              <p className="font-geist text-sm leading-relaxed text-[#111]/65">
                <Strong>Written by the GACKS Consulting growth engineering team.</Strong>{" "}
                We build websites and the measurement behind them for businesses
                in Mauritius, the UAE and across Africa. The Semrush screenshots
                in this article are from a live client workspace, published with
                permission. Related reading:{" "}
                <Link
                  href={articlePath(
                    "meta-ads-integration-with-wordpress-website",
                  )}
                  className="font-semibold text-[#1B46F4] underline underline-offset-4 hover:text-[#111]"
                >
                  Meta Ads integration with a WordPress website
                </Link>
                , or{" "}
                <Link
                  href="/contact"
                  className="font-semibold text-[#1B46F4] underline underline-offset-4 hover:text-[#111]"
                >
                  get in touch
                </Link>
                .
              </p>
            </div>
          </article>

          <aside className="hidden lg:block">
            <TableOfContents items={toc} />
          </aside>
        </div>
      </div>

      <DemoCta
        source="blog-seo-mauritius-demo"
        topic="SEO targeting — Mauritius"
        heading="Find out where you"
        headingAccent="actually rank."
        description="A free fifteen minutes with the people who would do the work. We'll pull your real Mauritius rankings up on screen and tell you what is standing between you and page one. No charge, no obligation."
        promises={[
          "Your true position tracking, scoped to google.mu — not a global vanity score",
          "A live site audit: what is broken, what is only a warning, what to ignore",
          "The competitors you can realistically overtake this year, and how",
          "A straight answer on cost and timeline before you spend anything",
        ]}
        formBlurb="No pitch deck. We open Semrush and Search Console on your domain, show you where you actually rank in Mauritius, and tell you what it takes to move. If we're not the right fit, we'll say so."
        focusOptions={[
          "Not ranking on Google.mu at all",
          "Ranking but getting no enquiries",
          "Losing positions we used to hold",
          "Competitors outranking us locally",
          "No Google Business Profile set up",
          "Site is slow or technically broken",
        ]}
        notesPlaceholder="We sell in Mauritius but our agency reports global numbers we don't understand..."
      />
    </div>
  );
}
