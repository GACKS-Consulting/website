import { PortfolioHero } from "@/components/portfolio/portfolio-hero";
import { PortfolioCarousel } from "@/components/ui/portfolio-carousel";
import { Concepts } from "@/components/portfolio/concepts";
import { WorkWithUs } from "@/components/about/work-with-us";

export function PortfolioView() {
  return (
    <div>
      <PortfolioHero
        title={
          <>
            Websites we&rsquo;ve{" "}
            <span className="font-serif text-[1.1em] italic">put live</span>
          </>
        }
        description="Every site here is running today — open any of them. Below, the Figma directions we explored along the way."
      />
      {/* The hero already carries the eyebrow and heading, so the carousel drops
          its own intro — which also drops the action button, since on this page
          it would link straight back here. */}
      <PortfolioCarousel intro={null} />
      <Concepts />
      <WorkWithUs />
    </div>
  );
}
