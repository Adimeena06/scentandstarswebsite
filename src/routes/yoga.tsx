import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHero, Section } from "@/components/site/Section";
import { motion } from "framer-motion";

export const Route = createFileRoute("/yoga")({
  component: YogaPage,
  head: () => ({
    meta: [
      { title: "Yoga & Meditation — Spiritual Rituals | Scent & Stars" },
      { name: "description", content: "Morning yoga, evening yoga, breathwork, meditation, manifestation and spiritual lifestyle rituals paired with astrological perfumes." },
      { property: "og:title", content: "Yoga & Meditation — Scent & Stars" },
      { property: "og:url", content: "/yoga" },
    ],
    links: [{ rel: "canonical", href: "/yoga" }],
  }),
});

const items = [
  { t: "Morning Yoga", d: "Surya Namaskar × 9, anointed at the solar plexus with Sun King. Salute the light that made you.", p: "Sun King" },
  { t: "Evening Yoga", d: "Chandra Namaskar × 5, anointed at the heart with Lunar Veil. Return to the moon inside you.", p: "Lunar Veil" },
  { t: "Breathwork", d: "Kapalabhati at sunrise. Nadi Shodhana at dusk. Bhramari before sleep.", p: "Sacred Sage" },
  { t: "Meditation", d: "20 minutes daily. Trataka, Ajna focus, silent mantra japa with a rudraksha mala.", p: "Neptune Dream" },
  { t: "Manifestation", d: "The 55×5 written intention. Anoint the wrists. Read aloud. Release. Trust.", p: "Neptune Dream" },
  { t: "Spiritual Lifestyle", d: "Wake before sunrise. Eat sattvic. Silence the phone. Perfume the puja. Sleep by 10.", p: "Jupiter Gold" },
];

function YogaPage() {
  return (
    <div>
      <PageHero eyebrow="Sadhana" title="Yoga & Meditation" subtitle="Six sacred rituals to weave into your day — each with a scent that becomes its anchor." />
      <Section>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {items.map((s, i) => (
            <motion.div key={s.t} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.05 }} className="glass-strong rounded-sm p-8">
              <span className="font-serif text-3xl gold-text">☾</span>
              <h3 className="mt-4 font-serif text-2xl">{s.t}</h3>
              <p className="mt-3 text-sm text-[var(--muted-foreground)] leading-relaxed">{s.d}</p>
              <div className="mt-6 border-t border-[var(--gold)]/15 pt-4">
                <div className="text-[10px] uppercase tracking-[0.3em] text-[var(--gold)]">Perfume</div>
                <div className="mt-1 italic">{s.p}</div>
              </div>
            </motion.div>
          ))}
        </div>
        <div className="mt-14 text-center"><Link to="/book-consultation" className="btn-gold">Book Personal Sadhana Guide</Link></div>
      </Section>
    </div>
  );
}