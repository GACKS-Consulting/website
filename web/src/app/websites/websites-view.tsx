import { WebsitesHero, type WebsitesHeroVariant } from "@/components/websites/websites-hero";
import { PortfolioCarousel } from "@/components/ui/portfolio-carousel";
import { OurProcess } from "@/components/websites/our-process";
import { Advantages } from "@/components/websites/advantages";
import { Packages } from "@/components/websites/packages";

export function WebsitesView({ heroVariant = "image" }: { heroVariant?: WebsitesHeroVariant }) {
  return (
    <div>
      <WebsitesHero variant={heroVariant} />
      {heroVariant === "image" ? <PortfolioCarousel /> : null}
      <OurProcess />
      <Advantages />
      <Packages />
    </div>
  );
}
