"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { HeartPulse, Briefcase, Building2, Landmark, ArrowUpRight } from "lucide-react";

const items = [
  {
    slug: "consumer-health",
    name: "Consumer Health",
    icon: HeartPulse,
    blurb: "OTC claim verification, ingredient evidence, packaging-to-retail consistency.",
  },
  {
    slug: "financial-services",
    name: "Financial Services",
    icon: Briefcase,
    blurb: "Region-aware disclosures, faster product marketing, defensible compliance.",
  },
  {
    slug: "life-sciences",
    name: "Life Sciences",
    icon: Building2,
    blurb: "GxP-traceable MLR review across medical, legal, and regulatory teams.",
  },
  {
    slug: "government",
    name: "Government & Utilities",
    icon: Landmark,
    blurb: "Plain-language enforcement, accessibility, and guideline compliance at scale.",
  },
];

export default function IndustriesRow() {
  return (
    <section className="py-24 bg-gradient-to-b from-hive-50/60 to-white">
      <div className="container-x">
        <div className="text-center max-w-2xl mx-auto">
          <span className="eyebrow">Solutions</span>
          <h2 className="h-section mt-4">
            Tuned for the industries where every word matters
          </h2>
        </div>
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {items.map((i, idx) => (
            <motion.div
              key={i.slug}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.08, duration: 0.5 }}
            >
              <Link
                href={`/solutions/${i.slug}`}
                className="group block rounded-3xl bg-white border border-hive-100 p-6 h-full hover:border-hive-300 hover:shadow-hive transition relative overflow-hidden"
              >
                <div className="h-12 w-12 rounded-xl bg-hive-gradient text-white flex items-center justify-center">
                  <i.icon size={22} />
                </div>
                <h3 className="mt-5 text-lg font-semibold text-hive-950">
                  {i.name}
                </h3>
                <p className="mt-2 text-sm text-hive-900/70">{i.blurb}</p>
                <ArrowUpRight
                  className="absolute top-6 right-6 text-hive-300 group-hover:text-hive-700 transition"
                  size={20}
                />
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
