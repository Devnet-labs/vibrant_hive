"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Check, Users, Target, LineChart } from "lucide-react";

const qualifiers = [
  "Already invest in marketing",
  "Need more output from that investment",
  "Want one accountable partner instead of multiple vendors",
  "Need clearer visibility into performance",
  "Are ready to scale with more structure and consistency",
];

export default function IdealFit() {
  const reduce = useReducedMotion();
  return (
    <section className="py-24">
      <div className="container-x grid lg:grid-cols-12 gap-12 items-center">
        {/* strategy environment */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="lg:col-span-5 order-2 lg:order-1"
        >
          <div className="panel p-6">
            <div className="flex items-center justify-between mb-5">
              <span className="text-xs font-semibold uppercase tracking-wider text-hive-700">
                Strategy environment
              </span>
              <span className="flex items-center gap-1.5 text-[11px] font-semibold text-green-600">
                <span className="h-1.5 w-1.5 rounded-full bg-green-500 animate-pulse" /> On track
              </span>
            </div>

            {/* planning board */}
            <div className="space-y-3">
              {[
                { icon: Target, who: "Strategy", task: "Q3 growth plan", pct: 100 },
                { icon: Users, who: "Execution", task: "Campaign rollout", pct: 72 },
                { icon: LineChart, who: "Reporting", task: "Performance review", pct: 48 },
              ].map((r, i) => (
                <motion.div
                  key={r.who}
                  initial={{ opacity: 0, x: -16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 + i * 0.12 }}
                  className="rounded-xl border border-hive-100 p-3"
                >
                  <div className="flex items-center gap-2">
                    <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-hive-gradient text-white">
                      <r.icon size={14} />
                    </span>
                    <div className="flex-1">
                      <p className="text-xs font-semibold text-hive-950">{r.task}</p>
                      <p className="text-[10px] text-hive-900/50">{r.who}</p>
                    </div>
                    <span className="text-[11px] font-bold text-hive-700">{r.pct}%</span>
                  </div>
                  <div className="mt-2 h-1.5 rounded-full bg-hive-100 overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${r.pct}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.9, delay: 0.4 + i * 0.12, ease: "easeOut" }}
                      className="h-full bg-gradient-to-r from-hive-400 to-hive-700"
                    />
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* qualifiers */}
        <div className="lg:col-span-7 order-1 lg:order-2">
          <span className="eyebrow">Ideal fit</span>
          <h2 className="h-section mt-4">Built for growing businesses that</h2>
          <p className="mt-4 text-lg text-hive-900/70 max-w-xl">
            We work best with operators ready to trade scattered effort for one
            coordinated system.
          </p>

          <div className="mt-8 space-y-3">
            {qualifiers.map((q, i) => (
              <motion.div
                key={q}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.45 }}
                whileHover={{ x: 4 }}
                className="rounded-2xl border border-hive-100 bg-white p-4 flex items-center gap-3 shadow-sm hover:shadow-hive hover:border-hive-200 transition"
              >
                <motion.span
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.15 + i * 0.1, type: "spring", stiffness: 300, damping: 14 }}
                  className="h-7 w-7 rounded-full bg-hive-gradient text-white flex items-center justify-center shrink-0"
                >
                  <Check size={15} />
                </motion.span>
                <span className="text-base font-medium text-hive-950">{q}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
