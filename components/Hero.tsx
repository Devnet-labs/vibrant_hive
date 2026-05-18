import Link from "next/link";
import { Sparkles, ShieldCheck, Zap } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-hive-soft">
      <div className="container-x pt-20 pb-24 md:pt-28 md:pb-32 text-center">
        <span className="eyebrow">
          <Sparkles size={14} /> AI-Powered Marketing for Regulated Brands
        </span>
        <h1 className="h-display mt-6 max-w-4xl mx-auto">
          From idea to launch —{" "}
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-hive-600 to-hive-900">
            faster, safer, on-brand.
          </span>
        </h1>
        <p className="mt-6 text-lg md:text-xl text-hive-900/70 max-w-2xl mx-auto">
          VibrantHive empowers brand and marketing teams to create and launch
          content with built-in compliance, brand integrity, and AI precision.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link href="/contact?demo=1" className="btn-primary">
            Book a demo
          </Link>
          <Link href="/platform" className="btn-ghost">
            Explore the platform
          </Link>
        </div>
        <div className="mt-12 flex flex-wrap justify-center gap-6 text-sm text-hive-800/70">
          <span className="flex items-center gap-2">
            <ShieldCheck size={16} className="text-hive-600" /> GxP · SOC 2 · GDPR
          </span>
          <span className="flex items-center gap-2">
            <Zap size={16} className="text-hive-600" /> Approvals from weeks to days
          </span>
        </div>
      </div>
    </section>
  );
}
