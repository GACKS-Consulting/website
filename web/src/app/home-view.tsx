import { HomeHero } from "@/components/home/home-hero";
import { Services } from "@/components/home/services";
import { FeaturedProduct } from "@/components/home/featured-product";
import { CtaSection } from "@/components/ui/cta-section";

export function HomeView() {
  return (
    <div>
      <HomeHero />
      <Services />
      <FeaturedProduct />
      <CtaSection />
    </div>
  );
}
