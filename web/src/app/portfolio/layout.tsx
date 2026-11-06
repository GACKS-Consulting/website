import type { ReactNode } from "react";
import { PortfolioHeader } from "@/components/v2/portfolio/portfolio-header";

// Both portfolio tabs share this layout, so the header (and its tab switch)
// stays mounted while the content below changes.
export default function PortfolioLayout({ children }: { children: ReactNode }) {
  return (
    <div data-v2 className="bg-canvas text-fg">
      <PortfolioHeader />
      {children}
    </div>
  );
}
