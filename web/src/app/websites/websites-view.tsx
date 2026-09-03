import { WebsitesHero } from "@/components/websites/websites-hero";
import { PortfolioCarousel } from "@/components/ui/portfolio-carousel";
import { OurProcess } from "@/components/websites/our-process";
import { Advantages } from "@/components/websites/advantages";
import { Packages } from "@/components/websites/packages";

export function WebsitesView() {
  return (
    <div>
      <WebsitesHero />
      <PortfolioCarousel />
      <OurProcess />
      <Advantages />
      <Packages />
    </div>
  );
}
