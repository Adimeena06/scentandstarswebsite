import { createFileRoute, Link } from "@tanstack/react-router";
import { zodiacSigns } from "@/data/zodiac";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { PageHero } from "@/components/site/PageHero";

export const Route = createFileRoute("/zodiac-guide")({
  component: ZodiacGuide,
  head: () => ({
    meta: [
      { title: "Zodiac Guide — All 12 Signs, Perfumes & Remedies | Scent & Stars" },
      { name: "description", content: "Explore all 12 zodiac signs with lucky colours, numbers, days, planets, gemstones, chakras and recommended luxury perfume remedies." },
      { property: "og:title", content: "Zodiac Guide — Scent & Stars" },
      { property: "og:url", content: "/zodiac-guide" },
    ],
    links: [{ rel: "canonical", href: "/zodiac-guide" }],
  }),
});

function ZodiacGuide() {
  const [open, setOpen] = useState<number | null>(null);
  return (
    <div>
      <PageHero
                   title="Shop"
                        subtitle="Discover handcrafted astrological perfumes made for your destiny."
                         />
        <div className="grid gap-5 grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {zodiacSigns.map((z, i) => (
            <motion.button
              key={z.name}
              onClick={() => setOpen(i)}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.04 }}
              className="glass-strong group text-left rounded-sm p-6 hover:border-[var(--gold)] transition"
            >
              <div className="flex items-baseline justify-between">
                <span className="font-serif text-5xl gold-text">{z.glyph}</span>
                <span className="text-[10px] uppercase tracking-[0.2em] text-[var(--muted-foreground)]">{z.element}</span>
              </div>
              <h3 className="mt-4 font-serif text-2xl text-[var(--foreground)]">{z.name}</h3>
              <p className="mt-1 text-xs uppercase tracking-[0.2em] text-[var(--muted-foreground)]">{z.dates}</p>
              <p className="mt-4 text-sm text-[var(--foreground)]/80 line-clamp-2">{z.personality}</p>
              <span className="mt-4 inline-flex text-[10px] uppercase tracking-[0.25em] text-[var(--gold-soft)] group-hover:text-[var(--gold)]">Read Full Guide →</span>
            </motion.button>
          ))}
        </div>

        <AnimatePresence>
          {open !== null && (
            <motion.div
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur"
              onClick={() => setOpen(null)}
            >
              <motion.div
                initial={{ scale: 0.95, y: 20 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.95, y: 20 }}
                onClick={(e) => e.stopPropagation()}
                className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto glass-strong rounded-sm p-8 md:p-12"
              >
                <button onClick={() => setOpen(null)} className="absolute top-4 right-4 h-9 w-9 flex items-center justify-center rounded-full border border-[var(--gold)]/40 text-[var(--gold)]"><X className="h-4 w-4" /></button>
                {(() => {
                  const z = zodiacSigns[open];
                  const rows: [string, string | string[]][] = [
                    ["Personality", z.personality],
                    ["Strengths", z.strengths],
                    ["Weaknesses", z.weaknesses],
                    ["Lucky Colour", z.luckyColor],
                    ["Lucky Number", z.luckyNumber],
                    ["Lucky Day", z.luckyDay],
                    ["Lucky Element", z.element],
                    ["Lucky Planet", z.luckyPlanet],
                    ["Compatible Signs", z.compatible],
                    ["Lucky Gemstone", z.gemstone],
                    ["Lucky Chakra", z.chakra],
                    ["Lucky Essential Oils", z.oils],
                    ["Recommended Perfume", z.perfume],
                    ["Daily Ritual", z.ritual],
                    ["Suggested Consultation", z.consult],
                  ];
                  return (
                    <>
                      <div className="flex items-baseline gap-4">
                        <span className="font-serif text-7xl gold-text">{z.glyph}</span>
                        <div>
                          <h3 className="font-serif text-4xl">{z.name}</h3>
                          <p className="text-xs uppercase tracking-[0.25em] text-[var(--muted-foreground)]">{z.dates} · {z.element}</p>
                        </div>
                      </div>
                      <div className="mt-8 grid gap-6 md:grid-cols-2">
                        {rows.map(([k, v]) => (
                          <div key={k} className="border-t border-[var(--gold)]/15 pt-4">
                            <div className="text-[10px] uppercase tracking-[0.3em] text-[var(--gold)]">{k}</div>
                            <div className="mt-2 text-sm text-[var(--foreground)]/90 leading-relaxed">
                              {Array.isArray(v) ? v.join(" · ") : v}
                            </div>
                          </div>
                        ))}
                      </div>
                      <div className="mt-10 flex flex-wrap gap-4">
                        <Link to="/book-consultation" className="btn-gold">Book Your {z.name} Reading</Link>
                        <Link to="/shop" className="btn-outline-gold">Get {z.perfume.split(" — ")[0]}</Link>
                      </div>
                    </>
                  );
                })()}
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      
    </div>
  );
}