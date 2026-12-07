// Client and partner names are proper nouns: they stay in Latin script on both
// sites. A client gets its official logo by adding the file to
// public/logos/clients/ and setting `logo` below; until then it shows as a
// typeset wordmark. `mark` uses a bundled brand mark in its official colours.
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
  { name: "NEOM", slug: "neom", logo: "/logos/clients/neom.png", logoClass: "h-16" },
  { name: "Aramco", slug: "aramco", logo: "/logos/clients/aramco.png", logoClass: "h-10" },
  { name: "Visa", slug: "visa", logo: "/logos/clients/visa.png", logoClass: "h-14" },
  { name: "Tamimi Group", slug: "tamimi-group", logo: "/logos/clients/tamimi-group.png", logoClass: "h-16" },
  { name: "RGS", slug: "rgs", logo: "/logos/clients/rgs.png", logoClass: "h-14" },
  { name: "Haversack", slug: "haversack", logo: "/work/haversack/logo.png", logoClass: "h-8" },
  { name: "Interstate", slug: "interstate" },
  { name: "Signal", slug: "signal" },
  { name: "Groupon", slug: "groupon", mark: "groupon" },
  { name: "ABB", slug: "abb", mark: "abb", markOnly: true },
  { name: "Knowles", slug: "knowles" },
  { name: "Sterne", slug: "sterne" },
  { name: "Lumatax", slug: "lumatax" },
  { name: "Canvs", slug: "canvs" },
  { name: "Live More", slug: "live-more" },
  { name: "Pendulum", slug: "pendulum" },
  { name: "Crowd Biotic", slug: "crowd-biotic" },
  { name: "Adventise Risk", slug: "adventise-risk" },
  { name: "Sway", slug: "sway" },
  { name: "Southern", slug: "southern" },
  { name: "Oserison", slug: "oserison" },
  { name: "Union Marlee", slug: "union-marlee" },
  { name: "Futureprenure", slug: "futureprenure" },
  { name: "BBJ", slug: "bbj" },
  { name: "Centereys", slug: "centereys" },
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
