import PageHeader from "@/components/PageHeader";
import Section from "@/components/Section";
import CTA from "@/components/CTA";
import { modules } from "@/lib/platform";
import { Check, ArrowRight } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";

export async function generateStaticParams() {
  return modules.map((m) => ({ slug: m.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }) {
  const m = modules.find((x) => x.slug === params.slug);
  if (!m) return { title: "Platform — VibrantHive" };
  return {
    title: `${m.name} — VibrantHive`,
    description: m.tagline,
  };
}

export default function ModulePage({ params }: { params: { slug: string } }) {
  const m = modules.find((x) => x.slug === params.slug);
  if (!m) notFound();

  const idx = modules.findIndex((x) => x.slug === params.slug);
  const next = modules[(idx + 1) % modules.length];
  const Icon = m.icon;

  return (
    <>
      <PageHeader eyebrow="Platform Module" title={m.name} subtitle={m.tagline} />

      <Section>
        <div className="grid lg:grid-cols-2 gap-12 items-start">
          <div>
            <div className="h-14 w-14 rounded-2xl bg-hive-100 text-hive-700 flex items-center justify-center mb-6">
              <Icon size={28} />
            </div>
            <h2 className="h-section">What {m.name} does</h2>
            <p className="mt-5 text-lg text-hive-900/75 leading-relaxed">
              {m.description}
            </p>
            <div className="mt-8 flex gap-3">
              <Link href="/contact?demo=1" className="btn-primary">
                Request a walkthrough
              </Link>
              <Link href="/platform" className="btn-ghost">
                See all modules
              </Link>
            </div>
          </div>
          <div className="card">
            <h3 className="text-lg font-semibold text-hive-950">Key capabilities</h3>
            <ul className="mt-6 space-y-4">
              {m.features.map((f) => (
                <li key={f} className="flex items-start gap-3">
                  <span className="mt-0.5 h-6 w-6 rounded-full bg-hive-100 text-hive-700 flex items-center justify-center shrink-0">
                    <Check size={14} />
                  </span>
                  <span className="text-hive-900">{f}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      <Section className="bg-hive-50/60" eyebrow="Up next" title={`Explore ${next.name}`}>
        <Link
          href={`/platform/${next.slug}`}
          className="card inline-flex items-center gap-4 hover:bg-white"
        >
          <next.icon className="text-hive-700" />
          <span className="font-semibold text-hive-950">{next.name}</span>
          <span className="text-sm text-hive-900/60">{next.tagline}</span>
          <ArrowRight className="text-hive-700" size={18} />
        </Link>
      </Section>

      <CTA />
    </>
  );
}
