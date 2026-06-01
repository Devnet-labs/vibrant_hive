"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ScanSearch, Wrench, Gauge } from "lucide-react";

export default function HowWeWork() {
  const reduce = useReducedMotion();
  const steps = [
    {
      n: "01",
      icon: ScanSearch,
      title: "Find the gaps",
      text: "We identify what is disconnected, underperforming, or wasting momentum across your marketing system.",
      visual: <AuditVisual reduce={!!reduce} />,
    },
    {
      n: "02",
      icon: Wrench,
      title: "Fix the foundation",
      text: "We strengthen the systems that drive visibility, consistency, and conversion before scaling activity.",
      visual: <RebuildVisual />,
    },
    {
      n: "03",
      icon: Gauge,
      title: "Run the engine",
      text: "Once the foundation is connected, we manage execution with ongoing optimization, accountability, and performance tracking.",
      visual: <EngineVisual reduce={!!reduce} />,
    },
  ];

  return (
    <section className="py-24 bg-gradient-to-b from-hive-50/60 to-white">
      <div className="container-x">
        <div className="max-w-2xl">
          <span className="eyebrow">How we work</span>
          <h2 className="h-section mt-4">See what is broken. Fix what matters. Build what grows.</h2>
        </div>

        <div className="relative mt-12 grid md:grid-cols-3 gap-5">
          {/* progress line */}
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, ease: "easeInOut" }}
            className="hidden md:block absolute top-[88px] left-[16%] right-[16%] h-0.5 origin-left bg-gradient-to-r from-hive-300 via-hive-500 to-hive-700"
          />
          {steps.map((s, i) => (
            <motion.div
              key={s.n}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15, duration: 0.55, ease: [0.16, 1, 0.3, 1] as const }}
              className="relative rounded-3xl border border-hive-100 bg-white p-7 shadow-sm hover:shadow-hive transition"
            >
              <div className="rounded-2xl bg-hive-gradient text-white p-5 mb-6 relative overflow-hidden">
                <div className="flex items-center justify-between">
                  <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/15">
                    <s.icon size={18} />
                  </span>
                  <span className="text-3xl font-bold text-white/30">{s.n}</span>
                </div>
                <div className="mt-5">{s.visual}</div>
              </div>
              <h3 className="text-xl font-bold text-hive-950">{s.title}</h3>
              <p className="mt-2 text-hive-900/70 leading-relaxed">{s.text}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* Step 1 — audit: broken flows, gap markers, scanning sweep */
function AuditVisual({ reduce }: { reduce: boolean }) {
  return (
    <div className="relative h-20 overflow-hidden">
      {!reduce && (
        <motion.div
          aria-hidden
          animate={{ x: ["-20%", "120%"] }}
          transition={{ duration: 2.4, repeat: Infinity, ease: "linear" }}
          className="absolute top-0 bottom-0 w-10 bg-gradient-to-r from-transparent via-white/40 to-transparent"
        />
      )}
      <div className="space-y-2.5 pt-1">
        {[
          { w: "78%", ok: true },
          { w: "40%", ok: false },
          { w: "60%", ok: false },
        ].map((b, i) => (
          <div key={i} className="flex items-center gap-2">
            <span className={`h-2 w-2 rounded-full ${b.ok ? "bg-green-400" : "bg-red-400"}`} />
            <div className="h-2 rounded bg-white/25" style={{ width: b.w }} />
            {!b.ok && (
              <span className="text-[9px] font-bold uppercase tracking-wider text-red-200">gap</span>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

/* Step 2 — structured rebuild: blocks snapping into clean grid */
function RebuildVisual() {
  return (
    <div className="grid grid-cols-3 gap-2 h-20 content-center">
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, scale: 0.4, rotate: i % 2 ? 12 : -12 }}
          whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 + i * 0.08, type: "spring", stiffness: 220, damping: 16 }}
          className="h-7 rounded bg-white/25"
        />
      ))}
    </div>
  );
}

/* Step 3 — unified momentum: synced channels + rising chart */
function EngineVisual({ reduce }: { reduce: boolean }) {
  return (
    <div className="h-20 flex items-end gap-1.5">
      {[40, 52, 48, 64, 70, 82, 96].map((h, i) => (
        <motion.div
          key={i}
          initial={{ height: "20%" }}
          whileInView={{ height: `${h}%` }}
          viewport={{ once: true }}
          animate={reduce ? undefined : { opacity: [0.7, 1, 0.7] }}
          transition={{
            height: { duration: 0.6, delay: i * 0.07 },
            opacity: { duration: 1.6, repeat: Infinity, delay: i * 0.12 },
          }}
          className="flex-1 rounded-t bg-white/40"
          style={{ height: `${h}%` }}
        />
      ))}
    </div>
  );
}
