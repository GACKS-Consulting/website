import { Hero } from "@/components/v2/home/hero";
import { SoftwareBento } from "@/components/v2/home/software-bento";
import {
  Faq,
  FinalCta,
  FromTheBlog,
  ProofBar,
  SelectedWork,
  ServicesOverview,
  Websites,
  WhyGacks,
} from "@/components/v2/home/sections";

// v2 homepage. Section order and copy: plans/site-v2-home-and-header.md §7.
// `data-v2` opts <main> out of the legacy light-only styling in globals.css.
export function HomeView() {
  return (
    <div data-v2 className="bg-canvas text-fg">
      <Hero />
      <ProofBar />
      <ServicesOverview />
      <SoftwareBento />
      <Websites />
      <SelectedWork />
      {/* Client reviews are temporarily hidden; Testimonials remains available in sections.tsx. */}
      {/* Colour break: this section flips to the opposite theme. */}
      <div className="band-invert">
        <WhyGacks />
      </div>
      <FromTheBlog />
      <Faq />
      <FinalCta />
    </div>
  );
}
