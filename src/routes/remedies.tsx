import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHero, Section } from "@/components/site/Section";
import { remedies } from "@/data";
import { motion } from "framer-motion";

export const Route = createFileRoute("/remedies")({
  component: RemediesPage,
  head: () => ({
    meta: [
      { title: "Astrological Remedies — Scent & Stars" },
      { name: "description", content: "Luxury perfume remedies for love, marriage, career, wealth, health, protection and manifestation — designed by Vedic astrologers." },
      { property: "og:title", content: "Our Remedies — Scent & Stars" },
      { property: "og:url", content: "/remedies" },
    ],
    links: [{ rel: "canonical", href: "/remedies" }],
  }),
});

function RemediesPage() {
  return (
    <div>
      <PageHero eyebrow="Our Remedies" title="Twelve Blessings, Bottled" subtitle="Each remedy is a curated pairing of scent, mantra and ritual — designed for a specific area of your life." />
      <Section>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {remedies.map((r, i) => (
            <motion.div key={r.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.05 }} className="glass-strong group relative rounded-sm p-8 hover:border-[var(--gold)] transition">
              <div className="flex items-center justify-between">
                <span className="font-serif text-4xl gold-text">{r.icon}</span>
                <span className="text-[10px] uppercase tracking-[0.3em] text-[var(--muted-foreground)]">Remedy</span>
              </div>
              <h3 className="mt-6 font-serif text-2xl">{r.title}</h3>
              <p className="mt-3 text-sm text-[var(--muted-foreground)] leading-relaxed">{r.desc}</p>
              <div className="mt-6 border-t border-[var(--gold)]/15 pt-4">
                <div className="text-[10px] uppercase tracking-[0.25em] text-[var(--gold)]">Recommended Perfume</div>
                <div className="mt-1 text-sm italic text-[var(--foreground)]/90">{r.perfume}</div>
              </div>
              <Link to="/book-consultation" className="mt-6 inline-flex text-xs uppercase tracking-[0.2em] text-[var(--gold-soft)] hover:text-[var(--gold)]">Get This Remedy →</Link>
            </motion.div>
          ))}
        </div>
      </Section>
    </div>
  );
}