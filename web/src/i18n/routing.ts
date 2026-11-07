import { defineRouting } from "next-intl/routing";

// English lives at the root (/websites), French under /fr (/fr/websites).
// No automatic redirect from the browser language: the URL decides, which is
// predictable for visitors and what search engines expect.
export const routing = defineRouting({
  locales: ["en", "fr"],
  defaultLocale: "en",
  localePrefix: "as-needed",
  localeDetection: false,
});

export type Locale = (typeof routing.locales)[number];
