import { BlogHero } from "@/components/blog/blog-hero";
import { ArticleCard } from "@/components/blog/article-card";
import { CtaSection } from "@/components/ui/cta-section";
import { Reveal, RevealItem } from "@/components/ui/reveal";
import { sortedArticles } from "@/lib/blog";

// Covers per slug. Kept here rather than in lib/blog.ts so the registry stays
// free of layout concerns (dimensions, alt text) that only the index needs.
const COVERS: Record<
  string,
  { src: string; alt: string; width: number; height: number }
> = {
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

      <CtaSection
        heading="Want this built for your business?"
        description="Get in touch and we'll show you exactly what a unified platform would look like for your team."
      />
    </div>
  );
}
