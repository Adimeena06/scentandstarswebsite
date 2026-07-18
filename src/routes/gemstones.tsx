import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHero, Section } from "@/components/site/Section";
import { gemstones } from "@/data";
import { motion } from "framer-motion";

export const Route = createFileRoute("/gemstones")({
  component: GemPage,
  head: () => ({
    meta: [
      { title: "Gemstone Guide — Vedic Ratna & Perfume Pairings | Scent & Stars" },
      { name: "description", content: "Learn the Vedic ratna for each planet and zodiac, its chakra, benefits, and the perfume that amplifies its energy." },
      { property: "og:title", content: "Gemstones — Scent & Stars" },
      { property: "og:url", content: "/gemstones" },
    ],
    links: [{ rel: "canonical", href: "/gemstones" }],
  }),
});

function GemPage() {
  return (
    <div>
      <PageHero eyebrow="Sacred Ratna" title="Gemstones of the Zodiac" subtitle="Every planet has a gem. Every gem has a scent. Wear the pair, and the universe listens louder." />
      <Section>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {gemstones.map((g, i) => (
            <motion.div key={g.name} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.05 }} className="glass-strong rounded-sm p-8">
              <div className="flex items-center gap-4">
                <div className="h-14 w-14 rounded-full flex items-center justify-center" style={{ background: "var(--gradient-gold)" }}>
                  <span className="font-serif text-2xl text-[var(--midnight-deep)]">◆</span>
                </div>
                <h3 className="font-serif text-2xl">{g.name}</h3>
              </div>
              <p className="mt-5 text-sm text-[var(--foreground)]/85 leading-relaxed">{g.benefit}</p>
              <div className="mt-6 grid grid-cols-2 gap-4 text-xs">
                <Info k="Planet" v={g.planet} />
                <Info k="Zodiac" v={g.zodiac} />
                <Info k="Chakra" v={g.chakra} />
                <Info k="Pairs With" v={g.perfume} />
              </div>
              <Link to="/book-consultation" className="mt-6 inline-flex text-xs uppercase tracking-[0.2em] text-[var(--gold-soft)] hover:text-[var(--gold)]">Consult Before Wearing →</Link>
            </motion.div>
          ))}
        </div>
      </Section>
    </div>
  );
}
function Info({ k, v }: { k: string; v: string }) {
  return (
    <div>
      <div className="text-[9px] uppercase tracking-[0.3em] text-[var(--gold)]">{k}</div>
      <div className="mt-1 text-[var(--foreground)]/85">{v}</div>
    </div>
  );
}