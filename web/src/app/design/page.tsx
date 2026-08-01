import type { Metadata } from "next";
import { DesignView } from "./design-view";

export const metadata: Metadata = {
  title: "Design — Gacks Consulting",
  description:
    "Branding, business materials, and digital & print design from Gacks Consulting.",
};

export default function Page() {
  return <DesignView />;
}
