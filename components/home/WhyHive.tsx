"use client";

import { motion } from "framer-motion";
import { Brain, Lock, Layers3, Rocket, Globe2, GitBranch } from "lucide-react";

const items = [
  {
    icon: Brain,
    title: "Agentic by design",
    text: "Specialist AI agents for trend, copy, claim, and review — not a single chatbot pretending to do it all.",
  },
  {
    icon: Lock,
    title: "Compliance, not theatre",
    text: "Real rule engines, real audit trails, real evidence linking. GxP-ready out of the box.",
  },
  {
    icon: Layers3,
    title: "Brand-true generation",
    text: "Your tone, your visual system, your claim rules — codified once, enforced everywhere.",
  },
  {
    icon: GitBranch,
    title: "One workspace for every role",
    text: "Creative, brand, legal, medical, regulatory — collaborating live, not via 40-email threads.",
  },
  {
    icon: Globe2,
    title: "Multi-market by default",
    text: "Region-specific rules, claims and disclosures applied automatically — never copy-paste guesswork.",
  },
  {
    icon: Rocket,
    title: "Built for speed-to-launch",
    text: "Days, not weeks. Customers ship 6× more campaigns in the same quarter.",
  },
];

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08 } },
};
const item = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

export default function WhyHive() {
  return (
    <section className="py-24">
      <div className="container-x">
        <div className="text-center max-w-2xl mx-auto">
          <span className="eyebrow">Why VibrantHive</span>
          <h2 className="h-section mt-4">
            Designed for the way regulated marketing actually works
          </h2>
        </div>
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          className="mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {items.map((it) => (
            <motion.div
              key={it.title}
              variants={item}
              whileHover={{ y: -4 }}
              className="card relative overflow-hidden"
            >
              <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-hive-50 group-hover:bg-hive-100 transition" />
              <div className="relative">
                <div className="h-12 w-12 rounded-xl bg-hive-gradient text-white flex items-center justify-center mb-5">
                  <it.icon size={22} />
                </div>
                <h3 className="text-lg font-semibold text-hive-950">{it.title}</h3>
                <p className="mt-2 text-sm text-hive-900/70 leading-relaxed">
                  {it.text}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
