import PageHeader from "@/components/PageHeader";
import Section from "@/components/Section";
import FeatureCard from "@/components/FeatureCard";
import CTA from "@/components/CTA";
import { modules } from "@/lib/platform";

export const metadata = {
  title: "Platform — VibrantHive",
  description:
    "The full VibrantHive platform: HiveMind, FlowHive, ConceptForge, HiveCore, BrandNest, ViewPort and SignalView.",
};

export default function PlatformPage() {
  return (
    <>
      <PageHeader
        eyebrow="The Platform"
        title="An end-to-end AI marketing platform for regulated brands"
        subtitle="Seven tightly integrated modules that turn briefs into approved, on-brand, compliant content — fast."
      />
      <Section>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {modules.map((m) => (
            <FeatureCard
              key={m.slug}
              icon={m.icon}
              title={m.name}
              description={m.description}
              href={`/platform/${m.slug}`}
            />
          ))}
        </div>
      </Section>
      <CTA />
    </>
  );
}
