// Single source of truth for anything that needs an absolute URL — canonicals,
// Open Graph tags, JSON-LD and the sitemap. Override the host per environment
// with NEXT_PUBLIC_SITE_URL (preview deploys, staging) so canonical tags never
// point at production from a preview build.

export const siteName = "GACKS Consulting";

export const whatsappNumber = "23058018214";

const defaultWhatsappMessage =
  "Hi GACKS Consulting, I'd like to discuss a project.";

/** Opening WhatsApp message in the visitor's language. */
export function whatsappGreeting(t: (en: string, fr: string) => string) {
  return t(defaultWhatsappMessage, "Bonjour GACKS Consulting, j’aimerais discuter d’un projet.");
}

export function whatsappUrl(message = defaultWhatsappMessage) {
  return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.gacksconsulting.com"
).replace(/\/+$/, "");

export function absoluteUrl(path: string) {
  return `${siteUrl}${path.startsWith("/") ? path : `/${path}`}`;
}

export const organization = {
  name: "GACKS",
  alternateName: siteName,
  url: siteUrl,
  logo: absoluteUrl("/GACKS%20Logo.svg"),
  description:
    "GACKS is a technology company in Mauritius building websites, custom software, mobile apps, automations and digital solutions for businesses.",
  email: "info@gacksconsulting.com",
  telephone: `+${whatsappNumber}`,
  areaServed: ["Mauritius", "United Arab Emirates", "Africa"],
  sameAs: [
    "https://www.linkedin.com/company/gacks/",
    "https://www.facebook.com/profile.php?id=61591654810647",
    "https://www.instagram.com/gacksconsulting/",
    "https://www.tiktok.com/@gacksconsulting",
  ],
};
