import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  async redirects() {
    // Old service slugs from before the nine-category catalogue.
    const moved: [string, string][] = [["ai-automation", "ai-data"], ["cloud-devops", "cloud-infrastructure"], ["app-development", "engineering"]];
    return moved.map(([from, to]) => ({ source: `/:lang(en|ar)/services/${from}`, destination: `/:lang/services/${to}`, permanent: true }));
  },
  partialPrefetching: true,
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
