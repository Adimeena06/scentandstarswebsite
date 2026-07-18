import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHero, Section } from "@/components/site/Section";
import { motion } from "framer-motion";

export const Route = createFileRoute("/love")({
  component: LovePage,
  head: () => ({
    meta: [
      { title: "Love & Relationships — Vedic Remedies | Scent & Stars" },
      { name: "description", content: "Vedic astrology remedies and luxury perfumes for soulmate attraction, marriage harmony, twin flames, self-love and breakup healing." },
      { property: "og:title", content: "Love & Relationships — Scent & Stars" },
      { property: "og:url", content: "/love" },
    ],
    links: [{ rel: "canonical", href: "/love" }],
  }),
});

const sections = [
  { t: "Soulmate", d: "Awaken Venus and the 7th house to draw in the one your heart already remembers. Rose attar + moonstone.", p: "Venus Bloom" },
  { t: "Twin Flame", d: "For the karmic mirror. A ritual for surrender, forgiveness and re-union under Rahu-Ketu axis.", p: "Pluto Depth" },
  { t: "Marriage", d: "Dissolve Manglik and 7th-lord afflictions. Bless the wedding thread with attar of union.", p: "Venus Bloom" },
  { t: "Compatibility", d: "Read the synastry between two charts — planetary friendship, dosha match, karmic weight.", p: "Personal Reading" },
  { t: "Breakup Healing", d: "The Moon-Chandra ritual for the broken heart. Cool the mind, exit the loop, return to yourself.", p: "Lunar Veil" },
  { t: "Self Love", d: "The foundation of all love. Anoint the heart with rose. Speak the Sri Sukta. Rise.", p: "Venus Bloom" },
  { t: "Attraction Remedies", d: "Ancient akarshan yog perfumes for magnetism — worn with intention, not manipulation.", p: "Venus Bloom" },
];

function LovePage() {
  return (
    <div>
      <PageHero eyebrow="Venus & The Heart" title="Love & Relationships" subtitle="From soulmate attraction to marital harmony to healing after heartbreak — every kind of love has a scent and a scripture." />
      <Section>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {sections.map((s, i) => (
            <motion.div key={s.t} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.05 }} className="glass-strong rounded-sm p-8">
              <span className="font-serif text-3xl gold-text">❤</span>
              <h3 className="mt-4 font-serif text-2xl">{s.t}</h3>
              <p className="mt-3 text-sm text-[var(--muted-foreground)] leading-relaxed">{s.d}</p>
              <div className="mt-6 border-t border-[var(--gold)]/15 pt-4">
                <div className="text-[10px] uppercase tracking-[0.3em] text-[var(--gold)]">Perfume</div>
                <div className="mt-1 italic">{s.p}</div>
              </div>
            </motion.div>
          ))}
        </div>
        <div className="mt-14 text-center"><Link to="/book-consultation" className="btn-gold">Book Love Consultation</Link></div>
      </Section>
    </div>
  );
}