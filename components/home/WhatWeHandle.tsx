"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Globe, Search, FileText, Share2, Megaphone, ShoppingCart, LineChart } from "lucide-react";

type Tile = {
  label: string;
  icon: typeof Globe;
  span?: string;
  visual: (reduce: boolean) => React.ReactNode;
};

const tiles: Tile[] = [
  {
    label: "Website",
    icon: Globe,
    span: "lg:col-span-2",
    visual: () => (
      <div className="relative overflow-hidden rounded-lg border border-hive-100 bg-white shimmer">
        <div className="h-2 bg-hive-gradient" />
        <div className="p-3 space-y-2">
          <div className="h-2 w-2/3 rounded bg-hive-200" />
          <div className="grid grid-cols-3 gap-1.5">
            <div className="h-9 rounded bg-hive-50" />
            <div className="h-9 rounded bg-hive-100" />
            <div className="h-9 rounded bg-hive-50" />
          </div>
        </div>
      </div>
    ),
  },
  {
    label: "Google visibility",
    icon: Search,
    visual: (reduce) => (
      <div className="rounded-lg border border-hive-100 bg-white p-3 space-y-2">
        <div className="flex items-center gap-1.5">
          <Search size={11} className="text-hive-500" />
          <div className="h-2 flex-1 rounded bg-hive-100" />
        </div>
        <div className="h-1.5 w-3/4 rounded bg-hive-200" />
        <motion.div
          animate={reduce ? undefined : { width: ["40%", "70%", "55%"] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
          className="h-1.5 rounded bg-green-400"
        />
        <p className="text-[10px] font-semibold text-green-600">▲ Rank #3 → #1</p>
      </div>
    ),
  },
  {
    label: "Content",
    icon: FileText,
    visual: () => (
      <div className="rounded-lg border border-hive-100 bg-white p-3 space-y-1.5">
        <div className="h-1.5 w-full rounded bg-hive-100" />
        <div className="h-1.5 w-5/6 rounded bg-hive-100" />
        <div className="h-1.5 w-2/3 rounded bg-hive-100" />
        <div className="h-1.5 w-1/3 rounded bg-hive-300" />
      </div>
    ),
  },
  {
    label: "Social",
    icon: Share2,
    visual: (reduce) => (
      <div className="grid grid-cols-3 gap-1.5">
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <motion.div
            key={i}
            animate={reduce ? undefined : { opacity: [0.6, 1, 0.6] }}
            transition={{ duration: 2.4, repeat: Infinity, delay: i * 0.25 }}
            className="aspect-square rounded bg-gradient-to-br from-hive-100 to-hive-300"
          />
        ))}
      </div>
    ),
  },
  {
    label: "Campaigns",
    icon: Megaphone,
    visual: (reduce) => (
      <div className="rounded-lg border border-hive-100 bg-white p-3 space-y-2">
        {[80, 55, 35].map((w, i) => (
          <div key={i} className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-hive-500" />
            <motion.div
              initial={{ width: 0 }}
              whileInView={{ width: `${w}%` }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 + i * 0.15 }}
              className="h-2 rounded bg-hive-200"
            />
          </div>
        ))}
      </div>
    ),
  },
  {
    label: "E-commerce",
    icon: ShoppingCart,
    visual: () => (
      <div className="rounded-lg border border-hive-100 bg-white p-3 flex items-center justify-between">
        <div className="space-y-1.5">
          <div className="h-1.5 w-12 rounded bg-hive-200" />
          <div className="h-1.5 w-8 rounded bg-hive-100" />
        </div>
        <span className="rounded-md bg-green-100 px-2 py-1 text-[10px] font-semibold text-green-700">
          +24%
        </span>
      </div>
    ),
  },
  {
    label: "Performance",
    icon: LineChart,
    span: "lg:col-span-2",
    visual: () => (
      <div className="rounded-lg border border-hive-100 bg-white p-3">
        <div className="flex items-end gap-1.5 h-16">
          {[40, 55, 48, 65, 72, 80, 95].map((h, i) => (
            <motion.div
              key={i}
              initial={{ height: 0 }}
              whileInView={{ height: `${h}%` }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.07 }}
              className="flex-1 rounded-t bg-gradient-to-t from-hive-300 to-hive-600"
            />
          ))}
        </div>
      </div>
    ),
  },
];

const container = { hidden: {}, show: { transition: { staggerChildren: 0.08 } } };
const item = {
  hidden: { opacity: 0, y: 26 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] as const } },
};

export default function WhatWeHandle() {
  const reduce = useReducedMotion();
  return (
    <section className="py-24 bg-gradient-to-b from-white to-hive-50/60">
      <div className="container-x">
        <div className="max-w-2xl">
          <span className="stage-tag">
            <span className="h-px w-6 bg-hive-300" /> 03 · Coordination
          </span>
          <span className="eyebrow mt-4">What we handle</span>
          <h2 className="h-section mt-4">Everything connected. Nothing drifting.</h2>
          <p className="mt-4 text-lg text-hive-900/70">
            One coordinated system across every channel — each part designed to
            work with the others, not in isolation.
          </p>
        </div>

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
          className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5"
        >
          {tiles.map((t) => (
            <motion.div
              key={t.label}
              variants={item}
              whileHover={{ y: -6 }}
              className={`group relative rounded-3xl border border-hive-100 bg-white p-5 shadow-sm transition hover:shadow-hive hover:border-hive-300 ${t.span ?? ""}`}
            >
              <div className="absolute inset-0 rounded-3xl bg-hive-gradient opacity-0 blur-xl transition group-hover:opacity-[0.07]" />
              <div className="relative">
                <div className="flex items-center gap-2.5 mb-4">
                  <div className="h-9 w-9 rounded-xl bg-hive-gradient text-white flex items-center justify-center transition group-hover:scale-110">
                    <t.icon size={16} />
                  </div>
                  <h3 className="text-base font-semibold text-hive-950">{t.label}</h3>
                  <span className="ml-auto h-1.5 w-1.5 rounded-full bg-green-500" />
                </div>
                {t.visual(!!reduce)}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
