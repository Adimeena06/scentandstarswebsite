import { useMemo } from "react";

/** Deterministic pseudo-random star field so SSR & client match. */
export function StarField({ density = 80 }: { density?: number }) {
  const stars = useMemo(() => {
    const arr = [];
    let seed = 42;
    const rand = () => {
      seed = (seed * 9301 + 49297) % 233280;
      return seed / 233280;
    };
    for (let i = 0; i < density; i++) {
      arr.push({
        left: rand() * 100,
        top: rand() * 100,
        size: 0.5 + rand() * 2,
        delay: rand() * 5,
        duration: 3 + rand() * 4,
        opacity: 0.3 + rand() * 0.6,
      });
    }
    return arr;
  }, [density]);

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
      {stars.map((s, i) => (
        <span
          key={i}
          className="absolute rounded-full bg-[var(--gold-soft)] animate-twinkle"
          style={{
            left: `${s.left}%`,
            top: `${s.top}%`,
            width: `${s.size}px`,
            height: `${s.size}px`,
            animationDelay: `${s.delay}s`,
            animationDuration: `${s.duration}s`,
            opacity: s.opacity,
            boxShadow: `0 0 ${s.size * 3}px oklch(0.88 0.10 88 / 0.8)`,
          }}
        />
      ))}
    </div>
  );
}