import { PortfolioHero } from "@/components/portfolio/portfolio-hero";
import { PortfolioTimeline } from "@/components/portfolio/portfolio-timeline";
import { WorkWithUs } from "@/components/about/work-with-us";

export function PortfolioView() {
  return (
    <div>
      <PortfolioHero />
      <PortfolioTimeline />
      <WorkWithUs />
    </div>
  );
}
