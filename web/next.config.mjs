import createNextIntlPlugin from "next-intl/plugin";

const withNextIntl = createNextIntlPlugin("./src/i18n/request.ts");

/** @type {import('next').NextConfig} */
const nextConfig = {
  // Site v2 redirects (plans/site-v2-home-and-header.md §4). /software and
  // /portfolio get their redirects when /custom-development and /work ship.
  async redirects() {
    return [
      // Client proposals were removed from the site.
      { source: "/proposal/:path*", destination: "/", permanent: true },
    ];
  },
  images: {
    // Blog images are hosted on our Cloudflare R2 asset bucket rather than
    // shipped in /public, so next/image needs the host allow-listed.
    remotePatterns: [
      { protocol: "https", hostname: "assets.gacksconsulting.com" },
    ],
    // Dense UI screenshots need a little more detail than Next's default q75.
    // AVIF is preferred where supported, with WebP as the broad fallback.
    formats: ["image/avif", "image/webp"],
    qualities: [75, 85, 90, 95],
    // Keep dynamic optimization within the sizes this site actually renders.
    // In particular, avoid expensive 3840px transformations on the VPS.
    deviceSizes: [360, 640, 768, 1024, 1280, 1536],
    imageSizes: [64, 128, 256, 384, 512],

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

export default withNextIntl(nextConfig);
