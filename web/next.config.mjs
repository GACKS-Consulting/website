/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    // Portfolio screenshots are dense UI. The default q75 WebP re-encode leaves
    // their small text soft, so allow a higher quality alongside the default.
    qualities: [75, 95],
  },
};

export default nextConfig;
