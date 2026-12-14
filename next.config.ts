import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "standalone",
  experimental: { inlineCss: true },
  images: { qualities: [60, 75] },
  allowedDevOrigins: ["*.trycloudflare.com", "*.loca.lt", "*.lhr.life"],
  // /_next/static/* is already served `public, max-age=31536000, immutable` by Next.
  // /images/* keeps its filenames across edits, so it gets a long but not immutable lifetime.
  async headers() {
    return [
      {
        source: "/images/:path*",
        headers: [{ key: "Cache-Control", value: "public, max-age=2592000" }],
      },
    ];
  },
};

export default nextConfig;
