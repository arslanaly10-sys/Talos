/** Public origin of the site. Set NEXT_PUBLIC_SITE_URL when a custom domain goes live. */
export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://talos-ashy.vercel.app").replace(/\/$/, "");
