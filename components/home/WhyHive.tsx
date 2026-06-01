"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Unplug, Link2, CheckCircle2, AlertTriangle, ArrowRight } from "lucide-react";

const fragmented = ["Scattered vendors", "Disconnected metrics", "Inconsistent messaging", "Marketing clutter"];
const connected = ["Aligned channels", "Shared reporting", "Coordinated campaigns", "Measurable momentum"];
const proof = [
  "One coordinated strategy",
  "Clear reporting and visibility",
  "Faster execution across channels",
  "Less wasted marketing spend",
];

export default function WhyHive() {
  const reduce = useReducedMotion();
  return (
    <section className="py-24">
      <div className="container-x">
        <div className="max-w-2xl">
          <span className="eyebrow">Why VibrantHive</span>
          <h2 className="h-section mt-4">Most agencies add activity. We create traction.</h2>
          <p className="mt-4 text-lg text-hive-900/70">
            Too many businesses end up managing disconnected freelancers,
            inconsistent campaigns, and unclear reporting. We build connected
            systems that create visibility, accountability, and momentum across
            the entire marketing engine.
          </p>
        </div>

        {/* contrast */}
        <div className="mt-12 grid md:grid-cols-[1fr_auto_1fr] gap-5 items-center">
          {/* fragmented */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="rounded-3xl border border-hive-100 bg-hive-50/40 p-7"
          >
            <div className="flex items-center gap-2 text-hive-900/50">
              <Unplug size={18} />
              <span className="text-xs font-semibold uppercase tracking-wider">Fragmented execution</span>
            </div>
            <ul className="mt-5 space-y-3">
              {fragmented.map((f, i) => (
                <motion.li
                  key={f}
                  animate={reduce ? undefined : { x: [0, -2, 1.5, 0], opacity: [0.6, 0.5, 0.65, 0.6] }}
                  transition={{ duration: 2.6, repeat: Infinity, delay: i * 0.3, ease: "easeInOut" }}
                  className="flex items-center gap-3 text-hive-900/60"
                >
                  <AlertTriangle size={16} className="text-hive-300 shrink-0" />
                  <span className="line-through decoration-hive-300/70">{f}</span>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          {/* transform arrow */}
          <motion.div
            initial={{ opacity: 0, scale: 0.6 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3, type: "spring", stiffness: 200 }}
            className="hidden md:flex h-12 w-12 items-center justify-center rounded-full bg-hive-gradient text-white shadow-hive mx-auto"
          >
            <motion.span
              animate={reduce ? undefined : { x: [0, 3, 0] }}
              transition={{ duration: 1.4, repeat: Infinity, ease: "easeInOut" }}
            >
              <ArrowRight size={20} />
            </motion.span>
          </motion.div>

          {/* connected */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.15 }}
            className="rounded-3xl border border-hive-200 bg-hive-gradient text-white p-7 shadow-hive relative overflow-hidden"
          >
            <div className="absolute -top-16 -right-16 h-40 w-40 rounded-full bg-white/10 blur-2xl" />
            <div className="relative flex items-center gap-2 text-white/80">
              <Link2 size={18} />
              <span className="text-xs font-semibold uppercase tracking-wider">Connected traction</span>
            </div>
            <ul className="relative mt-5 space-y-3">
              {connected.map((c, i) => (
                <motion.li
                  key={c}
                  initial={{ opacity: 0, x: 12 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.4 + i * 0.12 }}
                  className="flex items-center gap-3 font-medium"
                >
                  <motion.span
                    animate={reduce ? undefined : { scale: [1, 1.25, 1] }}
                    transition={{ duration: 2, repeat: Infinity, delay: i * 0.25 }}
                  >
                    <CheckCircle2 size={16} className="text-green-300 shrink-0" />
                  </motion.span>
                  {c}
                </motion.li>
              ))}
            </ul>
          </motion.div>
        </div>

        {/* proof bar */}
        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {proof.map((p, i) => (
            <motion.div
              key={p}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08, duration: 0.4 }}
              whileHover={{ y: -3 }}
              className="rounded-2xl border border-hive-100 bg-white px-4 py-4 flex items-start gap-2.5 hover:shadow-hive hover:border-hive-200 transition"
            >
              <CheckCircle2 size={18} className="text-hive-600 shrink-0 mt-0.5" />
              <span className="text-sm font-medium text-hive-950">{p}</span>
            </motion.div>
          ))}
        </div>

        <p className="mt-10 text-center text-lg font-semibold text-hive-700">Less waste. More momentum.</p>
      </div>
    </section>
  );
}
