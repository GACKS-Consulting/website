import { WebsitesHero } from "@/components/websites/websites-hero";
import { OurProcess } from "@/components/websites/our-process";
import { FeaturedWorks } from "@/components/websites/featured-works";
import { Advantages } from "@/components/websites/advantages";
import { Packages } from "@/components/websites/packages";

export function WebsitesView() {
  return (
    <div>
      <WebsitesHero />
      <OurProcess />
      <FeaturedWorks />
      <Advantages />
      <Packages />
    </div>
  );
}
