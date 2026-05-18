import PageHeader from "@/components/PageHeader";
import Section from "@/components/Section";
import FeatureCard from "@/components/FeatureCard";
import CTA from "@/components/CTA";
import {
  ShieldCheck,
  GitBranch,
  Sparkles,
  Bot,
  FileSearch,
  Lock,
  Layers,
  Globe,
  TimerReset,
} from "lucide-react";

export const metadata = {
  title: "Features — VibrantHive",
  description:
    "Compliance-aware AI generation, real-time review, audit trails and more — the features that power VibrantHive.",
};

const features = [
  {
    icon: Bot,
    title: "Compliance-aware AI",
    description:
      "Every generation is checked against your brand and regulatory rules before it reaches a human reviewer.",
  },
  {
    icon: GitBranch,
    title: "Live multi-team review",
    description:
      "Legal, medical, brand and creative collaborate in a single workspace with role-based routing.",
  },
  {
    icon: Sparkles,
    title: "Brand-voice generation",
    description:
      "Tune tone, terminology, and visual identity once — apply it across every campaign automatically.",
  },
  {
    icon: ShieldCheck,
    title: "Regulatory guardrails",
    description:
      "GxP, SOC 2, GDPR-aligned controls with claim libraries and approved-evidence linking.",
  },
  {
    icon: FileSearch,
    title: "Full audit trails",
    description:
      "Every prompt, edit, comment, and approval captured for defensible compliance.",
  },
  {
    icon: Lock,
    title: "Enterprise security",
    description:
      "SSO, SCIM, regional data residency, and encryption-at-rest by default.",
  },
  {
    icon: Layers,
    title: "Modular by design",
    description:
      "Adopt one module or all seven — VibrantHive integrates with the stack you already have.",
  },
  {
    icon: Globe,
    title: "Multi-market ready",
    description:
      "Localize content with market-specific rules, claims, and language guardrails.",
  },
  {
    icon: TimerReset,
    title: "Faster time to launch",
    description:
      "Customers report compressing approval timelines from weeks to days.",
  },
];

export default function FeaturesPage() {
  return (
    <>
      <PageHeader
        eyebrow="Features"
        title="Everything you need to ship compliant content, faster"
        subtitle="Capabilities woven across the entire VibrantHive platform."
      />
      <Section>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((f) => (
            <FeatureCard
              key={f.title}
              icon={f.icon}
              title={f.title}
              description={f.description}
            />
          ))}
        </div>
      </Section>
      <CTA />
    </>
  );
}
