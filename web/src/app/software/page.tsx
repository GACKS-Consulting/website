import type { Metadata } from "next";
import { SoftwareView } from "./software-view";

export const metadata: Metadata = {
  title: "Software — Gacks Consulting",
  description:
    "Custom software built for every industry — ERP, CRM, e-commerce and bespoke systems designed around how your business actually runs.",
};

export default function Page() {
  return <SoftwareView />;
}
