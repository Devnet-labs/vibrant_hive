"use client";

import { motion } from "framer-motion";

const brands = [
  "AURIVA", "NORDIC LABS", "VERIDIAN", "PULSE+CO", "MERIDIAN HEALTH",
  "SOLACE", "BLUEKITE", "FORMA", "HELIOS", "CORE BIOSCIENCE",
];

export default function LogoMarquee() {
  return (
    <section className="border-y border-hive-100 bg-white/60 backdrop-blur">
      <div className="container-x py-10">
        <p className="text-center text-xs font-semibold uppercase tracking-widest text-hive-900/50">
          Trusted by regulated brands across health, finance & life sciences
        </p>
        <div className="mt-6 relative overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
          <motion.div
            className="flex gap-14 whitespace-nowrap"
            animate={{ x: ["0%", "-50%"] }}
            transition={{ duration: 28, repeat: Infinity, ease: "linear" }}
          >
            {[...brands, ...brands].map((b, i) => (
              <span
                key={i}
                className="text-2xl font-bold tracking-[0.15em] text-hive-900/30 hover:text-hive-700 transition"
              >
                {b}
              </span>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
