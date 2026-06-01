"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Globe, FileText, Search, LayoutDashboard, ArrowRight } from "lucide-react";

const nodes = [
  { icon: Globe, label: "Website" },
  { icon: FileText, label: "Content" },
  { icon: Search, label: "Search" },
];

export default function Intro() {
  const reduce = useReducedMotion();
  return (
    <section className="py-24">
      <div className="container-x grid lg:grid-cols-12 gap-12 items-center">
        {/* copy */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="lg:col-span-6"
        >
          <span className="stage-tag">
            <span className="h-px w-6 bg-hive-300" /> 02 · Clarity
          </span>
          <p className="mt-5 text-3xl md:text-4xl font-bold tracking-tight text-hive-950 leading-tight">
            Most growing businesses do not need more vendors.
          </p>
          <p className="mt-5 text-lg text-hive-900/70 leading-relaxed max-w-xl">
            They need one team that can bring structure, execution, and
            accountability to the entire marketing system. VibrantHive brings
            enterprise-level coordination without enterprise overhead.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-x-3 gap-y-2">
            {["Less waste.", "Streamlined execution.", "Synergistic growth."].map((t, i) => (
              <motion.span
                key={t}
                initial={{ opacity: 0, y: 8 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 + i * 0.15 }}
                className="flex items-center gap-3 text-base font-semibold text-hive-700"
              >
                {i > 0 && <span className="h-1 w-1 rounded-full bg-hive-400" />}
                {t}
              </motion.span>
            ))}
          </div>
        </motion.div>

        {/* organized execution visual */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="lg:col-span-6"
        >
          <div className="panel p-6 relative">
            <div className="flex items-center justify-between mb-6">
              <span className="text-xs font-semibold uppercase tracking-wider text-hive-700">
                Operating system
              </span>
              <span className="text-[11px] text-hive-900/50">all parts in sync</span>
            </div>

            {/* connected nodes */}
            <div className="relative">
              <svg className="absolute inset-0 h-full w-full" preserveAspectRatio="none">
                {[20, 50, 80].map((x) => (
                  <motion.line
                    key={x}
                    x1={`${x}%`} y1="42%" x2="50%" y2="100%"
                    stroke="#bcdcff" strokeWidth="2"
                    initial={{ pathLength: 0 }}
                    whileInView={{ pathLength: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, delay: 0.5 }}
                  />
                ))}
              </svg>
              <div className="relative grid grid-cols-3 gap-3">
                {nodes.map((n, i) => (
                  <motion.div
                    key={n.label}
                    initial={{ opacity: 0, y: 14 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2 + i * 0.12 }}
                    className="rounded-2xl border border-hive-100 bg-hive-50/60 p-4 flex flex-col items-center gap-2"
                  >
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-hive-gradient text-white">
                      <n.icon size={18} />
                    </span>
                    <span className="text-xs font-semibold text-hive-950">{n.label}</span>
                    <motion.span
                      animate={reduce ? undefined : { opacity: [0.4, 1, 0.4] }}
                      transition={{ duration: 2, repeat: Infinity, delay: i * 0.4 }}
                      className="h-1.5 w-1.5 rounded-full bg-green-500"
                    />
                  </motion.div>
                ))}
              </div>
            </div>

            {/* reporting interface */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.7 }}
              className="mt-6 rounded-2xl bg-hive-gradient text-white p-5"
            >
              <div className="flex items-center gap-2 text-sm font-semibold">
                <LayoutDashboard size={16} /> Unified reporting
              </div>
              <div className="mt-4 grid grid-cols-3 gap-3">
                {[
                  { k: "Reach", v: "1.2M" },
                  { k: "Leads", v: "3,480" },
                  { k: "ROAS", v: "4.6×" },
                ].map((s, i) => (
                  <motion.div
                    key={s.k}
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.9 + i * 0.1 }}
                  >
                    <p className="text-xl font-bold">{s.v}</p>
                    <p className="text-[11px] text-white/70">{s.k}</p>
                  </motion.div>
                ))}
              </div>
              <div className="mt-4 flex items-center gap-1.5 text-[11px] text-white/80">
                <ArrowRight size={12} /> Website · Content · Search — one dashboard
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
