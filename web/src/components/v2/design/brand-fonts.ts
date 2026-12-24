import localFont from "next/font/local";

// Typefaces for the sample identities shown on /design. They belong to those
// brands, not to the GACKS site, so they are only loaded on this page.

export const piko = localFont({
  src: "../../../fonts/outfit/outfit.woff2",
  weight: "100 900",
});
export const lamer = localFont({
  src: "../../../fonts/cormorant-garamond/cormorant-garamond.woff2",
  weight: "300 700",
  adjustFontFallback: "Times New Roman",
});
export const moriva = localFont({
  src: "../../../fonts/marcellus/marcellus.woff2",
  weight: "400",
  adjustFontFallback: "Times New Roman",
});
