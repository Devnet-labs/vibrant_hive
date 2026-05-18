"use client";

import useEmblaCarousel from "embla-carousel-react";
import { Quote, Star, ChevronLeft, ChevronRight } from "lucide-react";
import { useCallback, useEffect, useState } from "react";

const testimonials = [
  {
    quote:
      "VibrantHive collapsed our MLR review from four weeks to three days — without a single compliance compromise. It's the only AI tool our legal team actually trusts.",
    name: "Priya Anand",
    role: "VP, Regulated Marketing",
    org: "Global Consumer Health",
  },
  {
    quote:
      "Our brand voice finally scales. Every market, every channel, every variant — all of it on-brand because the rules live inside the tool, not in a 200-page PDF.",
    name: "Marcus Hill",
    role: "Director of Brand",
    org: "Tier-1 Life Sciences",
  },
  {
    quote:
      "FlowHive is the first time creative, medical, and legal have shipped something together without a 40-email thread. The audit trail alone is worth it.",
    name: "Elena Rossi",
    role: "Head of Regulatory Affairs",
    org: "European OTC Brand",
  },
  {
    quote:
      "We launched two regional campaigns in the time it used to take to approve one. The ROI was obvious in the first quarter.",
    name: "James Okafor",
    role: "CMO",
    org: "Financial Services Group",
  },
];

export default function TestimonialSlider() {
  const [emblaRef, embla] = useEmblaCarousel({ loop: true, align: "center" });
  const [selected, setSelected] = useState(0);

  const prev = useCallback(() => embla?.scrollPrev(), [embla]);
  const next = useCallback(() => embla?.scrollNext(), [embla]);

  useEffect(() => {
    if (!embla) return;
    const onSelect = () => setSelected(embla.selectedScrollSnap());
    embla.on("select", onSelect);
    onSelect();
    const t = setInterval(() => embla.scrollNext(), 6000);
    return () => {
      embla.off("select", onSelect);
      clearInterval(t);
    };
  }, [embla]);

  return (
    <section className="py-24 bg-hive-50/60">
      <div className="container-x">
        <div className="text-center max-w-2xl mx-auto">
          <span className="eyebrow">Customer love</span>
          <h2 className="h-section mt-4">Why teams choose VibrantHive</h2>
        </div>

        <div className="mt-12 overflow-hidden" ref={emblaRef}>
          <div className="flex">
            {testimonials.map((t, i) => (
              <div
                key={i}
                className="flex-[0_0_100%] md:flex-[0_0_80%] lg:flex-[0_0_60%] px-4"
              >
                <div className="rounded-3xl bg-white border border-hive-100 shadow-hive p-8 md:p-12 h-full">
                  <Quote className="text-hive-300" size={36} />
                  <div className="mt-4 flex gap-0.5 text-hive-500">
                    {Array.from({ length: 5 }).map((_, k) => (
                      <Star key={k} size={16} fill="currentColor" />
                    ))}
                  </div>
                  <p className="mt-6 text-xl md:text-2xl text-hive-950 leading-relaxed font-medium">
                    "{t.quote}"
                  </p>
                  <div className="mt-8 flex items-center gap-3">
                    <div className="h-11 w-11 rounded-full bg-hive-gradient text-white flex items-center justify-center font-bold">
                      {t.name[0]}
                    </div>
                    <div>
                      <p className="font-semibold text-hive-950">{t.name}</p>
                      <p className="text-sm text-hive-900/60">
                        {t.role} · {t.org}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-8 flex items-center justify-center gap-4">
          <button
            onClick={prev}
            className="h-10 w-10 rounded-full border border-hive-200 flex items-center justify-center hover:bg-white"
            aria-label="Previous testimonial"
          >
            <ChevronLeft size={18} />
          </button>
          <div className="flex gap-2">
            {testimonials.map((_, i) => (
              <button
                key={i}
                onClick={() => embla?.scrollTo(i)}
                aria-label={`Slide ${i + 1}`}
                className={`h-1.5 rounded-full transition-all ${
                  i === selected ? "w-8 bg-hive-700" : "w-2 bg-hive-200"
                }`}
              />
            ))}
          </div>
          <button
            onClick={next}
            className="h-10 w-10 rounded-full border border-hive-200 flex items-center justify-center hover:bg-white"
            aria-label="Next testimonial"
          >
            <ChevronRight size={18} />
          </button>
        </div>
      </div>
    </section>
  );
}
