import type { Metadata } from "next";
import { NotFoundPage } from "@/components/v2/not-found-page";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false },
};

export default function NotFound() {
  return <NotFoundPage />;
}
