import PageHeader from "@/components/PageHeader";
import Section from "@/components/Section";
import CTA from "@/components/CTA";
import Link from "next/link";
import { industries } from "@/lib/platform";
import { HeartPulse, Briefcase, Building2, Landmark, ArrowRight } from "lucide-react";

export const metadata = {
  title: "Solutions — VibrantHive",
  description:
    "Tailored solutions for Consumer Health, Financial Services, Life Sciences, and Government & Utilities.",
};

const icons: Record<string, any> = {
  "consumer-health": HeartPulse,
  "financial-services": Briefcase,
  "life-sciences": Building2,
  government: Landmark,
};

export default function SolutionsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Solutions"
        title="Built for the industries where every word counts"
        subtitle="VibrantHive adapts to the regulations, claims, and review processes unique to your sector."
      />
      <Section>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {industries.map((i) => {
            const Icon = icons[i.slug];
            return (
              <Link
                key={i.slug}
                href={`/solutions/${i.slug}`}
                className="card group flex flex-col"
              >
                <div className="h-12 w-12 rounded-xl bg-hive-100 text-hive-700 flex items-center justify-center mb-5">
                  <Icon size={22} />
                </div>
                <h3 className="text-xl font-semibold text-hive-950">{i.name}</h3>
                <p className="mt-2 text-hive-900/70">{i.summary}</p>
                <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-hive-700">
                  Explore solution <ArrowRight size={16} />
                </span>
              </Link>
            );
          })}
        </div>
      </Section>
      <CTA />
    </>
  );
}
