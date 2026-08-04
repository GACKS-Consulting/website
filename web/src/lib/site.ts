// Single source of truth for anything that needs an absolute URL — canonicals,
// Open Graph tags, JSON-LD and the sitemap. Override the host per environment
// with NEXT_PUBLIC_SITE_URL (preview deploys, staging) so canonical tags never
// point at production from a preview build.

export const siteName = "GACKS Consulting";

export const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.gacksconsulting.com"
).replace(/\/+$/, "");

export function absoluteUrl(path: string) {
  return `${siteUrl}${path.startsWith("/") ? path : `/${path}`}`;
}

export const organization = {
  name: siteName,
  url: siteUrl,
  logo: absoluteUrl("/GACKS%20Logo.svg"),
  email: "info@gacksconsulting.com",
  telephone: "+230 5801 8214",
  areaServed: ["Mauritius", "United Arab Emirates", "Africa"],
  sameAs: [
    "https://www.instagram.com/gacksconsulting",
    "https://www.facebook.com/profile.php?id=61591654810647",
    "https://www.tiktok.com/@gacksconsulting",
    "https://www.linkedin.com/company/gacks/",
  ],
};
