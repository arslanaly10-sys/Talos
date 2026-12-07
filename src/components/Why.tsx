import Link from "next/link";
import type { Dict } from "@/content/en";
import { techMarks, type TechKey } from "@/content/techMarks";
import type { BrandKey } from "@/content/brandMarks";
import { BrandMark } from "./Proof";
import { SectionHead } from "./Section";
import { ArrowUpRight } from "./Icons";
import { Reveal } from "./Reveal";

type L = "en" | "ar";

/** Why Talos: eight value props, each backed by a fact from PRODUCT.md. */
export function WhyTalos({ t, dark = false }: { t: Dict; dark?: boolean }) {
  const w = t.whyTalos;
  return (
    <div>
      <SectionHead eyebrow={w.eyebrow} title={w.title} intro={w.intro} dark={dark} />
      <ol className={`mt-16 grid gap-px overflow-hidden rounded-3xl sm:grid-cols-2 lg:grid-cols-4 ${dark ? "bg-graphite-2" : "bg-line"}`}>
        {w.items.map((it, i) => (
          <Reveal as="li" key={it.title} delay={(i % 4) * 60} className={`flex flex-col gap-4 p-7 sm:p-8 ${dark ? "bg-graphite" : "bg-white"}`}>
            <span className={`font-mono text-sm ${dark ? "text-bronze-light" : "text-bronze-deep"}`} dir="ltr">{String(i + 1).padStart(2, "0")}</span>
            <h3 className="font-display text-xl leading-snug font-bold tracking-tight">{it.title}</h3>
            <p className={`leading-relaxed ${dark ? "text-ash" : "text-ink-2"}`}>{it.body}</p>
          </Reveal>
        ))}
      </ol>
    </div>
  );
}

/** Which mark to draw for each technology name. */
const markFor: Record<string, { tech: TechKey } | { brand: BrandKey }> = {
  AWS: { brand: "aws" }, "Microsoft Azure": { brand: "azure" }, "Google Cloud": { brand: "googlecloud" },
  OpenAI: { brand: "openai" }, Claude: { brand: "claude" },
  "Amazon Bedrock": { tech: "bedrock" }, "Vertex AI": { tech: "vertexai" }, "Azure AI": { tech: "azureai" },
  PyTorch: { tech: "pytorch" }, MLflow: { tech: "mlflow" },
  ".NET": { tech: "dotnet" }, "Node.js": { tech: "nodejs" }, Python: { tech: "python" }, Java: { tech: "java" }, Django: { tech: "django" },
  React: { tech: "react" }, Angular: { tech: "angular" }, "Vue.js": { tech: "vue" }, "React Native": { tech: "react" }, Flutter: { tech: "flutter" },
  Figma: { tech: "figma" }, "Adobe Photoshop": { tech: "photoshop" }, "Adobe Illustrator": { tech: "illustrator" },
};

function TechMark({ name }: { name: string }) {
  const m = markFor[name];
  if (!m) return null;
  if ("brand" in m) return <BrandMark k={m.brand} className="size-7 shrink-0" />;
  const s = techMarks[m.tech];
  return <svg viewBox={s.viewBox} aria-hidden="true" className="size-7 shrink-0" dangerouslySetInnerHTML={{ __html: s.body }} />;
}

/** Technology stack, grouped, with official colour marks on white chips. */
export function TechStack({ t }: { t: Dict }) {
  const s = t.techStack;
  return (
    <div>
      <SectionHead eyebrow={s.eyebrow} title={s.title} intro={s.intro} />
      <div className="mt-16 divide-y divide-line border-y border-line">
        {s.groups.map((g) => (
          <div key={g.name} className="grid gap-6 py-8 lg:grid-cols-[260px_1fr] lg:gap-10">
            <h3 className="font-display text-xl font-bold tracking-tight">{g.name}</h3>
            <ul className="flex flex-wrap gap-3">
              {g.items.map((name) => (
                <li key={name} className="flex items-center gap-3 rounded-2xl bg-white py-3 ps-3.5 pe-4.5 shadow-[0_1px_0_#E4E0D6]">
                  <TechMark name={name} />
                  <span className="font-semibold"><bdi>{name}</bdi></span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}

/** Industries we have shipped in, each with one result from our own work. */
export function Industries({ t, locale }: { t: Dict; locale: L }) {
  const ind = t.industries;
  return (
    <div>
      <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
        <SectionHead eyebrow={ind.eyebrow} title={ind.title} intro={ind.intro} />
        <Link href={`/${locale}/work`} className="inline-flex shrink-0 items-center gap-2 self-start font-semibold underline decoration-bronze decoration-2 underline-offset-8 lg:self-auto">
          {ind.cta} <ArrowUpRight />
        </Link>
      </div>
      <ul className="mt-14 grid gap-x-10 border-t border-line md:grid-cols-2">
        {ind.items.map((it) => (
          <li key={it.name} className="flex flex-col gap-1.5 border-b border-line py-6">
            <span className="text-lg font-semibold">{it.name}</span>
            <span className="text-ink-2">{it.proof}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
