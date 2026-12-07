// Client and partner names are proper nouns: they stay in Latin script on both
// sites. A client gets its official logo by adding the file to
// public/logos/clients/ and setting `logo` below; until then it shows as a
// line of names. `mark` uses a bundled brand mark in its official colours.
import type { BrandKey } from "./brandMarks";

export type Client = {
  name: string;
  slug: string;
  mark?: BrandKey;
  markOnly?: boolean;
  /** Official logo file in public/logos/clients, with its display height class. */
  logo?: string;
  logoClass?: string;
};

export const clients: Client[] = [
  { name: "NEOM", slug: "neom", logo: "/logos/clients/neom.webp", logoClass: "h-16" },
  { name: "Aramco", slug: "aramco", logo: "/logos/clients/aramco.webp", logoClass: "h-10" },
  { name: "Visa", slug: "visa", logo: "/logos/clients/visa.webp", logoClass: "h-14" },
  { name: "Tamimi Group", slug: "tamimi-group", logo: "/logos/clients/tamimi-group.webp", logoClass: "h-16" },
  { name: "RGS", slug: "rgs", logo: "/logos/clients/rgs.webp", logoClass: "h-14" },
  { name: "Haversack", slug: "haversack", logo: "/work/haversack/logo.png", logoClass: "h-8" },
  { name: "Interstate", slug: "interstate", logo: "/logos/clients/interstate.png", logoClass: "h-7" },
  { name: "Signal", slug: "signal", logo: "/logos/clients/signal.webp", logoClass: "h-12 rounded-lg" },
  { name: "Groupon", slug: "groupon", mark: "groupon" },
  { name: "ABB", slug: "abb", mark: "abb", markOnly: true },
  { name: "Knowles", slug: "knowles", logo: "/logos/clients/knowles.webp", logoClass: "h-8" },
  { name: "Sterne", slug: "sterne", logo: "/logos/clients/sterne.png", logoClass: "h-9" },
  { name: "Lumatax", slug: "lumatax" },
  { name: "Canvs", slug: "canvs", logo: "/logos/clients/canvs.png", logoClass: "h-7" },
  { name: "Live More", slug: "live-more", logo: "/logos/clients/live-more.webp", logoClass: "h-14" },
  { name: "Pendulum", slug: "pendulum" },
  { name: "crowdB", slug: "crowdb", logo: "/logos/clients/crowdb.webp", logoClass: "h-10 rounded-md" },
  { name: "Adventist Risk Management", slug: "adventist-risk", logo: "/logos/clients/adventist-risk.webp", logoClass: "h-10 rounded-md" },
  { name: "Sway", slug: "sway" },
  { name: "Southern", slug: "southern" },
  { name: "Orison", slug: "orison", logo: "/logos/clients/orison.webp", logoClass: "h-12" },
  { name: "Union", slug: "union", logo: "/logos/clients/union.webp", logoClass: "h-12 rounded-lg" },
  { name: "Futureprenure", slug: "futureprenure" },
  { name: "BBJ", slug: "bbj" },
  { name: "Centraleyes", slug: "centraleyes", logo: "/logos/clients/centraleyes.png", logoClass: "h-12" },
  { name: "Profitoptics", slug: "profitoptics" },
];

/** Official partners. `tier` text lives in the content files. */
export const aiPartners = [
  { name: "OpenAI", mark: "openai" },
  { name: "Anthropic", mark: "anthropic", product: { name: "Claude", mark: "claude" } },
] as const satisfies { name: string; mark: BrandKey; product?: { name: string; mark: BrandKey } }[];

export const techPartners = [
  { name: "AWS", mark: "aws" },
  { name: "Microsoft", mark: "microsoft" },
  { name: "Google Cloud", mark: "googlecloud" },
  { name: "Salesforce", mark: "salesforce" },
] as const satisfies { name: string; mark: BrandKey }[];
