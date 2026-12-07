import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  experimental: { globalNotFound: true },
  async redirects() {
    // Old service slugs from before the nine-category catalogue.
    const moved: [string, string][] = [["ai-automation", "ai-data"], ["cloud-devops", "cloud-infrastructure"], ["app-development", "engineering"]];
    return moved.map(([from, to]) => ({ source: `/:lang(en|ar)/services/${from}`, destination: `/:lang/services/${to}`, permanent: true }));
  },
  partialPrefetching: true,
  poweredByHeader: false,
  async headers() {
    // HTTPS only (Vercel already redirects http → https; HSTS makes browsers never try http again).
    return [{
      source: "/:path*",
      headers: [
        { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
        { key: "X-Content-Type-Options", value: "nosniff" },
        { key: "X-Frame-Options", value: "DENY" },
        { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
        { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), interest-cohort=()" },
      ],
    }];
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
