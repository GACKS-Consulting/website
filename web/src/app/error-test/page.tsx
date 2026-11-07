import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Boom } from "./boom";

// Visit /error-test to see the error page. It exists in development only;
// in production it is a normal 404 unless ENABLE_ERROR_TEST=1 is set.

export const metadata: Metadata = { robots: { index: false, follow: false } };
export const dynamic = "force-dynamic";

export default function ErrorTest() {
  if (process.env.NODE_ENV === "production" && process.env.ENABLE_ERROR_TEST !== "1") notFound();
  return <Boom />;
}
