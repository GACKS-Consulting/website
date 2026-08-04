import { DesignHero } from "@/components/design/design-hero";
import { WhatWeDesign } from "@/components/design/what-we-design";
import { BrandIdentity } from "@/components/design/brand-identity";
import { BusinessMaterials } from "@/components/design/business-materials";
import { DigitalPrint } from "@/components/design/digital-print";
import { DesignProcess } from "@/components/design/design-process";
import { Packages } from "@/components/design/packages";

export function DesignView() {
  return (
    <div>
      <DesignHero />
      <WhatWeDesign />
      <BrandIdentity />
      <BusinessMaterials />
      <DigitalPrint />
      <DesignProcess />
      <Packages />
    </div>
  );
}
