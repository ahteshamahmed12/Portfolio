import type { NextConfig } from "next";

/* Security headers.
   CSP note: Next.js emits inline hydration scripts, so `script-src`/
   `style-src` must allow 'unsafe-inline' unless you move to nonce-based CSP
   (which forces dynamic rendering and loses static optimisation). The
   directives below that actually stop attacks — frame-ancestors, object-src,
   base-uri, form-action — are locked down regardless. */
const isDev = process.env.NODE_ENV !== "production";

const CSP = [
  "default-src 'self'",
  // React's dev build needs eval() to reconstruct callstacks from a
  // different environment. Production never uses eval, so the tight
  // policy stays in force there.
  `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ""}`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' blob: data:",
  "font-src 'self' data:",
  "connect-src 'self'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
  "upgrade-insecure-requests",
].join("; ");

const SECURITY_HEADERS = [
  { key: "Content-Security-Policy", value: CSP },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=(), interest-cohort=()",
  },
  {
    key: "Strict-Transport-Security",
    value: "max-age=63072000; includeSubDomains; preload",
  },
];

const nextConfig: NextConfig = {
  // Don't leak the framework version in responses.
  poweredByHeader: false,

  experimental: {
    agentFeedback: true,
  },
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },

  async headers() {
    return [
      { source: "/:path*", headers: SECURITY_HEADERS },
      // Dev serves chunks from stable URLs, so a long-lived immutable
      // cache there pins stale JS against fresh HTML and breaks
      // hydration. Content hashing makes it safe in production only.
      ...(isDev
        ? []
        : [
            {
              source: "/_next/static/:path*",
              headers: [
                {
                  key: "Cache-Control",
                  value: "public, max-age=31536000, immutable",
                },
              ],
            },
          ]),
    ];
  },
};

export default nextConfig;
