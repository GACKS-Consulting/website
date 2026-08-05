/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    // Dense UI screenshots need a little more detail than Next's default q75.
    // AVIF is preferred where supported, with WebP as the broad fallback.
    formats: ["image/avif", "image/webp"],
    qualities: [75, 85, 95],

    // The logo mark, the "Trusted by" logos and the /websites advantage icons
    // are SVGs; without this the optimizer refuses them with a 400. Every SVG
    // we serve is a first-party file in /public, and the CSP below strips the
    // scripting the flag otherwise exposes.
    dangerouslyAllowSVG: true,
    contentDispositionType: "attachment",
    contentSecurityPolicy:
      "default-src 'self'; script-src 'none'; frame-src 'none'; sandbox;",
  },
};

export default nextConfig;
