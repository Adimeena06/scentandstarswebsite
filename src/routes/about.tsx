import { createFileRoute } from "@tanstack/react-router";
import { PageHero, Section } from "@/components/site/Section";
import { StarField } from "@/components/site/StarField";
import remedies from "@/assets/remedies-flatlay.jpg";

export const Route = createFileRoute("/about")({
  component: AboutPage,
  head: () => ({
    meta: [
      { title: "About Scent & Stars — Where Astrology Meets Luxury Fragrance" },
      { name: "description", content: "The story, philosophy and vision of Scent & Stars — a luxury remedy house crafting oil-based astrological perfumes in India." },
      { property: "og:title", content: "About — Scent & Stars" },
      { property: "og:description", content: "Where Vedic astrology meets luxury perfumery." },
      { property: "og:url", content: "/about" },
    ],
    links: [{ rel: "canonical", href: "/about" }],
  }),
});

function AboutPage() {
  return (
    <div>
      <div className="relative"><StarField density={60} /><PageHero eyebrow="Our Story" title="Written in the Stars, Blended by Hand" subtitle="Scent & Stars is not a perfume brand. It is a modern remedy house — where the ancient science of Jyotish meets the timeless luxury of attar." /></div>
      <Section>
        <div className="grid gap-16 lg:grid-cols-2 items-center">
          <img src={remedies} alt="Perfume with gemstones and moon phases" width={1400} height={900} loading="lazy" className="rounded-sm shadow-[var(--shadow-luxe)]" />
          <div className="space-y-8">
            {[
              { t: "Our Story", d: "Scent & Stars was born from a simple truth — that fragrance is the fastest language the soul understands. Founded by a Vedic astrologer and perfumer, the house crafts personal remedies for those who want their scent to mean something." },
              { t: "Brand Philosophy", d: "Every planet has a note. Every note has a purpose. We do not blend perfumes for how they smell alone — we blend them for what they awaken." },
              { t: "Why Oil Perfumes", d: "Alcohol evaporates. Oil remembers. Attars are the fragrance of saints, kings and lovers for a reason — they anchor intention to the skin for hours, without a chemical veil." },
              { t: "Astrology Meets Luxury", d: "Where Dior refines beauty, and where Jyotish reveals destiny — Scent & Stars stands between the two, offering perfumes that are as ornate as they are meaningful." },
            ].map((b) => (
              <div key={b.t}>
                <h3 className="font-serif text-2xl gold-text">{b.t}</h3>
                <p className="mt-2 text-[var(--muted-foreground)] leading-relaxed">{b.d}</p>
              </div>
            ))}
          </div>
        </div>
      </Section>
      <Section eyebrow="What we stand for" title="Mission & Vision">
        <div className="grid gap-8 md:grid-cols-2">
          {[
            { t: "Our Mission", d: "To bring the ancient wisdom of Vedic astrology into the daily ritual of every seeker — through perfumes that heal, protect and elevate." },
            { t: "Our Vision", d: "To become India's most trusted luxury spiritual fragrance house — where every bottle is a remedy, and every remedy is a work of art." },
          ].map((m) => (
            <div key={m.t} className="glass-strong rounded-sm p-10">
              <h3 className="font-serif text-3xl gold-text">{m.t}</h3>
              <p className="mt-4 text-[var(--muted-foreground)] leading-relaxed text-lg">{m.d}</p>
            </div>
          ))}
        </div>
      </Section>
    </div>
  );
}