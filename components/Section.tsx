import { ReactNode } from "react";

export default function Section({
  eyebrow,
  title,
  subtitle,
  children,
  center = false,
  className = "",
}: {
  eyebrow?: string;
  title?: string;
  subtitle?: string;
  children?: ReactNode;
  center?: boolean;
  className?: string;
}) {
  return (
    <section className={`py-20 ${className}`}>
      <div className="container-x">
        {(eyebrow || title || subtitle) && (
          <div className={`mb-12 ${center ? "text-center mx-auto max-w-3xl" : "max-w-3xl"}`}>
            {eyebrow && <span className="eyebrow">{eyebrow}</span>}
            {title && <h2 className="h-section mt-4">{title}</h2>}
            {subtitle && (
              <p className="mt-4 text-lg text-hive-900/70">{subtitle}</p>
            )}
          </div>
        )}
        {children}
      </div>
    </section>
  );
}
