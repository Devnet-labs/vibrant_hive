import PageHeader from "@/components/PageHeader";
import Section from "@/components/Section";
import CTA from "@/components/CTA";
import { Target, Compass, Users, ShieldCheck } from "lucide-react";

export const metadata = {
  title: "About — VibrantHive",
  description: "Our mission, our story, and the team behind VibrantHive.",
};

export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="About"
        title="We're rebuilding marketing for regulated brands"
        subtitle="VibrantHive blends brand-aligned creativity with regulatory precision — so the world's most trusted brands can move at the speed of their ideas."
      />

      <Section>
        <div className="grid lg:grid-cols-2 gap-10">
          <div className="card">
            <Target className="text-hive-700" />
            <h3 className="mt-4 text-xl font-semibold text-hive-950">Our mission</h3>
            <p className="mt-3 text-hive-900/75 leading-relaxed">
              Help regulated brands go from idea to launch faster, safer, and
              perfectly on-brand — by uniting AI creativity with compliance
              certainty in a single platform.
            </p>
          </div>
          <div className="card">
            <Compass className="text-hive-700" />
            <h3 className="mt-4 text-xl font-semibold text-hive-950">Our vision</h3>
            <p className="mt-3 text-hive-900/75 leading-relaxed">
              A world where compliance never slows creativity, where every
              piece of marketing is brand-true, evidence-backed, and built to
              earn trust at scale.
            </p>
          </div>
        </div>
      </Section>

      <Section eyebrow="What we value" title="The principles behind the product" className="bg-hive-50/60">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              icon: ShieldCheck,
              title: "Compliance is a feature",
              text: "Guardrails are not friction — they're the foundation of trust.",
            },
            {
              icon: Users,
              title: "Built with — not for",
              text: "Designed alongside legal, medical, and brand teams in regulated industries.",
            },
            {
              icon: Compass,
              title: "Brand-true by default",
              text: "Every output respects your tone, your claims, and your identity.",
            },
          ].map((v) => (
            <div key={v.title} className="card">
              <v.icon className="text-hive-700" />
              <h4 className="mt-4 font-semibold text-hive-950">{v.title}</h4>
              <p className="mt-2 text-sm text-hive-900/70">{v.text}</p>
            </div>
          ))}
        </div>
      </Section>

      <CTA />
    </>
  );
}
