import Link from "next/link";
import { Check } from "lucide-react";

export default function PricingCard({
  name,
  price,
  description,
  features,
  highlighted = false,
  cta = "Get started",
  href = "/contact",
}: {
  name: string;
  price: string;
  description: string;
  features: string[];
  highlighted?: boolean;
  cta?: string;
  href?: string;
}) {
  return (
    <div
      className={`rounded-2xl p-8 border ${
        highlighted
          ? "bg-hive-gradient text-white border-transparent shadow-hive"
          : "bg-white border-hive-100"
      }`}
    >
      <h3
        className={`text-xl font-semibold ${
          highlighted ? "text-white" : "text-hive-950"
        }`}
      >
        {name}
      </h3>
      <p
        className={`mt-2 text-sm ${
          highlighted ? "text-white/80" : "text-hive-900/70"
        }`}
      >
        {description}
      </p>
      <div className="mt-6">
        <span className="text-4xl font-bold">{price}</span>
      </div>
      <ul className="mt-6 space-y-3 text-sm">
        {features.map((f) => (
          <li key={f} className="flex items-start gap-2">
            <Check
              size={18}
              className={highlighted ? "text-white" : "text-hive-600"}
            />
            <span>{f}</span>
          </li>
        ))}
      </ul>
      <Link
        href={href}
        className={`mt-8 inline-flex w-full justify-center rounded-full px-5 py-2.5 font-medium transition ${
          highlighted
            ? "bg-white text-hive-800 hover:bg-hive-50"
            : "bg-hive-700 text-white hover:bg-hive-800"
        }`}
      >
        {cta}
      </Link>
    </div>
  );
}
