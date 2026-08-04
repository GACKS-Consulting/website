import type { Metadata } from "next";
import { DesignView } from "./design-view";

export const metadata: Metadata = {
  title: "Design",
  description:
    "Branding, business materials, and digital & print design from GACKS Consulting.",
};

export default function Page() {
  return <DesignView />;
}
