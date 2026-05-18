import Link from "next/link";
import { ArrowRight, LucideIcon } from "lucide-react";

export default function FeatureCard({
  icon: Icon,
  title,
  description,
  href,
}: {
  icon: LucideIcon;
  title: string;
  description: string;
  href?: string;
}) {
  return (
    <div className="card group">
      <div className="h-11 w-11 rounded-xl bg-hive-50 text-hive-700 flex items-center justify-center mb-5">
        <Icon size={22} />
      </div>
      <h3 className="text-lg font-semibold text-hive-950">{title}</h3>
      <p className="mt-2 text-sm text-hive-900/70 leading-relaxed">{description}</p>
      {href && (
        <Link
          href={href}
          className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-hive-700 group-hover:text-hive-900"
        >
          Learn more <ArrowRight size={16} />
        </Link>
      )}
    </div>
  );
}
