import PageHeader from "@/components/PageHeader";
import Section from "@/components/Section";
import CTA from "@/components/CTA";
import { industries } from "@/lib/platform";
import { Check } from "lucide-react";
import { notFound } from "next/navigation";

const detail: Record<
  string,
  { challenges: string[]; benefits: string[]; standards: string[] }
> = {
  "consumer-health": {
    challenges: [
      "OTC claim verification across regions",
      "Packaging, digital, and retail consistency",
      "Speed-to-shelf without compliance risk",
    ],
    benefits: [
      "Pre-approved claim libraries",
      "Evidence linked to every claim",
      "Audit-ready review on every asset",
    ],
    standards: ["FDA OTC", "MHRA", "Health Canada", "GDPR"],
  },
  "financial-services": {
    challenges: [
      "Region-specific disclosure rules",
      "Rapid product marketing across channels",
      "Coordinating compliance, legal, and marketing",
    ],
    benefits: [
      "Auto-applied disclosures and disclaimers",
      "Region-aware language enforcement",
      "Faster cross-functional sign-off",
    ],
    standards: ["FINRA", "SEC", "FCA", "MiFID II"],
  },
  "life-sciences": {
    challenges: [
      "MLR review bottlenecks",
      "GxP traceability across the asset lifecycle",
      "Multi-market label & promo alignment",
    ],
    benefits: [
      "GxP-aligned audit trail",
      "Medical, legal, and regulatory in one workspace",
      "Promotional review compressed to days",
    ],
    standards: ["GxP", "21 CFR Part 11", "EMA", "PMDA"],
  },
  government: {
    challenges: [
      "Plain-language and accessibility mandates",
      "Cross-department guideline compliance",
      "Public scrutiny on every communication",
    ],
    benefits: [
      "Plain-language enforcement",
      "Accessibility checks built-in",
      "Centralized brand & guideline control",
    ],
    standards: ["WCAG 2.2", "Section 508", "Plain Writing Act"],
  },
};

export async function generateStaticParams() {
  return industries.map((i) => ({ slug: i.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }) {
  const i = industries.find((x) => x.slug === params.slug);
  if (!i) return { title: "Solutions — VibrantHive" };
  return { title: `${i.name} — VibrantHive`, description: i.summary };
}

export default function SolutionPage({ params }: { params: { slug: string } }) {
  const i = industries.find((x) => x.slug === params.slug);
  if (!i) notFound();
  const d = detail[i.slug];

  return (
    <>
      <PageHeader eyebrow="Solution" title={i.name} subtitle={i.summary} />
      <Section>
        <div className="grid lg:grid-cols-2 gap-10">
          <div className="card">
            <h3 className="text-lg font-semibold text-hive-950">
              Challenges we solve
            </h3>
            <ul className="mt-5 space-y-3">
              {d.challenges.map((c) => (
                <li key={c} className="flex items-start gap-2">
                  <Check className="text-hive-600 mt-1" size={18} />
                  <span className="text-hive-900">{c}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="card">
            <h3 className="text-lg font-semibold text-hive-950">
              Outcomes with VibrantHive
            </h3>
            <ul className="mt-5 space-y-3">
              {d.benefits.map((b) => (
                <li key={b} className="flex items-start gap-2">
                  <Check className="text-hive-600 mt-1" size={18} />
                  <span className="text-hive-900">{b}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="mt-10 card">
          <h3 className="text-lg font-semibold text-hive-950">
            Standards & frameworks supported
          </h3>
          <div className="mt-4 flex flex-wrap gap-2">
            {d.standards.map((s) => (
              <span
                key={s}
                className="rounded-full bg-hive-50 text-hive-700 px-3 py-1 text-sm font-medium"
              >
                {s}
              </span>
            ))}
          </div>
        </div>
      </Section>
      <CTA />
    </>
  );
}
