// Client and partner names are proper nouns: they stay in Latin script on both
// sites. A client gets a real logo by dropping an SVG at
// public/logos/clients/<slug>.svg and setting `logo` below; until then it shows
// as a typeset wordmark. `mark` uses a bundled single-colour brand mark.
import type { BrandKey } from "./brandMarks";

export type Client = { name: string; slug: string; mark?: BrandKey; markOnly?: boolean; logo?: string };

export const clients: Client[] = [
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
