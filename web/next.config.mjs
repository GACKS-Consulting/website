/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    // Portfolio screenshots are dense UI. The default q75 WebP re-encode leaves
    // their small text soft, so allow a higher quality alongside the default.
    qualities: [75, 95],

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
