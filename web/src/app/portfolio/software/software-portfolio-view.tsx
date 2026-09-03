import { PortfolioHero } from "@/components/portfolio/portfolio-hero";
import { PortfolioTimeline } from "@/components/portfolio/portfolio-timeline";
import { WorkWithUs } from "@/components/about/work-with-us";

export function SoftwarePortfolioView() {
  return (
    <div>
      <PortfolioHero
        title={
          <>
            Platforms we&rsquo;ve{" "}
            <span className="font-serif text-[1.1em] italic">engineered</span>
          </>
        }
        description="ERPs, dashboards and mobile apps built around how a business actually runs. Scroll to walk through them."
      />
      <PortfolioTimeline />
      <WorkWithUs />
    </div>
  );
}
