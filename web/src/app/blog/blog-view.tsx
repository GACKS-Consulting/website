import { BlogHero } from "@/components/blog/blog-hero";
import { ArticleCard } from "@/components/blog/article-card";
import { IntegrationTicker } from "@/components/blog/integration-ticker";
import { CtaSection } from "@/components/ui/cta-section";
import { Reveal, RevealItem } from "@/components/ui/reveal";
import { sortedArticles } from "@/lib/blog";

// Covers per slug. Kept here rather than in lib/blog.ts so the registry stays
// free of layout concerns (dimensions, alt text) that only the index needs.
const COVERS: Record<
  string,
  { src: string; alt: string; width: number; height: number }
> = {
  "meta-ads-integration-with-wordpress-website": {
    src: "/blogs/scs-ads.png",
    alt: "Meta Events Manager showing Add to cart and Initiate checkout events on a live dataset",
    width: 1195,
    height: 828,
  },
  "seo-targeting-for-mauritian-businesses": {
    src: "/blogs/seo-1.png",
    alt: "Semrush position tracking scoped to Mauritius showing 9.38% visibility and top keyword positions, beside a site audit health score of 93%",
    width: 1541,
    height: 480,
  },
};

const TOPICS = [
  {
    title: "Tracking & attribution",
    body: "Meta Pixel, Conversions API, GA4 and Google Tag Manager — wired so the numbers you report are the numbers that happened.",
  },
  {
    title: "Websites that convert",
    body: "WordPress, WooCommerce and PrestaShop builds judged on leads and orders, not on how they look in a portfolio.",
  },
  {
    title: "Software & automation",
    body: "CRMs, internal tools and the integrations between them, for teams that have outgrown spreadsheets.",
  },
];

export function BlogView() {
  // One column of identically-sized cards. An explicit `featured: true` only
  // decides which post leads — it no longer changes how a card looks, so the
  // second article never reads as a lesser one.
  const featured = sortedArticles.find((article) => article.featured);
  const ordered = featured
    ? [featured, ...sortedArticles.filter((article) => article !== featured)]
    : sortedArticles;

  return (
    <div>
      <BlogHero />

      <section className="mx-auto max-w-[1240px] px-6 pb-6 sm:px-10">
        <Reveal stagger className="flex flex-col gap-8">
          {ordered.map((article) => (
            <RevealItem key={article.slug}>
              <ArticleCard article={article} image={COVERS[article.slug]} />
            </RevealItem>
          ))}
        </Reveal>
      </section>

      <div className="mt-14">
        <IntegrationTicker />
      </div>

      <section className="mx-auto max-w-[1240px] px-6 py-20 sm:px-10">
        <Reveal stagger>
          <RevealItem>
            <h2 className="max-w-2xl font-sans text-[clamp(1.875rem,3.2vw,2.75rem)] leading-[1.05] font-medium tracking-[-0.045em] text-[#111]">
              What we write about
            </h2>
          </RevealItem>
          <RevealItem>
            <p className="mt-4 max-w-xl font-geist text-[1.0625rem] leading-relaxed text-[#111]/50">
              Everything here comes out of client work. If we haven&apos;t
              shipped it, we don&apos;t write about it.
            </p>
          </RevealItem>

          <RevealItem>
            <div className="mt-12 grid gap-px overflow-hidden rounded-2xl bg-[#e6e9ec] md:grid-cols-3">
              {TOPICS.map((topic) => (
                <div key={topic.title} className="bg-white p-7">
                  <h3 className="font-sans text-lg font-medium tracking-[-0.03em] text-[#111]">
                    {topic.title}
                  </h3>
                  <p className="mt-3 font-geist text-sm leading-[1.7] text-[#111]/55">
                    {topic.body}
                  </p>
                </div>
              ))}
            </div>
          </RevealItem>
        </Reveal>
      </section>

      <CtaSection
        heading="Want this run on your account?"
        description="Book a free 15-minute call and we'll show you exactly where your tracking is leaking."
        ctaLabel="Book a free demo"
        ctaHref="/blog/meta-ads-integration-with-wordpress-website#book-a-demo"
      />
    </div>
  );
}
