"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Plus } from "lucide-react";
import { useState } from "react";

const faqs = [
  {
    q: "How is VibrantHive different from generic AI tools like ChatGPT?",
    a: "Generic AI doesn't know your brand voice, your claim library, or your regulatory boundaries. VibrantHive is a closed-loop system: every generation is grounded in your BrandNest rules, checked against your claims database, and flagged for any compliance risk before a human ever reviews it.",
  },
  {
    q: "Is our data used to train models?",
    a: "No. Customer content, claims, and reviews are never used for model training. We support regional data residency, encryption at rest and in transit, and SSO/SCIM on every plan.",
  },
  {
    q: "What compliance frameworks do you support?",
    a: "GxP, SOC 2, GDPR, FDA OTC, FINRA, MHRA, and more. Industry-specific guardrails ship with each Solution package, and the Enterprise plan supports custom frameworks.",
  },
  {
    q: "How fast can we get started?",
    a: "Most teams are live in two to four weeks. That includes BrandNest setup, claim library ingestion, integrations to your existing DAM and review tools, and team onboarding.",
  },
  {
    q: "Can VibrantHive integrate with our existing stack?",
    a: "Yes. Native integrations with Figma, Adobe Workfront, Veeva, Box, SharePoint, and major DAMs. Plus a full REST API for everything else.",
  },
];

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section className="py-24">
      <div className="container-x grid lg:grid-cols-12 gap-12">
        <div className="lg:col-span-4">
          <span className="eyebrow">FAQ</span>
          <h2 className="h-section mt-4">
            Answers to the questions teams ask first.
          </h2>
          <p className="mt-4 text-hive-900/70">
            Don't see what you need? Reach out — we'll get you a thoughtful answer
            within a business day.
          </p>
        </div>
        <div className="lg:col-span-8 divide-y divide-hive-100 border-y border-hive-100">
          {faqs.map((f, i) => (
            <div key={f.q} className="py-5">
              <button
                onClick={() => setOpen(open === i ? null : i)}
                className="w-full flex items-center justify-between gap-4 text-left"
              >
                <span className="text-lg font-semibold text-hive-950">
                  {f.q}
                </span>
                <motion.span
                  animate={{ rotate: open === i ? 45 : 0 }}
                  className="h-8 w-8 rounded-full bg-hive-50 text-hive-700 flex items-center justify-center shrink-0"
                >
                  <Plus size={16} />
                </motion.span>
              </button>
              <AnimatePresence initial={false}>
                {open === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <p className="mt-3 text-hive-900/70 leading-relaxed">{f.a}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
