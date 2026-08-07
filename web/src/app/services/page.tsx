import type { Metadata } from "next";
import { ServicesView } from "./services-view";

// Placeholder page, not part of the site's real navigation or sitemap.
// Keep it out of search entirely rather than giving it real metadata.
export const metadata: Metadata = {
  robots: { index: false, follow: false },
};

export default function Page() {
  return <ServicesView />;
}
