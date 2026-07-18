import type { ReactNode } from "react";

export function Section({
  eyebrow, title, subtitle, children, className = "",
}: {
  eyebrow?: string;
  title?: string;
  subtitle?: string;
  children?: ReactNode;
  className?: string;
}) {
  return (
    <section className={`relative mx-auto max-w-7xl px-5 py-24 lg:px-8 lg:py-32 ${className}`}>
      {(eyebrow || title || subtitle) && (
        <div className="mx-auto mb-16 max-w-3xl text-center">
          {eyebrow && (
            <p className="text-[10px] uppercase tracking-[0.45em] text-[var(--gold)]">{eyebrow}</p>
          )}
          {title && (
            <h2 className="mt-5 font-serif text-4xl md:text-5xl lg:text-6xl text-[var(--foreground)] leading-[1.05]">
              {title}
            </h2>
          )}
          {subtitle && (
            <p className="mt-6 text-base md:text-lg text-[var(--muted-foreground)] leading-relaxed">
              {subtitle}
            </p>
          )}
          <div className="mt-8 divider-ornament">
            <span className="text-[var(--gold)]">✦</span>
          </div>
        </div>
      )}
      {children}
    </section>
  );
}

export function PageHero({ eyebrow, title, subtitle }: { eyebrow: string; title: string; subtitle?: string }) {
  return (
    <div className="relative mx-auto max-w-7xl px-5 pt-16 pb-8 lg:px-8 lg:pt-24 text-center">
      <p className="text-[10px] uppercase tracking-[0.5em] text-[var(--gold)]">{eyebrow}</p>
      <h1 className="mt-6 font-serif text-5xl md:text-6xl lg:text-7xl leading-[1.02]">
        <span className="gold-text">{title}</span>
      </h1>
      {subtitle && (
        <p className="mx-auto mt-6 max-w-2xl text-base md:text-lg text-[var(--muted-foreground)] leading-relaxed">
          {subtitle}
        </p>
      )}
      <div className="mt-10 divider-ornament max-w-lg mx-auto">
        <span className="text-[var(--gold)]">✦</span>
      </div>
    </div>
  );
}