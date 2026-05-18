"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";
import {
  PenLine,
  Sparkles,
  Eye,
  ShieldCheck,
  Rocket,
  CircleCheck,
  AlertTriangle,
  MessageSquare,
} from "lucide-react";

const steps = [
  {
    key: "brief",
    label: "1 · Brief",
    icon: PenLine,
    title: "Start with a smart brief",
    text: "Drop in a one-line idea. VibrantHive turns it into a structured brief with audience, channel, claim scope, and brand voice.",
  },
  {
    key: "generate",
    label: "2 · Generate",
    icon: Sparkles,
    title: "HiveMind generates on-brand variants",
    text: "Get dozens of campaign-ready copy, visual, and layout options — each pre-aligned to your BrandNest rules.",
  },
  {
    key: "review",
    label: "3 · Review",
    icon: Eye,
    title: "AI + human review in one ViewPort",
    text: "See AI risk flags alongside human comments, frame-accurate on video, claim-by-claim on copy.",
  },
  {
    key: "approve",
    label: "4 · Approve",
    icon: ShieldCheck,
    title: "Compliance approvals in days, not weeks",
    text: "Legal, medical, and brand teams sign off in FlowHive — every decision captured for full GxP traceability.",
  },
  {
    key: "launch",
    label: "5 · Launch",
    icon: Rocket,
    title: "Push to every channel — confidently",
    text: "Export, syndicate, and version. HiveCore keeps the source of truth so every market stays in sync.",
  },
] as const;

export default function ProductDemo() {
  const [active, setActive] = useState(0);
  const [auto, setAuto] = useState(true);

  useEffect(() => {
    if (!auto) return;
    const t = setInterval(() => setActive((v) => (v + 1) % steps.length), 4500);
    return () => clearInterval(t);
  }, [auto]);

  const step = steps[active];

  return (
    <section id="demo" className="py-24 bg-gradient-to-b from-white to-hive-50/60">
      <div className="container-x">
        <div className="text-center max-w-3xl mx-auto">
          <span className="eyebrow">Product tour</span>
          <h2 className="h-section mt-4">See VibrantHive in motion</h2>
          <p className="mt-4 text-lg text-hive-900/70">
            From idea to launch in five connected steps — built for the way
            regulated marketing teams actually work.
          </p>
        </div>

        <div className="mt-12 grid lg:grid-cols-12 gap-8 items-start">
          {/* tabs */}
          <div className="lg:col-span-4 space-y-3">
            {steps.map((s, i) => {
              const Icon = s.icon;
              const isActive = i === active;
              return (
                <button
                  key={s.key}
                  onClick={() => {
                    setActive(i);
                    setAuto(false);
                  }}
                  className={`w-full text-left rounded-2xl border p-5 transition relative overflow-hidden ${
                    isActive
                      ? "bg-white border-hive-300 shadow-hive"
                      : "bg-white/40 border-hive-100 hover:border-hive-200"
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <div
                      className={`h-10 w-10 rounded-xl flex items-center justify-center shrink-0 ${
                        isActive
                          ? "bg-hive-700 text-white"
                          : "bg-hive-50 text-hive-700"
                      }`}
                    >
                      <Icon size={18} />
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-hive-600 uppercase tracking-wider">
                        {s.label}
                      </p>
                      <p className="text-base font-semibold text-hive-950 mt-0.5">
                        {s.title}
                      </p>
                      {isActive && (
                        <motion.p
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: "auto" }}
                          transition={{ duration: 0.3 }}
                          className="mt-2 text-sm text-hive-900/70"
                        >
                          {s.text}
                        </motion.p>
                      )}
                    </div>
                  </div>
                  {isActive && auto && (
                    <motion.span
                      key={step.key}
                      initial={{ width: 0 }}
                      animate={{ width: "100%" }}
                      transition={{ duration: 4.5, ease: "linear" }}
                      className="absolute bottom-0 left-0 h-0.5 bg-gradient-to-r from-hive-400 to-hive-700"
                    />
                  )}
                </button>
              );
            })}
          </div>

          {/* mock screen */}
          <div className="lg:col-span-8">
            <div className="rounded-3xl bg-white border border-hive-100 shadow-hive overflow-hidden">
              <div className="flex items-center gap-2 px-4 py-3 border-b border-hive-100 bg-hive-50/60">
                <span className="h-2.5 w-2.5 rounded-full bg-red-400" />
                <span className="h-2.5 w-2.5 rounded-full bg-yellow-400" />
                <span className="h-2.5 w-2.5 rounded-full bg-green-400" />
                <span className="ml-3 text-xs text-hive-900/60">
                  vibranthive.app / {step.key}
                </span>
              </div>
              <div className="p-6 md:p-10 min-h-[420px] relative">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={step.key}
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.4 }}
                  >
                    <DemoFrame stepKey={step.key} />
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function DemoFrame({ stepKey }: { stepKey: string }) {
  if (stepKey === "brief")
    return (
      <div className="space-y-4">
        <p className="text-xs font-semibold uppercase tracking-wider text-hive-700">
          New brief
        </p>
        <h3 className="text-2xl font-bold text-hive-950">
          "Spring launch — 24-hour hydration moisturizer"
        </h3>
        <div className="grid sm:grid-cols-3 gap-3 mt-4">
          {[
            { label: "Audience", value: "Women 25–45, sensitive skin" },
            { label: "Channels", value: "Meta · TikTok · CTV · OOH" },
            { label: "Claim scope", value: "Hydration, dermatologist-tested" },
          ].map((b) => (
            <div key={b.label} className="rounded-xl bg-hive-50 p-3">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-hive-700">
                {b.label}
              </p>
              <p className="text-sm text-hive-950 mt-1">{b.value}</p>
            </div>
          ))}
        </div>
        <div className="rounded-xl border border-dashed border-hive-300 p-4 text-sm text-hive-900/70">
          ✨ HiveMind suggested 3 angles based on prior winning campaigns.
        </div>
      </div>
    );

  if (stepKey === "generate")
    return (
      <div className="space-y-4">
        <p className="text-xs font-semibold uppercase tracking-wider text-hive-700">
          12 variants · 3 angles
        </p>
        <div className="grid sm:grid-cols-2 gap-3">
          {[
            "Glow that lasts — 24 hours of moisture, clinically tested.",
            "One layer. One day. Hydration that never quits.",
            "The dermatologist-tested daily ritual for sensitive skin.",
            "Wake up softer. Stay hydrated all day.",
          ].map((t, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="rounded-xl border border-hive-100 p-4 text-sm text-hive-950 hover:border-hive-300 transition"
            >
              {t}
              <div className="mt-3 flex items-center gap-2 text-[11px] text-hive-700">
                <CircleCheck size={12} /> On-brand · ⚡ 0.4s
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    );

  if (stepKey === "review")
    return (
      <div className="space-y-5">
        <div className="rounded-xl border border-hive-100 p-4">
          <p className="text-sm text-hive-950 leading-relaxed">
            "Glow that lasts — clinically tested moisture for{" "}
            <span className="bg-yellow-100 text-yellow-900 px-1 rounded">
              24 hours
            </span>
            ."
          </p>
        </div>
        <div className="space-y-3">
          <Comment
            icon={AlertTriangle}
            tone="warn"
            who="HiveMind · AI"
            text="Claim '24 hours' requires evidence link. 1 study found — attach?"
          />
          <Comment
            icon={MessageSquare}
            tone="info"
            who="Dr. Patel · Medical"
            text="Reviewed and approved with study #CLN-204 attached."
          />
          <Comment
            icon={CircleCheck}
            tone="ok"
            who="Sarah · Legal"
            text="Looks good. Disclosure auto-added per region."
          />
        </div>
      </div>
    );

  if (stepKey === "approve")
    return (
      <div className="space-y-5">
        <div className="grid sm:grid-cols-3 gap-3">
          {[
            { who: "Brand", state: "Approved", color: "green" },
            { who: "Medical", state: "Approved", color: "green" },
            { who: "Legal", state: "Approved", color: "green" },
          ].map((a) => (
            <div
              key={a.who}
              className="rounded-xl bg-green-50 border border-green-200 p-4"
            >
              <p className="text-xs font-semibold uppercase tracking-wider text-green-700">
                {a.who}
              </p>
              <p className="mt-1 text-lg font-bold text-green-900 flex items-center gap-1.5">
                <CircleCheck size={18} /> {a.state}
              </p>
            </div>
          ))}
        </div>
        <div className="rounded-xl border border-hive-100 p-4">
          <p className="text-xs font-semibold uppercase tracking-wider text-hive-700">
            Audit trail
          </p>
          <ul className="mt-3 space-y-2 text-sm text-hive-900/80">
            <li>11:04 — Prompt generated by HiveMind v4.2</li>
            <li>11:09 — Claim flagged, evidence #CLN-204 attached</li>
            <li>11:21 — Medical sign-off (Dr. Patel)</li>
            <li>11:24 — Legal sign-off (S. Chen)</li>
            <li>11:25 — Brand approval, ready to ship</li>
          </ul>
        </div>
      </div>
    );

  return (
    <div className="space-y-5">
      <p className="text-xs font-semibold uppercase tracking-wider text-hive-700">
        Launch
      </p>
      <h3 className="text-2xl font-bold text-hive-950">
        Pushing to 7 channels across 14 markets
      </h3>
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {["Meta", "TikTok", "CTV", "OOH", "Email", "Retail", "Web", "Print"].map(
          (c, i) => (
            <motion.div
              key={c}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.08 }}
              className="rounded-xl bg-hive-gradient text-white p-3 text-sm text-center font-medium shadow-hive"
            >
              {c}
            </motion.div>
          )
        )}
      </div>
      <div className="rounded-xl border border-hive-100 p-4 flex items-center gap-3">
        <Rocket className="text-hive-700" />
        <p className="text-sm text-hive-950">
          Live in <span className="font-bold">3 minutes</span> — every region
          version-controlled and audit-traced.
        </p>
      </div>
    </div>
  );
}

function Comment({
  icon: Icon,
  tone,
  who,
  text,
}: {
  icon: any;
  tone: "ok" | "warn" | "info";
  who: string;
  text: string;
}) {
  const map = {
    ok: "bg-green-50 text-green-800 border-green-200",
    warn: "bg-yellow-50 text-yellow-800 border-yellow-200",
    info: "bg-hive-50 text-hive-800 border-hive-200",
  } as const;
  return (
    <div className={`rounded-xl border p-3 flex gap-3 ${map[tone]}`}>
      <Icon size={18} className="shrink-0 mt-0.5" />
      <div>
        <p className="text-xs font-semibold">{who}</p>
        <p className="text-sm">{text}</p>
      </div>
    </div>
  );
}
