import PageHeader from "@/components/PageHeader";
import Section from "@/components/Section";
import CTA from "@/components/CTA";
import { FileText, BookOpen, Newspaper, ArrowRight } from "lucide-react";
import Link from "next/link";

export const metadata = {
  title: "Resources — VibrantHive",
  description: "Guides, case studies, and articles on AI-powered marketing for regulated industries.",
};

const items = [
  {
    icon: BookOpen,
    type: "Guide",
    title: "The MLR review handbook for AI-era marketing",
    href: "#",
  },
  {
    icon: FileText,
    type: "Case study",
    title: "How a global CPG cut OTC approvals from weeks to days",
    href: "#",
  },
  {
    icon: Newspaper,
    type: "Article",
    title: "What compliance teams want from AI content tools",
    href: "#",
  },
  {
    icon: BookOpen,
    type: "Guide",
    title: "Building a defensible AI claim library",
    href: "#",
  },
  {
    icon: FileText,
    type: "Case study",
    title: "A life sciences brand brings GxP traceability to creative",
    href: "#",
  },
  {
    icon: Newspaper,
    type: "Article",
    title: "Brand voice at scale: enforcing identity in the age of generative AI",
    href: "#",
  },
];

export default function ResourcesPage() {
  return (
    <>
      <PageHeader
        eyebrow="Resources"
        title="Insights for the next era of regulated marketing"
        subtitle="Guides, case studies and field reports from teams shipping faster — without compromise."
      />
      <Section>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {items.map((r) => (
            <Link href={r.href} key={r.title} className="card group flex flex-col">
              <div className="h-11 w-11 rounded-xl bg-hive-50 text-hive-700 flex items-center justify-center mb-5">
                <r.icon size={22} />
              </div>
              <span className="text-xs font-semibold uppercase tracking-wider text-hive-600">
                {r.type}
              </span>
              <h3 className="mt-2 text-lg font-semibold text-hive-950 leading-snug">
                {r.title}
              </h3>
              <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-hive-700">
                Read <ArrowRight size={16} />
              </span>
            </Link>
          ))}
        </div>
      </Section>
      <CTA />
    </>
  );
}
