import type { NextConfig } from "next";

// Security headers applied to every response. Defined here (rather than only in
// vercel.json) so they also apply under `next start` and any non-Vercel host.
const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "X-XSS-Protection", value: "1; mode=block" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=()",
  },
  {
    key: "Content-Security-Policy",
    value: [
      "default-src 'self'",
      // Next.js requires inline/eval for its runtime and hydration.
      // plausible.io serves the analytics script; it is cookie-free.
      "script-src 'self' 'unsafe-inline' 'unsafe-eval' https://plausible.io",
      "style-src 'self' 'unsafe-inline'",
      "img-src 'self' data:",
      // Plausible posts events to /api/event on the same host it loads from.
      "connect-src 'self' https://api.web3forms.com https://plausible.io",
      "font-src 'self'",
      "frame-ancestors 'none'",
      "base-uri 'self'",
      "form-action 'self' https://api.web3forms.com",
    ].join("; "),
  },
];

const nextConfig: NextConfig = {
  trailingSlash: true,
  eslint: {
    // Lint is enforced separately in CI; let a lint failure fail the build too.
    ignoreDuringBuilds: false,
  },
  // All images are self-hosted in /public — no remote patterns needed.
  compress: true,
  poweredByHeader: false,
  reactStrictMode: true,
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
};

export default nextConfig;
