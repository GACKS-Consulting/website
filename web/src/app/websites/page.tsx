import type { Metadata } from "next";
import { WebsitesView } from "./websites-view";

export const metadata: Metadata = {
  title: "Websites — GACKS Consulting",
  description:
    "GACKS designs, develops and hosts websites that turn visitors into paying customers — fitted for all business needs.",
};

export default function Page() {
  return <WebsitesView />;
}
