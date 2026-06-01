"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import Link from "next/link";
import { useRef } from "react";
import {
  ArrowRight,
  Activity,
  BarChart3,
  Search,
  Megaphone,
  Sparkles,
  Unplug,
  FileWarning,
  Shuffle,
  Palette,
} from "lucide-react";

const chaos = [
  { icon: Unplug, label: "disconnected tabs", top: "4%", left: "2%", rot: -7 },
  { icon: Shuffle, label: "scattered campaigns", top: "8%", left: "55%", rot: 6 },
  { icon: FileWarning, label: "broken reporting", top: "62%", left: "0%", rot: 5 },
  { icon: Palette, label: "inconsistent branding", top: "66%", left: "52%", rot: -5 },
];

const channels = [
  { icon: Search, label: "Search" },
  { icon: Megaphone, label: "Campaigns" },
  { icon: Activity, label: "Content" },
  { icon: BarChart3, label: "Reporting" },
];

export default function HeroNew() {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const visualY = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : 120]);

  return (
    <section
      ref={ref}
      className="relative overflow-hidden bg-gradient-to-b from-hive-50 via-white to-white"
    >
      {/* faint connecting grid */}
      <div className="absolute inset-0 grid-faint [mask-image:radial-gradient(80%_60%_at_50%_0%,black,transparent)]" />

      {/* ambient orbs */}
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

      <div className="container-x relative pt-24 pb-28 lg:pt-28 lg:pb-32 grid lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-6">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="eyebrow"
          >
            <Sparkles size={14} /> One coordinated marketing system
          </motion.span>

          <h1 className="mt-6 text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight text-hive-950 leading-[1.04]">
            <motion.span
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="block"
            >
              Marketing is a{" "}
              <motion.span
                initial={{ filter: "blur(12px)", opacity: 0.45 }}
                animate={
                  reduce
                    ? { filter: "blur(0px)", opacity: 1 }
                    : { filter: ["blur(12px)", "blur(12px)", "blur(0px)"], opacity: [0.45, 0.45, 1] }
                }
                transition={{ duration: 2.6, times: [0, 0.55, 1], ease: "easeOut" }}
                className="inline-block text-hive-900/55"
              >
                blur
              </motion.span>
              .
            </motion.span>
            <motion.span
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.25 }}
              className="block"
            >
              We make it{" "}
              <span className="relative inline-block">
                <motion.span
                  animate={reduce ? undefined : { textShadow: ["0 0 0px rgba(43,133,247,0)", "0 0 26px rgba(43,133,247,0.45)", "0 0 0px rgba(43,133,247,0)"] }}
                  transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                  className="bg-clip-text text-transparent bg-gradient-to-r from-hive-500 via-hive-700 to-hive-900"
                >
                  buzz
                </motion.span>
                <motion.span
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: 0.7, delay: 1.1, ease: "easeOut" }}
                  className="absolute -bottom-1 left-0 h-1 w-full origin-left rounded-full bg-gradient-to-r from-hive-400 to-hive-700"
                />
              </span>
              .
            </motion.span>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="mt-6 text-lg md:text-xl text-hive-900/70 max-w-xl"
          >
            VibrantHive helps growing businesses turn scattered marketing into
            coordinated growth — with clear strategy, connected execution, and
            measurable performance.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-3"
          >
            <Link href="/contact?assessment=1" className="btn-primary group">
              Get a marketing assessment
              <ArrowRight size={16} className="transition group-hover:translate-x-0.5" />
            </Link>
            <Link
              href="/contact?audit=1"
              className="link-soft text-sm font-semibold inline-flex items-center gap-1.5 group"
            >
              See how strong your digital footprint is
              <ArrowRight size={14} className="transition group-hover:translate-x-0.5" />
            </Link>
          </motion.div>
        </div>

        {/* chaos -> coordinated system */}
        <motion.div style={{ y: visualY }} className="lg:col-span-6 relative">
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <HeroVisual reduce={!!reduce} />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

function HeroVisual({ reduce }: { reduce: boolean }) {
  return (
    <div className="relative h-[440px]">
      {/* chaos cards: visible first, then fly into the system */}
      {chaos.map((c, i) => (
        <motion.div
          key={c.label}
          aria-hidden
          initial={{ opacity: 0, scale: 0.9 }}
          animate={
            reduce
              ? { opacity: 0 }
              : {
                  opacity: [0, 1, 1, 0],
                  scale: [0.9, 1, 1, 0.6],
                  x: [0, 0, 0, 120],
                  y: [0, 0, 0, 80],
                  rotate: [c.rot, c.rot, c.rot, 0],
                }
          }
          transition={{ duration: 3, times: [0, 0.15, 0.6, 1], delay: i * 0.12, ease: "easeInOut" }}
          className="absolute z-0 flex items-center gap-2 rounded-xl border border-hive-100 bg-white/85 px-3 py-2 shadow-sm backdrop-blur"
          style={{ top: c.top, left: c.left }}
        >
          <span className="flex h-6 w-6 items-center justify-center rounded-md bg-red-50 text-red-400">
            <c.icon size={13} />
          </span>
          <span className="text-[11px] font-medium text-hive-900/55">{c.label}</span>
        </motion.div>
      ))}

      {/* resolved dashboard */}
      <motion.div
        animate={reduce ? undefined : { y: [0, -10, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        className="panel absolute inset-x-0 bottom-0 z-10"
      >
        <div className="flex items-center gap-2 px-4 py-3 border-b border-hive-100 bg-hive-50/60">
          <span className="h-2.5 w-2.5 rounded-full bg-red-400" />
          <span className="h-2.5 w-2.5 rounded-full bg-yellow-400" />
          <span className="h-2.5 w-2.5 rounded-full bg-green-400" />
          <span className="ml-3 text-xs text-hive-900/60">vibranthive.app — Growth overview</span>
          <span className="ml-auto flex items-center gap-1.5 text-[11px] font-semibold text-green-600">
            <span className="h-1.5 w-1.5 rounded-full bg-green-500 animate-pulse" /> Live
          </span>
        </div>
        <div className="p-5 space-y-4">
          {/* connected channels with linking line */}
          <div className="relative">
            <svg className="absolute inset-0 h-full w-full" preserveAspectRatio="none">
              <motion.line
                x1="12%" y1="50%" x2="88%" y2="50%"
                stroke="url(#hgrad)" strokeWidth="2" strokeDasharray="4 4"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{ duration: 1, delay: 1.9 }}
              />
              <defs>
                <linearGradient id="hgrad" x1="0" x2="1">
                  <stop offset="0" stopColor="#8cc6ff" />
                  <stop offset="1" stopColor="#1751b8" />
                </linearGradient>
              </defs>
            </svg>
            <div className="relative grid grid-cols-4 gap-2.5">
              {channels.map((c, i) => (
                <motion.div
                  key={c.label}
                  initial={{ opacity: 0, y: 14, scale: 0.8 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ delay: 1.7 + i * 0.12, type: "spring", stiffness: 180, damping: 14 }}
                  className="rounded-xl bg-hive-50 p-2.5 flex flex-col items-center gap-1.5"
                >
                  <c.icon size={16} className="text-hive-700" />
                  <span className="text-[10px] font-medium text-hive-900/70">{c.label}</span>
                  <motion.span
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ delay: 2.1 + i * 0.12, duration: 0.5 }}
                    className="h-1 w-full origin-left rounded-full bg-green-400/80"
                  />
                </motion.div>
              ))}
            </div>
          </div>

          <div className="rounded-xl border border-hive-100 p-4">
            <div className="flex items-center justify-between text-xs text-hive-900/60">
              <span>Momentum</span>
              <span className="text-hive-700 font-semibold">+38% this quarter</span>
            </div>
            <div className="mt-3 flex items-end gap-1.5 h-20">
              {[35, 42, 38, 55, 60, 72, 85].map((h, i) => (
                <motion.div
                  key={i}
                  initial={{ height: 0 }}
                  animate={{ height: `${h}%` }}
                  transition={{ duration: 0.7, delay: 2 + i * 0.08, ease: "easeOut" }}
                  className="flex-1 rounded-t-md bg-gradient-to-t from-hive-300 to-hive-700"
                />
              ))}
            </div>
          </div>
        </div>
      </motion.div>

      {/* floating proof badges */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, y: reduce ? 0 : [0, 8, 0] }}
        transition={{ opacity: { delay: 2.4 }, y: { duration: 5, repeat: Infinity, ease: "easeInOut" } }}
        className="absolute z-20 -left-5 top-1/2 hidden md:flex items-center gap-2 rounded-2xl bg-white px-4 py-2 shadow-hive border border-hive-100"
      >
        <span className="h-2 w-2 rounded-full bg-green-500" />
        <span className="text-xs font-medium text-hive-950">Channels connected</span>
      </motion.div>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, y: reduce ? 0 : [0, -8, 0] }}
        transition={{ opacity: { delay: 2.6 }, y: { duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 } }}
        className="absolute z-20 -right-4 bottom-24 hidden md:flex items-center gap-2 rounded-2xl bg-white px-4 py-2 shadow-hive border border-hive-100"
      >
        <BarChart3 size={14} className="text-hive-700" />
        <span className="text-xs font-medium text-hive-950">One source of truth</span>
      </motion.div>
    </div>
  );
}
