import { HomeHero } from "@/components/home/home-hero";
import { Services } from "@/components/home/services";
import { PortfolioCarousel } from "@/components/ui/portfolio-carousel";
import { CtaSection } from "@/components/ui/cta-section";

export function HomeView() {
  return (
    <div>
      <HomeHero />
      <Services />
      <PortfolioCarousel />
      <CtaSection />
    </div>
  );
}
