import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHero, Section } from "@/components/site/Section";
import { planets } from "@/data/planets";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";

export const Route = createFileRoute("/planetary-remedies")({
  component: PlanetsPage,
  head: () => ({
    meta: [
      { title: "Planetary Remedies — Sun to Ketu | Scent & Stars" },
      { name: "description", content: "Vedic remedies, mantras, gemstones and luxury perfumes for the nine planets (Navagraha) — Sun, Moon, Mars, Mercury, Jupiter, Venus, Saturn, Rahu, Ketu." },
      { property: "og:title", content: "Planetary Remedies — Scent & Stars" },
      { property: "og:url", content: "/planetary-remedies" },
    ],
    links: [{ rel: "canonical", href: "/planetary-remedies" }],
  }),
});

function PlanetsPage() {
  const [open, setOpen] = useState<number | null>(null);
  return (
    <div>
      <PageHero eyebrow="Navagraha" title="The Nine Planetary Remedies" subtitle="Each of the nine planets rules a domain of your life. Click any to reveal its symptoms, effects and the ritual that soothes it." />
      <Section>
        <div className="grid gap-6 grid-cols-2 md:grid-cols-3">
          {planets.map((p, i) => (
            <motion.button
              key={p.name}
              onClick={() => setOpen(i)}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.05 }}
              className="glass-strong text-left rounded-sm p-8 hover:border-[var(--gold)] transition"
            >
              <div className="flex items-baseline justify-between">
                <span className="font-serif text-5xl gold-text">{p.glyph}</span>
                <span className="text-[10px] uppercase tracking-[0.25em] text-[var(--muted-foreground)]">{p.sanskrit}</span>
              </div>
              <h3 className="mt-4 font-serif text-2xl">{p.name}</h3>
              <p className="mt-3 text-sm text-[var(--muted-foreground)] line-clamp-2">{p.meaning}</p>
            </motion.button>
          ))}
        </div>
        <AnimatePresence>
          {open !== null && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur" onClick={() => setOpen(null)}>
              <motion.div initial={{ scale: 0.95, y: 20 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.95 }} onClick={(e) => e.stopPropagation()} className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto glass-strong rounded-sm p-8 md:p-12">
                <button onClick={() => setOpen(null)} className="absolute top-4 right-4 h-9 w-9 flex items-center justify-center rounded-full border border-[var(--gold)]/40 text-[var(--gold)]"><X className="h-4 w-4" /></button>
                {(() => {
                  const p = planets[open];
                  return (
                    <>
                      <div className="flex items-baseline gap-4">
                        <span className="font-serif text-7xl gold-text">{p.glyph}</span>
                        <div>
                          <h3 className="font-serif text-4xl">{p.name}</h3>
                          <p className="text-xs uppercase tracking-[0.25em] text-[var(--muted-foreground)]">{p.sanskrit}</p>
                        </div>
                      </div>
                      <p className="mt-6 text-[var(--foreground)]/90 leading-relaxed">{p.meaning}</p>
                      <div className="mt-8 grid gap-6 md:grid-cols-2">
                        <Block title="Symptoms of Affliction" items={p.symptoms} />
                        <Block title="When Well-Placed" text={p.effects} />
                        <Block title="Common Problems" items={p.problems} />
                        <Block title="Remedies" items={p.remedies} />
                        <Block title="Mantra" text={p.mantra} />
                        <Block title="Gemstone" text={p.gemstone} />
                        <Block title="Perfume Recommendation" text={p.perfume} span />
                      </div>
                      <div className="mt-10 flex gap-3 flex-wrap">
                        <Link to="/book-consultation" className="btn-gold">Book Planetary Reading</Link>
                        <Link to="/gemstones" className="btn-outline-gold">See Gemstones</Link>
                      </div>
                    </>
                  );
                })()}
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </Section>
    </div>
  );
}

function Block({ title, items, text, span }: { title: string; items?: string[]; text?: string; span?: boolean }) {
  return (
    <div className={span ? "md:col-span-2 border-t border-[var(--gold)]/15 pt-4" : "border-t border-[var(--gold)]/15 pt-4"}>
      <div className="text-[10px] uppercase tracking-[0.3em] text-[var(--gold)]">{title}</div>
      {items ? (
        <ul className="mt-3 space-y-1.5">
          {items.map((i) => (
            <li key={i} className="text-sm text-[var(--foreground)]/85 flex items-start gap-2">
              <span className="mt-2 h-1 w-1 rounded-full bg-[var(--gold)] flex-none" /> {i}
            </li>
          ))}
        </ul>
      ) : (
        <p className="mt-2 text-sm text-[var(--foreground)]/90 leading-relaxed">{text}</p>
      )}
    </div>
  );
}