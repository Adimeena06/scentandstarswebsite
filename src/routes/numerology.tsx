import { createFileRoute, Link } from "@tanstack/react-router";
import { Section } from "@/components/site/Section";
import { PageHero } from "@/components/site/PageHero";
import { mulanks } from "@/data/numerology";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";

export const Route = createFileRoute("/numerology")({
  component: NumerologyPage,
  head: () => ({
    meta: [
      { title: "Numerology Guide — Mulank 1 to 9 | Scent & Stars" },
      { name: "description", content: "Discover your Mulank (birth root number) and its planet, career, love, gemstone, perfume and Vedic remedies." },
      { property: "og:title", content: "Numerology — Scent & Stars" },
      { property: "og:url", content: "/numerology" },
    ],
    links: [{ rel: "canonical", href: "/numerology" }],
  }),
});

function NumerologyPage() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <div>
      <PageHero
                  title="Numerology"
                 subtitle="Find your Mulank and its perfect fragrance."
                       />
      <Section>
        <div className="space-y-4 max-w-4xl mx-auto">
          {mulanks.map((m, i) => {
            const isOpen = open === i;
            return (
              <div key={m.number} className="glass-strong rounded-sm overflow-hidden">
                <button onClick={() => setOpen(isOpen ? null : i)} className="flex w-full items-center gap-6 p-6 text-left">
                  <span className="font-serif text-6xl gold-text w-20 flex-none">{m.number}</span>
                  <div className="flex-1">
                    <h3 className="font-serif text-2xl">{m.name}</h3>
                    <p className="text-xs uppercase tracking-[0.25em] text-[var(--muted-foreground)] mt-1">Ruled by {m.planet}</p>
                  </div>
                  <ChevronDown className={`h-5 w-5 text-[var(--gold)] transition ${isOpen ? "rotate-180" : ""}`} />
                </button>
                <AnimatePresence>
                  {isOpen && (
                    <motion.div initial={{ height: 0 }} animate={{ height: "auto" }} exit={{ height: 0 }} className="overflow-hidden">
                      <div className="border-t border-[var(--gold)]/15 p-8 grid gap-6 md:grid-cols-2">
                        {[
                          ["Personality", m.personality],
                          ["Career", m.career],
                          ["Love", m.love],
                          ["Marriage", m.marriage],
                          ["Health", m.health],
                          ["Money", m.money],
                          ["Lucky Days", m.luckyDays],
                          ["Lucky Colours", m.luckyColors],
                          ["Lucky Numbers", m.luckyNumbers],
                          ["Lucky Gemstone", m.gemstone],
                          ["Lucky Perfume", m.perfume],
                        ].map(([k, v]) => (
                          <div key={k as string}>
                            <div className="text-[10px] uppercase tracking-[0.3em] text-[var(--gold)]">{k}</div>
                            <div className="mt-1 text-sm text-[var(--foreground)]/90 leading-relaxed">{v}</div>
                          </div>
                        ))}
                        <div className="md:col-span-2 border-t border-[var(--gold)]/10 pt-6">
                          <div className="text-[10px] uppercase tracking-[0.3em] text-[var(--gold)]">Remedies</div>
                          <ul className="mt-3 space-y-2">
                            {m.remedies.map((r) => (
                              <li key={r} className="flex items-start gap-3 text-sm text-[var(--foreground)]/85">
                                <span className="mt-2 h-1 w-1 rounded-full bg-[var(--gold)]" /> {r}
                              </li>
                            ))}
                          </ul>
                        </div>
                        <div className="md:col-span-2 flex gap-3">
                          <Link to="/book-consultation" className="btn-gold">Book Numerology Reading</Link>
                          <Link to="/shop" className="btn-outline-gold">Get {m.perfume.split(" — ")[0]}</Link>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </Section>
    </div>
  );
}