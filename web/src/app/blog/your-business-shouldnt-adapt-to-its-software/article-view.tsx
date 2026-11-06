import { ArticleHero } from "@/components/blog/article-hero";
import { ArticleImage } from "@/components/blog/article-image";
import { ReadingProgress } from "@/components/blog/reading-progress";
import { ArticleEnd } from "@/components/v2/blog/article-end";
import { H2, P, Strong } from "@/components/blog/prose";
import { getArticle } from "@/lib/blog";

const ASSETS = "https://assets.gacksconsulting.com/blogs/aug-01";

const article = getArticle("your-business-shouldnt-adapt-to-its-software")!;

export function ArticleView() {
  return (
    <div data-v2 className="bg-canvas text-fg">
      <ReadingProgress targetId="article-body" />

      <ArticleHero article={article}>
        Your Business Shouldn&apos;t Have to Adapt to{" "}
        <span className="text-brand-display">Its Software</span>
      </ArticleHero>

      <div className="mx-auto max-w-[760px] px-4 pt-12 sm:px-6">
        <article id="article-body">
          <H2 id="the-tool-pile-up">The tool pile-up</H2>
          <P>
            Most businesses we meet aren&apos;t short on software. They&apos;re
            drowning in it. A spreadsheet for stock that only one person
            really understands, and everyone else is scared to touch since a
            formula broke six months ago. A CRM half the team has quietly
            given up logging into, so half your customer history actually
            lives in someone&apos;s inbox instead. An invoicing tool that has
            never once talked to either of them, so someone retypes the same
            order by hand before it&apos;s finally billed. A folder of
            documents nobody can find twice — especially not the one time the
            person who saved it is on leave. You know the drill: scrolling
            back through WhatsApp for a quote you sent two months ago, or
            asking around the office because nobody&apos;s sure which number
            is actually correct anymore.
          </P>
          <P>
            None of it is connected, so every new customer means typing the
            same details into three different places, and &ldquo;what are our
            numbers this month&rdquo; depends entirely on who you ask and
            which tab they happen to have open.
          </P>
          <P>
            That&apos;s not a discipline problem. It&apos;s what happens when
            a business grows faster than the tools holding it together.
          </P>

          <H2 id="what-we-build-instead">What we build instead</H2>

          <ArticleImage
            src={`${ASSETS}/software.png`}
            alt="Custom software dashboard bringing customer management, inventory, quotes and internal tools into one platform"
            width={1014}
            height={608}
            frame={false}
            caption="Dashboards, customer management, inventory, quotes and internal tools — one platform instead of five."
          />

          <P>
            Custom software doesn&apos;t mean reinventing the wheel. It means
            putting your <Strong>dashboards, customer management, inventory,
            quotes</Strong> and internal tools in one place — built around how
            your business actually operates, not how a template assumed it
            would.
          </P>

          <ArticleImage
            src={`${ASSETS}/connected%20processes.png`}
            alt="Diagram showing CRM, invoicing, inventory and payment tools connected around one shared set of company data"
            width={1098}
            height={423}
            frame={false}
            caption="The tools finally talking to each other, instead of each one guarding its own copy of the data."
          />

          <P>
            Segmented data becomes one shared source of truth. Repeated data
            entry becomes a single form that updates everywhere. The extra
            steps you&apos;ve all just learned to live with disappear, because
            nobody designed them in on purpose — they&apos;re just what
            happens when five different tools try to run one business.
          </P>

          <H2 id="the-part-we-cant-automate">
            The part we can&apos;t automate
          </H2>
          <P>
            We can&apos;t tell you how your business should run. You already
            know that better than we ever will. What we can do is build the
            technology around it, instead of asking you to run your business
            around the technology.
          </P>
          <P>
            If you&apos;re spending more time moving information between
            tools than actually using it, that&apos;s usually the sign
            it&apos;s time to talk.
          </P>
        </article>
      </div>

      <ArticleEnd slug="your-business-shouldnt-adapt-to-its-software" />
    </div>
  );
}
