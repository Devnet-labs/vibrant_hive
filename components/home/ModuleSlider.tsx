"use client";

import useEmblaCarousel from "embla-carousel-react";
import { motion } from "framer-motion";
import Link from "next/link";
import { ChevronLeft, ChevronRight, ArrowRight } from "lucide-react";
import { modules } from "@/lib/platform";
import { useCallback, useEffect, useState } from "react";

export default function ModuleSlider() {
  const [emblaRef, embla] = useEmblaCarousel({
    align: "start",
    loop: true,
    dragFree: false,
  });
  const [selected, setSelected] = useState(0);

  const scrollPrev = useCallback(() => embla?.scrollPrev(), [embla]);
  const scrollNext = useCallback(() => embla?.scrollNext(), [embla]);

  useEffect(() => {
    if (!embla) return;
    const onSelect = () => setSelected(embla.selectedScrollSnap());
    embla.on("select", onSelect);
    onSelect();
    return () => {
      embla.off("select", onSelect);
    };
  }, [embla]);

  return (
    <section className="py-24">
      <div className="container-x">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <span className="eyebrow">Platform modules</span>
            <h2 className="h-section mt-4">
              Seven modules. One source of truth.
            </h2>
            <p className="mt-4 text-lg text-hive-900/70">
              Compose the workflow your team needs — every module shares the
              same brand context, claims, and compliance rules.
            </p>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={scrollPrev}
              className="h-11 w-11 rounded-full border border-hive-200 flex items-center justify-center hover:bg-hive-50 transition"
              aria-label="Previous"
            >
              <ChevronLeft size={20} />
            </button>
            <button
              onClick={scrollNext}
              className="h-11 w-11 rounded-full bg-hive-700 text-white flex items-center justify-center hover:bg-hive-800 transition"
              aria-label="Next"
            >
              <ChevronRight size={20} />
            </button>
          </div>
        </div>

        <div className="overflow-hidden" ref={emblaRef}>
          <div className="flex gap-6">
            {modules.map((m, i) => {
              const Icon = m.icon;
              return (
                <motion.div
                  key={m.slug}
                  whileHover={{ y: -4 }}
                  className="flex-[0_0_85%] sm:flex-[0_0_55%] lg:flex-[0_0_38%]"
                >
                  <Link
                    href={`/platform/${m.slug}`}
                    className="group block rounded-3xl bg-white border border-hive-100 p-8 h-full shadow-sm hover:shadow-hive transition"
                  >
                    <div className="flex items-center gap-3">
                      <div className="h-12 w-12 rounded-2xl bg-hive-gradient text-white flex items-center justify-center">
                        <Icon size={22} />
                      </div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-hive-600">
                        Module {String(i + 1).padStart(2, "0")}
                      </p>
                    </div>
                    <h3 className="mt-6 text-2xl font-bold text-hive-950">
                      {m.name}
                    </h3>
                    <p className="mt-3 text-hive-900/70">{m.tagline}</p>
                    <ul className="mt-6 space-y-2 text-sm text-hive-900/80">
                      {m.features.slice(0, 3).map((f) => (
                        <li key={f} className="flex items-start gap-2">
                          <span className="mt-2 h-1.5 w-1.5 rounded-full bg-hive-600 shrink-0" />
                          {f}
                        </li>
                      ))}
                    </ul>
                    <span className="mt-8 inline-flex items-center gap-1.5 text-sm font-semibold text-hive-700 group-hover:text-hive-900">
                      Explore {m.name} <ArrowRight size={14} />
                    </span>
                  </Link>
                </motion.div>
              );
            })}
          </div>
        </div>

        <div className="mt-8 flex justify-center gap-2">
          {modules.map((_, i) => (
            <button
              key={i}
              onClick={() => embla?.scrollTo(i)}
              aria-label={`Go to slide ${i + 1}`}
              className={`h-1.5 rounded-full transition-all ${
                i === selected ? "w-8 bg-hive-700" : "w-2 bg-hive-200"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
