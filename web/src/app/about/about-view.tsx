import { AboutHero } from "@/components/about/about-hero";
import { WhoWeAre } from "@/components/about/who-we-are";
import { OurValues } from "@/components/about/our-values";
import { Philosophy } from "@/components/about/philosophy";
import { WorkWithUs } from "@/components/about/work-with-us";

export function AboutView() {
  return (
    <div>
      <AboutHero />
      <WhoWeAre />
      <OurValues />
      <Philosophy />
      <WorkWithUs />
    </div>
  );
}
