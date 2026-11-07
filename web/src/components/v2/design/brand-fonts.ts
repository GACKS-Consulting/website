import { Cormorant_Garamond, Marcellus, Outfit } from "next/font/google";

// Typefaces for the sample identities shown on /design. They belong to those
// brands, not to the GACKS site, so they are only loaded on this page.

export const piko = Outfit({ subsets: ["latin"], weight: ["500", "700"], display: "swap" });
export const lamer = Cormorant_Garamond({ subsets: ["latin"], weight: ["500", "600"], display: "swap" });
export const moriva = Marcellus({ subsets: ["latin"], weight: "400", display: "swap" });
