import { ArticleHero } from "@/components/blog/article-hero";
import { ArticleImage } from "@/components/blog/article-image";
import { ReadingProgress } from "@/components/blog/reading-progress";
import { ArticleEnd } from "@/components/v2/blog/article-end";
import { H2, P, Strong } from "@/components/blog/prose";
import { getArticle } from "@/lib/blog";

const article = getArticle("ai-generated-design-isnt-a-brand-strategy")!;

export function ArticleView() {
  return (
    <div data-v2 className="bg-canvas text-fg">
      <ReadingProgress targetId="article-body" />

      <ArticleHero article={article}>
        Still Using <span className="text-brand-display">AI</span> to Generate Your
        Designs?
      </ArticleHero>

      <div className="mx-auto max-w-[760px] px-4 pt-12 sm:px-6">
        <article id="article-body">
          <P>
            We get it. You need a social post by lunchtime, a flyer for an
            offer that starts tomorrow, or something—anything—that makes the
            empty square on Instagram look less empty. So you open an AI tool,
            type &ldquo;make this look professional&rdquo; and pick the least strange
            option it gives you.
          </P>
          <P>
            It feels efficient. It is also the moment you have quietly handed
            off part of your business to something that has no idea what you
            sell, who you are trying to reach or why anyone should pick you
            over the business two doors down.
          </P>
          <P>
            AI can make an image in seconds. It cannot make the decisions your
            brand needs. A polished post is not the same thing as a considered
            design, and it is definitely not the same thing as a brand.
          </P>

          <H2 id="the-same-layout-problem">The same-layout problem</H2>
          <P>
            Ask an AI tool for a restaurant promotion, a beauty campaign or a
            business flyer and you will often get the same familiar recipe:
            oversized text, loud colours, stock-like imagery and a layout that
            could belong to almost anyone. Because, in a way, it does.
          </P>
          <P>
            It might look fine when you are staring at it alone on your phone.
            Put it next to ten other businesses doing exactly the same thing,
            though, and it has nothing to say about why someone should choose
            {" "}<Strong>you</Strong>. Recognition does not come from picking the
            most visually busy output. It comes from making the right choices,
            then making them consistently.
          </P>

          <ArticleImage
            src="https://assets.gacksconsulting.com/blogs/aug-02/aiposters.png"
            alt="Examples of loud, generic AI-generated promotional posters that use similar layouts and visual language"
            width={1100}
            height={530}
            wide
            priority
            chrome={false}
            frame={false}
          />

          <H2 id="context-is-the-work">Context is the work</H2>
          <P>
            A prompt does not know that your customers always ask about price
            before anything else. It does not know that your best work is
            actually your after-sales service, or that the thing which makes
            you different sounds boring until someone explains it properly. It
            does not know your business goals, your target audience or the
            reason your best customers keep coming back.
          </P>
          <P>
            And no, you should not be expected to know how to turn all of that
            into a layout either. That is the work you are pawning off when you
            ask AI to &ldquo;make a post&rdquo; instead of letting someone understand the
            business first. Those details are not finishing touches. They are
            the foundation for a useful design.
          </P>

          <ArticleImage
            src="/design/brand-identity-flatlay.png"
            alt="GACKS brand identity materials including printed cards, stationery and packaging"
            width={1440}
            height={960}
            frame={false}
            caption="Strong visual identity is built from decisions that work together — not a single generated image."
          />

          <H2 id="design-needs-judgment">Design needs judgment</H2>
          <P>
            Design is not decoration added after the real work is done. It is
            how you make the real work clear. Typography needs to create
            hierarchy. Colour needs to support the message. Spacing needs to
            make information easier to understand. The layout needs to get a
            customer to the next useful action instead of making them work for
            it.
          </P>
          <P>
            AI has seen these conventions before, so it can copy the shape of
            them. But it cannot tell when to simplify, when to break a rule or
            what matters most to your particular audience. That is human
            judgment. It turns a collection of attractive elements into clear
            communication, and makes a brand work on your website, your social
            channels, your documents and the small moments where customers
            decide whether you feel credible.
          </P>

          <H2 id="use-ai-with-purpose">Use AI with purpose</H2>
          <P>
            We are not against AI. It can help with research, early concepts
            and speeding up parts of a workflow. Use it to get unstuck, to
            explore or to do less of the repetitive work. Just do not use it as
            an excuse to skip the thinking behind your brand.
          </P>
          <P>
            Your business deserves more than whatever a prompt made in thirty
            seconds. It deserves a visual identity built around your goals,
            your audience and the difference only your business can offer.
          </P>
        </article>
      </div>

      <ArticleEnd slug="ai-generated-design-isnt-a-brand-strategy" />
    </div>
  );
}
