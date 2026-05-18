import Link from "next/link";

export default function CTA() {
  return (
    <section className="container-x my-20">
      <div className="relative overflow-hidden rounded-3xl bg-hive-gradient p-10 md:p-16 text-white shadow-hive">
        <div className="absolute -top-20 -right-20 w-80 h-80 rounded-full bg-white/10 blur-2xl" />
        <div className="relative max-w-2xl">
          <h3 className="text-3xl md:text-4xl font-bold tracking-tight">
            Ready to launch faster — without compliance risk?
          </h3>
          <p className="mt-4 text-white/80 text-lg">
            See how VibrantHive helps regulated brands move from idea to
            market with built-in guardrails and AI precision.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link
              href="/contact?demo=1"
              className="rounded-full bg-white text-hive-800 px-6 py-3 font-semibold hover:bg-hive-50"
            >
              Book a demo
            </Link>
            <Link
              href="/platform"
              className="rounded-full border border-white/40 px-6 py-3 font-semibold hover:bg-white/10"
            >
              Explore platform
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
