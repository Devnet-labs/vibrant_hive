export default function PageHeader({
  eyebrow,
  title,
  subtitle,
}: {
  eyebrow?: string;
  title: string;
  subtitle?: string;
}) {
  return (
    <section className="bg-hive-soft">
      <div className="container-x pt-20 pb-16 text-center max-w-4xl mx-auto">
        {eyebrow && <span className="eyebrow">{eyebrow}</span>}
        <h1 className="h-display mt-5">{title}</h1>
        {subtitle && (
          <p className="mt-5 text-lg text-hive-900/70">{subtitle}</p>
        )}
      </div>
    </section>
  );
}
