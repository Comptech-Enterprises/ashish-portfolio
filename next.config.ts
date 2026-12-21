import type { NextConfig } from "next";

const MEDIA_HOST = "https://pub-c1e7d07d1d1e4bafa7718ed601c0bf59.r2.dev";
const GOOGLE_HOSTS = "https://www.googletagmanager.com https://*.google-analytics.com https://*.analytics.google.com";

// Report-only: violations show up in the browser console but nothing is blocked.
// Inline scripts/styles (JSON-LD, GTM bootstrap, inlineCss) need 'unsafe-inline' until a nonce-based policy is worth the cost.
const contentSecurityPolicy = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline' ${GOOGLE_HOSTS}`,
  "style-src 'self' 'unsafe-inline'",
  `img-src 'self' data: blob: ${MEDIA_HOST} ${GOOGLE_HOSTS}`,
  `media-src 'self' ${MEDIA_HOST}`,
  "font-src 'self' data:",
  `connect-src 'self' ${GOOGLE_HOSTS}`,
  "frame-ancestors 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "object-src 'none'",
].join("; ");

const securityHeaders = [
  // No includeSubDomains until the DNS records are confirmed to be HTTPS-only.
  { key: "Strict-Transport-Security", value: "max-age=31536000" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
  { key: "Content-Security-Policy-Report-Only", value: contentSecurityPolicy },
];

const nextConfig: NextConfig = {
  output: "standalone",
  experimental: { inlineCss: true },
  // 512 fills the gap between 384 and 640, so ~270px cards on 2x screens no longer download 640px files.
  images: { qualities: [60, 75], imageSizes: [32, 48, 64, 96, 128, 256, 384, 512] },
  allowedDevOrigins: ["*.trycloudflare.com", "*.loca.lt", "*.lhr.life"],
  // /_next/static/* is already served `public, max-age=31536000, immutable` by Next.
  // /images/* keeps its filenames across edits, so it gets a long but not immutable lifetime.
  async headers() {
    return [
      { source: "/:path*", headers: securityHeaders },
      {
        source: "/images/:path*",
        headers: [{ key: "Cache-Control", value: "public, max-age=2592000" }],
      },
    ];
  },
};

export default nextConfig;
