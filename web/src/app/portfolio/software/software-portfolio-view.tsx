import { PortfolioTimeline } from "@/components/portfolio/portfolio-timeline";
import { FinalCta } from "@/components/v2/home/sections";

// The header (title + tabs) comes from app/portfolio/layout.tsx.
export function SoftwarePortfolioView() {
  return (
    <>
      <PortfolioTimeline />
      <div className="pt-24 sm:pt-32">
        <FinalCta />
      </div>
    </>
  );
}
