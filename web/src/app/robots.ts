import type { MetadataRoute } from "next";
import { absoluteUrl } from "@/lib/site";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        // Nothing under /api is a page; keeping crawlers out of it saves budget
        // and stops the form endpoints appearing in coverage reports.
        disallow: ["/api/", "/proposal/"],
      },
    ],
    sitemap: absoluteUrl("/sitemap.xml"),
  };
}
