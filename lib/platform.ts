import {
  Brain,
  Workflow,
  Wand2,
  Database,
  ShieldCheck,
  Eye,
  Radar,
  type LucideIcon,
} from "lucide-react";

export type Module = {
  slug: string;
  name: string;
  icon: LucideIcon;
  tagline: string;
  description: string;
  features: string[];
};

export const modules: Module[] = [
  {
    slug: "hivemind",
    name: "HiveMind",
    icon: Brain,
    tagline: "The AI engine at the core of every campaign.",
    description:
      "HiveMind identifies trends, learns your brand voice, generates marketing content, and automatically flags compliance risks — so every asset starts smart and stays safe.",
    features: [
      "Brand-voice tuned generation",
      "Real-time compliance risk flags",
      "Trend & topic intelligence",
      "Multi-modal content (copy, visuals, video briefs)",
    ],
  },
  {
    slug: "flowhive",
    name: "FlowHive",
    icon: Workflow,
    tagline: "Real-time collaboration between creators and reviewers.",
    description:
      "FlowHive unifies marketing, legal, medical, and regulatory teams in a single live workspace, cutting approval cycles from weeks to days.",
    features: [
      "Inline review & redlining",
      "Role-based approval routing",
      "Live commenting & threads",
      "Audit-ready version history",
    ],
  },
  {
    slug: "conceptforge",
    name: "ConceptForge",
    icon: Wand2,
    tagline: "AI campaign generation aligned with your brand voice.",
    description:
      "Turn briefs into multi-channel campaign concepts in minutes. ConceptForge generates ideas, copy, and creative directions calibrated to your brand and compliance rules.",
    features: [
      "Brief-to-campaign in minutes",
      "Channel-tailored variants",
      "Auto-aligned to BrandNest rules",
      "Built-in claim verification",
    ],
  },
  {
    slug: "hivecore",
    name: "HiveCore",
    icon: Database,
    tagline: "A smart asset repository that knows your brand.",
    description:
      "Centralize every asset, claim, and approval. HiveCore tags, indexes, and retrieves your content intelligently so teams never duplicate work — or risk.",
    features: [
      "AI-tagged DAM",
      "Claim & evidence library",
      "Versioning & permissions",
      "Connected to every module",
    ],
  },
  {
    slug: "brandnest",
    name: "BrandNest",
    icon: ShieldCheck,
    tagline: "Your brand command center for AI alignment.",
    description:
      "BrandNest codifies your tone, visual rules, do/don't claims, and compliance boundaries — then enforces them across every AI-generated asset.",
    features: [
      "Brand voice & style controls",
      "Claims allow/deny lists",
      "Visual identity guardrails",
      "Cross-module enforcement",
    ],
  },
  {
    slug: "viewport",
    name: "ViewPort",
    icon: Eye,
    tagline: "AI and human annotation review in one place.",
    description:
      "ViewPort layers AI-flagged risks alongside human comments on any asset — copy, image, or video — for the fastest, most defensible review experience.",
    features: [
      "Side-by-side AI + human notes",
      "Frame-accurate video review",
      "Reasoned compliance citations",
      "Exportable review packets",
    ],
  },
  {
    slug: "signalview",
    name: "SignalView",
    icon: Radar,
    tagline: "Agentic trend detection for brands and products.",
    description:
      "SignalView listens across the web for emerging signals tied to your brand, competitors, and category — surfacing what to act on next, with evidence attached.",
    features: [
      "Always-on trend agents",
      "Competitive & category signals",
      "Evidence-backed recommendations",
      "One-click brief generation",
    ],
  },
];

export const industries = [
  {
    slug: "consumer-health",
    name: "Consumer Health",
    summary:
      "OTC claim verification, ingredient evidence, and audit-ready marketing across packaging, digital, and retail.",
  },
  {
    slug: "financial-services",
    name: "Financial Services",
    summary:
      "Marketing guardrails for products, disclosures, and regulated communications across regions.",
  },
  {
    slug: "life-sciences",
    name: "Life Sciences",
    summary:
      "GxP-traceable content lifecycle for medical, regulatory, and commercial review.",
  },
  {
    slug: "government",
    name: "Government & Regulated Utilities",
    summary:
      "Plain-language enforcement, guideline compliance, and accessibility across public communications.",
  },
];
