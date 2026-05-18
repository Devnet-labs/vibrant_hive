import PageHeader from "@/components/PageHeader";
import Section from "@/components/Section";
import PricingCard from "@/components/PricingCard";
import CTA from "@/components/CTA";

export const metadata = {
  title: "Pricing — VibrantHive",
  description: "Choose the right plan for your team — Launch, Accelerate, or Enterprise.",
};

const plans = [
  {
    name: "Launch",
    price: "Starter",
    description: "For teams getting started with compliant AI marketing.",
    features: [
      "1 Brand",
      "5 Products",
      "20,000 AI credits / month",
      "Unlimited users",
      "Essential support (4-hr SLA)",
    ],
  },
  {
    name: "Accelerate",
    price: "Growth",
    description: "For growing brands scaling across markets and channels.",
    features: [
      "3 Brands",
      "15 Products",
      "60,000 AI credits / month",
      "Unlimited users",
      "Advanced support (2-hr SLA)",
    ],
    highlighted: true,
  },
  {
    name: "Enterprise",
    price: "Custom",
    description: "Tailored deployments with dedicated QA, SSO and more.",
    features: [
      "Unlimited brands & products",
      "Custom AI credit volume",
      "Dedicated QA environment",
      "SSO, SCIM, data residency",
      "Elite support (1-hr SLA, 24/7)",
    ],
    cta: "Contact sales",
  },
];

const support = [
  { name: "Essential", sla: "4-hour SLA", desc: "Business-hour support for everyday needs." },
  { name: "Advanced", sla: "2-hour SLA", desc: "Priority response for scaling teams." },
  { name: "Elite", sla: "1-hour SLA · 24/7", desc: "Mission-critical support for enterprise." },
];

export default function PricingPage() {
  return (
    <>
      <PageHeader
        eyebrow="Pricing"
        title="Plans that scale with your brand"
        subtitle="Simple, transparent pricing. Pick the plan that fits today — grow into the next one whenever you're ready."
      />
      <Section>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {plans.map((p) => (
            <PricingCard key={p.name} {...p} />
          ))}
        </div>
      </Section>
      <Section eyebrow="Support" title="Choose your support level" className="bg-hive-50/60">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {support.map((s) => (
            <div key={s.name} className="card">
              <h3 className="text-lg font-semibold text-hive-950">{s.name}</h3>
              <p className="mt-1 text-sm font-medium text-hive-700">{s.sla}</p>
              <p className="mt-3 text-sm text-hive-900/70">{s.desc}</p>
            </div>
          ))}
        </div>
      </Section>
      <CTA />
    </>
  );
}
