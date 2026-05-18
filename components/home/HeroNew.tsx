"use client";

import { motion, useReducedMotion } from "framer-motion";
import Link from "next/link";
import { Sparkles, ShieldCheck, Zap, ArrowRight, Play, Bot, CircleCheck, Layers } from "lucide-react";
import { useEffect, useState } from "react";

const rotating = ["brand-true.", "compliance-safe.", "always on-brief.", "launch-ready."];

export default function HeroNew() {
  const reduce = useReducedMotion();
  const [i, setI] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setI((v) => (v + 1) % rotating.length), 2200);
    return () => clearInterval(t);
  }, []);

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-hive-50 via-white to-white">
      {/* animated orbs */}
      <motion.div
        aria-hidden
        className="absolute -top-32 -left-20 h-[28rem] w-[28rem] rounded-full bg-hive-300/40 blur-3xl"
        animate={reduce ? undefined : { y: [0, 30, 0], x: [0, 20, 0] }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        aria-hidden
        className="absolute -top-10 right-0 h-[24rem] w-[24rem] rounded-full bg-hive-500/30 blur-3xl"
        animate={reduce ? undefined : { y: [0, -25, 0], x: [0, -15, 0] }}
        transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        aria-hidden
        className="absolute top-1/3 left-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-hive-200/50 blur-3xl"
        animate={reduce ? undefined : { scale: [1, 1.15, 1] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
      />

      <div className="container-x relative pt-24 pb-28 lg:pt-28 lg:pb-32 grid lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-7">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="eyebrow"
          >
            <Sparkles size={14} /> The marketing OS for regulated brands
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="mt-6 text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight text-hive-950 leading-[1.05]"
          >
            Ship marketing that&apos;s{" "}
            <span className="relative inline-block">
              <motion.span
                key={rotating[i]}
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: -20, opacity: 0 }}
                transition={{ duration: 0.5 }}
                className="inline-block bg-clip-text text-transparent bg-gradient-to-r from-hive-500 via-hive-700 to-hive-900"
              >
                {rotating[i]}
              </motion.span>
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-6 text-lg md:text-xl text-hive-900/70 max-w-xl"
          >
            VibrantHive is the AI workspace where creative, legal, medical, and brand
            teams co-create campaigns — with compliance baked in from the very first
            prompt to the final pixel.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mt-8 flex flex-wrap gap-3"
          >
            <Link href="/contact?demo=1" className="btn-primary group">
              Book a live demo
              <ArrowRight size={16} className="transition group-hover:translate-x-0.5" />
            </Link>
            <Link href="#demo" className="btn-ghost">
              <Play size={14} /> See product tour
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-hive-800/70"
          >
            <span className="flex items-center gap-2">
              <ShieldCheck size={16} className="text-hive-600" /> GxP · SOC 2 · GDPR
            </span>
            <span className="hidden md:inline-block h-3 w-px bg-hive-200" />
            <span className="flex items-center gap-2">
              <Zap size={16} className="text-hive-600" /> Approvals 6× faster
            </span>
            <span className="hidden md:inline-block h-3 w-px bg-hive-200" />
            <span className="flex items-center gap-2">
              <Bot size={16} className="text-hive-600" /> Built on agentic AI
            </span>
          </motion.div>
        </div>

        {/* Floating product mock */}
        <motion.div
          initial={{ opacity: 0, y: 30, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="lg:col-span-5 relative"
        >
          <motion.div
            animate={reduce ? undefined : { y: [0, -10, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            className="relative rounded-3xl bg-white shadow-hive border border-hive-100 overflow-hidden"
          >
            <div className="flex items-center gap-2 px-4 py-3 border-b border-hive-100 bg-hive-50/60">
              <span className="h-2.5 w-2.5 rounded-full bg-red-400" />
              <span className="h-2.5 w-2.5 rounded-full bg-yellow-400" />
              <span className="h-2.5 w-2.5 rounded-full bg-green-400" />
              <span className="ml-3 text-xs text-hive-900/60">vibranthive.app — Campaign / Spring Launch</span>
            </div>
            <div className="p-5 space-y-4">
              <div className="flex items-center gap-2 text-xs font-semibold text-hive-700">
                <Sparkles size={14} /> HiveMind suggestion
              </div>
              <div className="rounded-xl bg-hive-50 p-4 text-sm text-hive-950 leading-relaxed">
                "Glow that lasts — clinically tested moisture for{" "}
                <span className="underline decoration-hive-400 decoration-2 underline-offset-2">
                  24 hours
                </span>
                ."
              </div>
              <div className="grid grid-cols-3 gap-3 text-xs">
                <Pill icon={CircleCheck} text="Brand voice ✓" tone="ok" />
                <Pill icon={ShieldCheck} text="Claim verified" tone="ok" />
                <Pill icon={Layers} text="3 variants" tone="info" />
              </div>
              <div className="rounded-xl border border-hive-100 p-3">
                <div className="flex items-center justify-between text-xs text-hive-900/60">
                  <span>MLR review</span>
                  <span className="text-hive-700 font-semibold">2 / 3 approved</span>
                </div>
                <div className="mt-2 h-2 rounded-full bg-hive-100 overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: "66%" }}
                    transition={{ duration: 1.4, delay: 0.6, ease: "easeOut" }}
                    className="h-full bg-gradient-to-r from-hive-500 to-hive-800"
                  />
                </div>
              </div>
            </div>
          </motion.div>

          {/* floating badges */}
          <motion.div
            animate={reduce ? undefined : { y: [0, 8, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -left-6 top-1/3 hidden md:flex items-center gap-2 rounded-2xl bg-white px-4 py-2 shadow-hive border border-hive-100"
          >
            <span className="h-2 w-2 rounded-full bg-green-500" />
            <span className="text-xs font-medium text-hive-950">Legal sign-off</span>
          </motion.div>
          <motion.div
            animate={reduce ? undefined : { y: [0, -8, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
            className="absolute -right-4 bottom-10 hidden md:flex items-center gap-2 rounded-2xl bg-white px-4 py-2 shadow-hive border border-hive-100"
          >
            <Bot size={14} className="text-hive-700" />
            <span className="text-xs font-medium text-hive-950">+12 variants generated</span>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

function Pill({ icon: Icon, text, tone }: { icon: any; text: string; tone: "ok" | "info" }) {
  const cls =
    tone === "ok"
      ? "bg-green-50 text-green-700"
      : "bg-hive-50 text-hive-700";
  return (
    <span className={`flex items-center gap-1.5 rounded-lg px-2 py-1.5 ${cls}`}>
      <Icon size={12} />
      {text}
    </span>
  );
}
