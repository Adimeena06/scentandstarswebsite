import { createFileRoute } from "@tanstack/react-router";
import { products } from "@/data";
import { useState } from "react";
import { motion } from "framer-motion";
import { PageHero } from "@/components/site/PageHero";
import { Section } from "@/components/site/Section";

export const Route = createFileRoute("/shop")({
  component: ShopPage,
  head: () => ({
    meta: [
      { title: "Shop Luxury Attars — Scent & Stars Boutique" },
      { name: "description", content: "Browse the full Scent & Stars collection — signature attars for love, career, wealth, health, protection and luxury gifting." },
      { property: "og:title", content: "Shop — Scent & Stars" },
      { property: "og:url", content: "/shop" },
    ],
    links: [{ rel: "canonical", href: "/shop" }],
  }),
});

const categories = ["All", "Love", "Career", "Wealth", "Health", "Protection","Spritual series", "Luxury Collection", "Gift Sets"];

function ShopPage() {
  const [cat, setCat] = useState("All");
  const list =
  cat === "All"
    ? products
    : products.filter((p) =>
        p.category
          ? p.category.includes(cat)
          : p.category === cat
      );
  return (
    <div>
      <PageHero
  title="Shop"
  subtitle="Discover handcrafted astrological perfumes made for your destiny."
/>

<Section>
        <div className="mb-12 flex flex-wrap gap-3 justify-center">
          {categories.map((c) => (
            <button key={c} onClick={() => setCat(c)} className={`px-5 py-2 text-[10px] uppercase tracking-[0.25em] transition rounded-sm border ${cat === c ? "bg-[var(--gold)] text-[var(--midnight-deep)] border-[var(--gold)]" : "border-[var(--gold)]/30 text-[var(--foreground)]/80 hover:border-[var(--gold)]"}`}>{c}</button>
          ))}
        </div>
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((p, i) => (
            <motion.div key={p.slug} layout initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: i * 0.05 }} className="glass-strong group rounded-sm overflow-hidden">
              <div className="relative aspect-[4/5] flex items-center justify-center overflow-hidden bg-[var(--midnight-deep)]">
                <div className="absolute inset-0 [background:radial-gradient(circle_at_center,oklch(0.82_0.14_85/0.25),transparent_65%)]" />
                <div className="relative flex flex-col items-center justify-center">
                  <div className="relative aspect-[4/5] overflow-hidden bg-[var(--midnight-deep)]">

  <img
    src={p.image}
    alt={p.name}
    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
  />

  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />

  <span className="absolute top-4 left-4 text-[10px] uppercase tracking-[0.3em] text-[var(--gold)] glass px-3 py-1">
    {p.category}
  </span>

</div>
                </div>
                <span className="absolute top-4 left-4 text-[10px] uppercase tracking-[0.3em] text-[var(--gold)] glass px-3 py-1">{p.category}</span>
              </div>
              <div className="p-6">
                <h3 className="font-serif text-2xl">{p.name}</h3>
                <p className="mt-1 text-sm italic text-[var(--muted-foreground)]">{p.tagline}</p>
                <ul className="mt-4 space-y-1">
                  {p.benefits.map((b) => (<li key={b} className="text-xs text-[var(--foreground)]/80 flex gap-2"><span className="mt-1.5 h-1 w-1 rounded-full bg-[var(--gold)] flex-none" /> {b}</li>))}
                </ul>
                <div className="mt-6 flex flex-wrap gap-2">
                  {p.notes.slice(0, 4).map((n) => (<span key={n} className="text-[10px] uppercase tracking-[0.15em] border border-[var(--gold)]/25 px-2 py-1">{n}</span>))}
                </div>
                <div className="mt-6 flex items-center justify-between border-t border-[var(--gold)]/15 pt-4">
                  <span className="font-serif text-2xl gold-text">{p.price}</span>
                  <a href={`https://wa.me/917668952567?text=${encodeURIComponent("Hi Scent & Stars, I'd like to order " + p.name + " (" + p.tagline + ") — " + p.price)}`} target="_blank" rel="noreferrer" className="text-xs uppercase tracking-[0.2em] text-[var(--gold-soft)] hover:text-[var(--gold)]">Order on WhatsApp →</a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
        </Section>
  
    </div>
  );
}