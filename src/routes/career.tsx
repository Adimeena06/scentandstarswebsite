import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHero, Section } from "@/components/site/Section";
import { motion } from "framer-motion";

export const Route = createFileRoute("/career")({
  component: CareerPage,
  head: () => ({
    meta: [
      { title: "Career & Wealth — Vedic Remedies | Scent & Stars" },
      { name: "description", content: "Jupiter, Sun and Kubera remedies for career growth, job success, business expansion, wealth attraction and leadership." },
      { property: "og:title", content: "Career & Wealth — Scent & Stars" },
      { property: "og:url", content: "/career" },
    ],
    links: [{ rel: "canonical", href: "/career" }],
  }),
});

const sections = [
  { t: "Career Growth", d: "Awaken Sun & Jupiter — the pillars of authority. For promotions and recognition.", p: "Sun King" },
  { t: "Job Success", d: "Mercury refinement for interviews, offers and effective communication.", p: "Mercury Whisper" },
  { t: "Business", d: "Jupiter + Mercury blend for wisdom in leadership and clarity in trade.", p: "Jupiter Gold" },
  { t: "Wealth", d: "The Lakshmi–Kubera puja perfume. Attract, retain, grow.", p: "Jupiter Gold" },
  { t: "Money Attraction", d: "Anoint your wallet, your left palm, your Friday morning altar.", p: "Jupiter Gold" },
  { t: "Financial Stability", d: "Saturn-Jupiter balance — the difference between quick money and lasting wealth.", p: "Saturn Silence" },
  { t: "Leadership", d: "Solar radiance for those who rise. The Sun King ritual for kings and queens.", p: "Sun King" },
];

function CareerPage() {
  return (
    <div>
      <PageHero eyebrow="Sun · Jupiter · Kubera" title="Career & Wealth" subtitle="Every empire starts with a well-placed Sun and a blessed Jupiter. Here is the fragrance that walks with you to the top." />
      <Section>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {sections.map((s, i) => (
            <motion.div key={s.t} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.05 }} className="glass-strong rounded-sm p-8">
              <span className="font-serif text-3xl gold-text">★</span>
              <h3 className="mt-4 font-serif text-2xl">{s.t}</h3>
              <p className="mt-3 text-sm text-[var(--muted-foreground)] leading-relaxed">{s.d}</p>
              <div className="mt-6 border-t border-[var(--gold)]/15 pt-4">
                <div className="text-[10px] uppercase tracking-[0.3em] text-[var(--gold)]">Perfume</div>
                <div className="mt-1 italic">{s.p}</div>
              </div>
            </motion.div>
          ))}
        </div>
        <div className="mt-14 text-center"><Link to="/book-consultation" className="btn-gold">Book Career Reading</Link></div>
      </Section>
    </div>
  );
}