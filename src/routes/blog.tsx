import { createFileRoute } from "@tanstack/react-router";
import { Section } from "@/components/site/Section";
import { PageHero } from "@/components/site/PageHero";
import { blogPosts } from "@/data";
import { useState } from "react";
import zodiacWheel from "@/assets/zodiac-wheel.jpg";

export const Route = createFileRoute("/blog")({
  component: BlogPage,
  head: () => ({
    meta: [
      { title: "The Journal — Astrology, Numerology & Perfume | Scent & Stars" },
      { name: "description", content: "Essays on Vedic astrology, numerology, chakras, gemstones, perfume rituals, manifestation and Vastu." },
      { property: "og:title", content: "Journal — Scent & Stars" },
      { property: "og:url", content: "/blog" },
    ],
    links: [{ rel: "canonical", href: "/blog" }],
  }),
});

const categories = ["All", "Astrology", "Zodiac", "Numerology", "Chakra", "Gemstones", "Perfume", "Manifestation", "Vastu", "Love", "Career"];

function BlogPage() {
  const [cat, setCat] = useState("All");
  const posts = cat === "All" ? blogPosts : blogPosts.filter((b) => b.category === cat);
  return (
    <div>
       <PageHero
                 title="Journal"
                         subtitle="Read articles about astrology, fragrance and spiritual remedies."
                          />
      <Section>
        <div className="mb-12 flex flex-wrap gap-3 justify-center">
          {categories.map((c) => (
            <button key={c} onClick={() => setCat(c)} className={`px-4 py-2 text-[10px] uppercase tracking-[0.25em] transition rounded-sm border ${cat === c ? "bg-[var(--gold)] text-[var(--midnight-deep)] border-[var(--gold)]" : "border-[var(--gold)]/30 text-[var(--foreground)]/80 hover:border-[var(--gold)]"}`}>{c}</button>
          ))}
        </div>
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {posts.map((b) => (
            <article key={b.slug} className="glass-strong group rounded-sm overflow-hidden">
              <div className="relative aspect-[4/3]">
                <div className="absolute inset-0 [background:var(--gradient-cosmos)]" />
                <img src={zodiacWheel} alt="" width={1200} height={1200} loading="lazy" className="absolute inset-0 h-full w-full object-cover opacity-40 group-hover:opacity-70 transition duration-700" />
                <span className="absolute top-4 left-4 text-[10px] uppercase tracking-[0.3em] text-[var(--gold)] glass px-3 py-1">{b.category}</span>
              </div>
              <div className="p-6">
                <p className="text-[10px] uppercase tracking-[0.25em] text-[var(--muted-foreground)]">{b.date}</p>
                <h3 className="mt-3 font-serif text-xl leading-snug group-hover:text-[var(--gold)] transition">{b.title}</h3>
                <p className="mt-3 text-sm text-[var(--muted-foreground)] leading-relaxed line-clamp-3">{b.excerpt}</p>
                <span className="mt-5 inline-flex text-xs uppercase tracking-[0.2em] text-[var(--gold-soft)]">Read Soon →</span>
              </div>
            </article>
          ))}
        </div>
      </Section>
    </div>
  );
}