import { notFound } from "next/navigation";

// Catches every unknown URL inside a language so it renders the styled
// not-found page (with the header, footer and the right language).
export default function CatchAll() {
  notFound();
}
