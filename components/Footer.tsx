import Link from "next/link";
import Logo from "./Logo";

const columns = [
  {
    title: "Platform",
    links: [
      { href: "/platform/hivemind", label: "HiveMind" },
      { href: "/platform/flowhive", label: "FlowHive" },
      { href: "/platform/conceptforge", label: "ConceptForge" },
      { href: "/platform/hivecore", label: "HiveCore" },
      { href: "/platform/brandnest", label: "BrandNest" },
      { href: "/platform/viewport", label: "ViewPort" },
      { href: "/platform/signalview", label: "SignalView" },
    ],
  },
  {
    title: "Solutions",
    links: [
      { href: "/solutions/consumer-health", label: "Consumer Health" },
      { href: "/solutions/financial-services", label: "Financial Services" },
      { href: "/solutions/life-sciences", label: "Life Sciences" },
      { href: "/solutions/government", label: "Government & Utilities" },
    ],
  },
  {
    title: "Company",
    links: [
      { href: "/about", label: "About" },
      { href: "/pricing", label: "Pricing" },
      { href: "/resources", label: "Resources" },
      { href: "/contact", label: "Contact" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="mt-24 border-t border-hive-100 bg-gradient-to-b from-white to-hive-50">
      <div className="container-x py-14 grid grid-cols-1 md:grid-cols-4 gap-10">
        <div>
          <Logo />
          <p className="mt-4 text-sm text-hive-800/80 max-w-xs">
            One team that brings structure, execution, and accountability to
            your whole marketing engine. Less waste. More momentum.
          </p>
        </div>
        {columns.map((c) => (
          <div key={c.title}>
            <h4 className="font-semibold text-hive-950 mb-4">{c.title}</h4>
            <ul className="space-y-2 text-sm">
              {c.links.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="link-soft">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="border-t border-hive-100">
        <div className="container-x py-6 flex flex-col md:flex-row items-center justify-between gap-3 text-xs text-hive-800/70">
          <p>© {new Date().getFullYear()} VibrantHive. All rights reserved.</p>
          <p className="flex gap-5">
            <span>Strategy</span> <span>Execution</span> <span>Performance</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
