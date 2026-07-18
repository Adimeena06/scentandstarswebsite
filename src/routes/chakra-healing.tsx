import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHero, Section } from "@/components/site/Section";
import { chakras } from "@/data/chakras";
import { motion } from "framer-motion";

export const Route = createFileRoute("/chakra-healing")({
  component: ChakraPage,
  head: () => ({
    meta: [
      { title: "Chakra Healing — Seven Centres, Seven Perfumes | Scent & Stars" },
      { name: "description", content: "Balance your seven chakras with essential oils, meditations and luxury astrological perfumes." },
      { property: "og:title", content: "Chakra Healing — Scent & Stars" },
      { property: "og:url", content: "/chakra-healing" },
    ],
    links: [{ rel: "canonical", href: "/chakra-healing" }],
  }),
});

const colorMap: Record<string, string> = {
  Red: "oklch(0.60 0.22 25)",
  Orange: "oklch(0.75 0.16 55)",
  "Yellow / Gold": "oklch(0.85 0.15 90)",
  "Emerald Green": "oklch(0.65 0.15 155)",
  "Sky Blue": "oklch(0.75 0.10 230)",
  Indigo: "oklch(0.45 0.18 275)",
  "Violet / White": "oklch(0.75 0.12 310)",
};

function ChakraPage() {
  return (
    <div>
      <PageHero eyebrow="The Seven Wheels" title="Chakra Healing" subtitle="Seven energy centres, each with its own frequency, colour and scent. Awaken them daily with sacred fragrance." />
      <Section>
        <div className="space-y-8 max-w-5xl mx-auto">
          {chakras.map((c, i) => (
            <motion.div key={c.name} initial={{ opacity: 0, x: i % 2 ? 30 : -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="glass-strong rounded-sm overflow-hidden grid md:grid-cols-[220px_1fr]">
              <div className="relative flex items-center justify-center p-8" style={{ background: `linear-gradient(135deg, ${colorMap[c.color] || "var(--gold)"}, transparent)` }}>
                <div className="text-center">
                  <div className="mx-auto h-24 w-24 rounded-full border-2 flex items-center justify-center" style={{ borderColor: colorMap[c.color], boxShadow: `0 0 30px ${colorMap[c.color]}` }}>
                    <span className="font-serif text-3xl" style={{ color: colorMap[c.color] }}>{i + 1}</span>
                  </div>
                  <div className="mt-4 text-[10px] uppercase tracking-[0.3em] text-[var(--foreground)]/80">{c.color}</div>
                </div>
              </div>
              <div className="p-8">
                <div className="flex items-baseline justify-between flex-wrap gap-2">
                  <div>
                    <h3 className="font-serif text-3xl">{c.name}</h3>
                    <p className="text-xs uppercase tracking-[0.25em] text-[var(--muted-foreground)] mt-1">{c.sanskrit} · {c.location}</p>
                  </div>
                  <span className="text-[10px] uppercase tracking-[0.3em] text-[var(--gold)]">Bija · {c.mantra}</span>
                </div>
                <p className="mt-4 text-[var(--foreground)]/90 leading-relaxed">{c.meaning}</p>
                <div className="mt-6 grid gap-6 md:grid-cols-2">
                  <MiniList title="Signs of Blockage" items={c.blockage} />
                  <MiniList title="Healing Methods" items={c.healing} />
                  <MiniList title="Essential Oils" items={c.oils} />
                  <div>
                    <div className="text-[10px] uppercase tracking-[0.3em] text-[var(--gold)]">Meditation</div>
                    <p className="mt-2 text-sm text-[var(--foreground)]/85 leading-relaxed">{c.meditation}</p>
                  </div>
                </div>
                <div className="mt-6 flex items-center justify-between border-t border-[var(--gold)]/15 pt-4">
                  <div>
                    <div className="text-[10px] uppercase tracking-[0.3em] text-[var(--gold)]">Recommended Perfume</div>
                    <div className="mt-1 italic text-[var(--foreground)]/90">{c.perfume}</div>
                  </div>
                  <Link to="/shop" className="btn-outline-gold">Shop →</Link>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </Section>
    </div>
  );
}

function MiniList({ title, items }: { title: string; items: string[] }) {
  return (
    <div>
      <div className="text-[10px] uppercase tracking-[0.3em] text-[var(--gold)]">{title}</div>
      <ul className="mt-2 space-y-1">{items.map((i) => (<li key={i} className="text-sm text-[var(--foreground)]/85 flex items-start gap-2"><span className="mt-2 h-1 w-1 rounded-full bg-[var(--gold)] flex-none" /> {i}</li>))}</ul>
    </div>
  );
}