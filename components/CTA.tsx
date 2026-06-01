"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Globe, Search, FileText, Share2, Megaphone, BarChart3 } from "lucide-react";

const orbit = [Globe, Search, FileText, Share2, Megaphone, BarChart3];

export default function CTA() {
  const reduce = useReducedMotion();
  return (
    <section className="container-x my-20">
      <div className="relative overflow-hidden rounded-3xl bg-hive-gradient p-10 md:p-16 text-white shadow-hive">
        <div className="absolute inset-0 grid-faint opacity-[0.15]" />
        <div className="absolute -top-20 -right-20 w-80 h-80 rounded-full bg-white/10 blur-2xl" />
        <div className="absolute -bottom-24 -left-16 w-72 h-72 rounded-full bg-white/10 blur-2xl" />

        <div className="relative grid lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7">
            <motion.span
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="stage-tag text-white/70"
            >
              <span className="h-px w-6 bg-white/40" /> 04 · Momentum
            </motion.span>
            <motion.h3
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="mt-4 text-3xl md:text-5xl font-bold tracking-tight leading-[1.1]"
            >
              One team. One plan. Marketing that finally works together.
            </motion.h3>
            <p className="mt-5 text-white/80 text-lg max-w-xl">
              Stop managing disconnected marketing efforts. Get a clear view of
              what is working, fix what is not, and build a marketing system
              designed for sustainable growth.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-3">
              <Link
                href="/contact?assessment=1"
                className="inline-flex items-center gap-2 rounded-full bg-white text-hive-800 px-6 py-3 font-semibold hover:bg-hive-50 transition group"
              >
                Get a marketing assessment
                <ArrowRight size={16} className="transition group-hover:translate-x-0.5" />
              </Link>
              <Link
                href="/contact?audit=1"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-white/90 hover:text-white transition group"
              >
                See how strong your digital footprint is
                <ArrowRight size={14} className="transition group-hover:translate-x-0.5" />
              </Link>
            </div>
          </div>

          {/* orbiting system — coordination in motion */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="relative h-60 w-60">
              {[0, 1].map((r) => (
                <div
                  key={r}
                  className="absolute rounded-full border border-white/20"
                  style={{ inset: `${r * 28}px` }}
                />
              ))}
              <motion.div
                animate={reduce ? undefined : { rotate: 360 }}
                transition={{ duration: 26, repeat: Infinity, ease: "linear" }}
                className="absolute inset-0"
              >
                {orbit.map((Icon, i) => {
                  const angle = (i / orbit.length) * Math.PI * 2;
                  const radius = 104;
                  const x = Math.round(Math.cos(angle) * radius);
                  const y = Math.round(Math.sin(angle) * radius);
                  return (
                    <motion.div
                      key={i}
                      className="absolute left-1/2 top-1/2 flex h-11 w-11 items-center justify-center rounded-xl bg-white/15 backdrop-blur border border-white/20"
                      style={{ x: x - 22, y: y - 22 }}
                    >
                      <motion.span
                        animate={reduce ? undefined : { rotate: -360 }}
                        transition={{ duration: 26, repeat: Infinity, ease: "linear" }}
                      >
                        <Icon size={18} />
                      </motion.span>
                    </motion.div>
                  );
                })}
              </motion.div>
              {/* hub */}
              <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
                <motion.div
                  animate={reduce ? undefined : { scale: [1, 1.08, 1] }}
                  transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut" }}
                  className="flex h-20 w-20 flex-col items-center justify-center rounded-2xl bg-white text-hive-800 shadow-hive"
                >
                  <span className="text-lg font-extrabold leading-none">+38%</span>
                  <span className="text-[9px] font-semibold uppercase tracking-wider text-hive-500">
                    momentum
                  </span>
                </motion.div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
