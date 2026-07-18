  import { createFileRoute, Link } from "@tanstack/react-router";
  import { StarField } from "@/components/site/StarField";
  import { Section } from "@/components/site/Section";
  import { remedies, testimonials, blogPosts, products } from "@/data";
  import { zodiacSigns } from "@/data/zodiac";
  import { mulanks } from "@/data/numerology";
  import logo from "@/assets/logo.jpg";
  import perfumeTrio from "@/assets/perfume-trio.jpg";
  import zodiacWheel from "@/assets/zodiac-wheel.jpg";
  import { motion } from "framer-motion";
  import { Sparkles, ArrowRight, Star, Moon, Gem, Flame } from "lucide-react";

  export const Route = createFileRoute("/")({
    component: Home,
    head: () => ({
      meta: [
        { title: "Scent & Stars — Luxury Astrological Perfumes Crafted From Your Destiny" },
        { name: "description", content: "Personalized oil-based luxury perfumes handcrafted as astrological remedies from your birth chart, zodiac, numerology and chakras. Handcrafted in India." },
        { property: "og:title", content: "Scent & Stars — Luxury Astrological Perfumes" },
        { property: "og:description", content: "Personalized oil-based luxury perfumes crafted from your destiny." },
        { property: "og:url", content: "/" },
        { property: "og:type", content: "website" },
      ],
    }),
  });

  function Home() {
    const featured = products.slice(0, 3);
    return (
      <div>
        {/* HERO */}
        <section className="relative overflow-hidden min-h-[92vh] flex items-center">
          <StarField density={120} />
          <div className="absolute inset-0 -z-10 opacity-30 [background:radial-gradient(circle_at_70%_40%,oklch(0.30_0.10_265/0.6),transparent_55%)]" />
          <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-5 py-20 lg:grid-cols-2 lg:gap-16 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1 }}
            >
              <p className="flex items-center gap-2 text-[10px] uppercase tracking-[0.5em] text-[var(--gold)]">
                <Sparkles className="h-3 w-3" /> Luxury · Astrology · Fragrance
              </p>
              <h1 className="mt-6 font-serif text-5xl md:text-6xl lg:text-7xl leading-[1.02]">
                <span className="text-[var(--foreground)]">Luxury Fragrance </span>
                <span className="gold-text italic">Crafted</span>
                <span className="text-[var(--foreground)]"> From Your </span>
                <span className="gold-text italic">Destiny.</span>
              </h1>
              <p className="mt-8 max-w-xl text-base md:text-lg text-[var(--muted-foreground)] leading-relaxed">
                Personalized astrological perfumes designed from your birth chart, zodiac and numerology — 100% oil-based, handcrafted as remedies to balance planetary energies and awaken your highest self.
              </p>
              <div className="mt-10 flex flex-wrap gap-4">
                <Link to="/find-my-remedy" className="btn-gold">
                  Discover My Remedy <ArrowRight className="h-3.5 w-3.5" />
                </Link>
                <Link to="/book-consultation" className="btn-outline-gold">Book Consultation</Link>
              </div>
              <div className="mt-14 grid grid-cols-3 gap-6 max-w-md">
                {[
                  { k: "12", l: "Zodiac Signs" },
                  { k: "9", l: "Planetary Remedies" },
                  { k: "100%", l: "Oil-Based" },
                ].map((s) => (
                  <div key={s.l}>
                    <div className="font-serif text-3xl gold-text">{s.k}</div>
                    <div className="mt-1 text-[10px] uppercase tracking-[0.2em] text-[var(--muted-foreground)]">{s.l}</div>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1.2, delay: 0.2 }}
              className="relative flex items-center justify-center"
            >
              <div className="absolute inset-0 -z-10 rounded-full opacity-70 blur-3xl [background:radial-gradient(circle,oklch(0.82_0.14_85/0.35),transparent_60%)]" />
              <div className="absolute inset-10 -z-10 rounded-full border border-[var(--gold)]/20 animate-rotate-slow" />
              <div className="absolute inset-20 -z-10 rounded-full border border-[var(--gold)]/10 animate-rotate-slow" style={{ animationDirection: "reverse" }} />
              <img
                
                    src={logo}
                     alt="Logo"
                     className="relative w-full max-w-[420px] object-contain animate-float-slow"

              />
            </motion.div>
          </div>
        </section>

        {/* FEATURED PERFUMES */}
        <Section eyebrow="The Collection" title="Featured Perfumes" subtitle="Signature attars aligned to the nine luminaries. Each is a remedy in a bottle.">
          <div className="grid gap-8 md:grid-cols-3">
            {featured.map((p, i) => (
              <motion.div
                key={p.slug}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, delay: i * 0.15 }}
                className="glass-strong group relative overflow-hidden rounded-sm p-8 hover:border-[var(--gold)] transition"
              >
                <div className="absolute -top-24 -right-24 h-64 w-64 rounded-full opacity-0 group-hover:opacity-100 transition duration-700 blur-3xl [background:radial-gradient(circle,oklch(0.82_0.14_85/0.4),transparent_70%)]" />
                <div className="relative">
                  <div className="text-[10px] uppercase tracking-[0.3em] text-[var(--gold)]">{p.category}</div>
                  <h3 className="mt-4 font-serif text-3xl">{p.name}</h3>
                  <p className="mt-2 text-sm italic text-[var(--muted-foreground)]">{p.tagline}</p>
                  <div className="mt-6 flex flex-wrap gap-2">
                    {p.notes.map((n) => (
                      <span key={n} className="text-[10px] uppercase tracking-[0.15em] border border-[var(--gold)]/25 px-2 py-1 text-[var(--foreground)]/80">{n}</span>
                    ))}
                  </div>
                  <div className="mt-8 flex items-center justify-between border-t border-[var(--gold)]/15 pt-6">
                    <span className="font-serif text-2xl gold-text">{p.price}</span>
                    <Link to="/shop" className="text-xs uppercase tracking-[0.2em] text-[var(--gold-soft)] hover:text-[var(--gold)]">Discover →</Link>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
          <div className="mt-14 text-center">
            <Link to="/shop" className="btn-outline-gold">View Full Collection</Link>
          </div>
        </Section>

        {/* HOW IT WORKS */}
        <Section eyebrow="The Ritual" title="How It Works" subtitle="A four-step passage from your birth star to your signature scent.">
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {[
              { n: "01", icon: <Star className="h-6 w-6" />, t: "Share Your Chart", d: "Your birth date, time and place — the coordinates of your soul." },
              { n: "02", icon: <Moon className="h-6 w-6" />, t: "Astrological Reading", d: "We decode your planets, dashas, numerology and chakras." },
              { n: "03", icon: <Gem className="h-6 w-6" />, t: "Custom Remedy", d: "A perfume, mantra and ritual are drawn from your personal cosmos." },
              { n: "04", icon: <Flame className="h-6 w-6" />, t: "Handcrafted & Sent", d: "100% oil-based, blended by hand, delivered in a velvet case." },
            ].map((s, i) => (
              <motion.div
                key={s.n}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                className="relative rounded-sm border border-[var(--gold)]/15 bg-[var(--card)]/30 backdrop-blur p-8"
              >
                <div className="flex items-center justify-between">
                  <span className="font-serif text-3xl gold-text">{s.n}</span>
                  <span className="text-[var(--gold)]">{s.icon}</span>
                </div>
                <h3 className="mt-6 font-serif text-2xl">{s.t}</h3>
                <p className="mt-3 text-sm text-[var(--muted-foreground)] leading-relaxed">{s.d}</p>
              </motion.div>
            ))}
          </div>
        </Section>

        {/* WHY US */}
        <section className="relative py-24 lg:py-32">
          <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-16 px-5 lg:grid-cols-2 lg:px-8">
            <motion.img
              src={perfumeTrio}
              alt="Trio of luxury astrological perfume bottles"
              width={1400}
              height={900}
              loading="lazy"
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.9 }}
              className="rounded-sm shadow-[var(--shadow-luxe)]"
            />
            <div>
              <p className="text-[10px] uppercase tracking-[0.5em] text-[var(--gold)]">Why Scent & Stars</p>
              <h2 className="mt-5 font-serif text-4xl md:text-5xl leading-[1.05]">Not a perfume brand. <span className="gold-text italic">A remedy house.</span></h2>
              <div className="mt-8 space-y-6">
                {[
                  { t: "Personalised by a Vedic astrologer", d: "Each blend is prescribed from your kundli, dasha and numerology — not generic zodiac guesses." },
                  { t: "100% oil-based attars", d: "Non-alcoholic, long-lasting on skin, safe for daily rituals and puja." },
                  { t: "Handcrafted in India", d: "Blended by hand in small batches with rare oils, gemstone essence and mantra intention." },
                  { t: "Luxury, unmistakably", d: "Crystal bottles. Velvet cases. Gold seals. Ready to gift and to keep forever." },
                ].map((f) => (
                  <div key={f.t} className="flex gap-4">
                    <span className="mt-1.5 h-1.5 w-1.5 flex-none rounded-full bg-[var(--gold)] shadow-[0_0_10px_var(--gold)]" />
                    <div>
                      <h4 className="font-serif text-xl text-[var(--foreground)]">{f.t}</h4>
                      <p className="mt-1 text-sm text-[var(--muted-foreground)]">{f.d}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ZODIAC PREVIEW */}
        <Section eyebrow="The Zodiac" title="Written in the Stars" subtitle="Twelve signs. Twelve destinies. Twelve fragrances. Find yours in one place.">
          <div className="grid grid-cols-3 gap-3 md:grid-cols-4 lg:grid-cols-6">
            {zodiacSigns.map((z, i) => (
              <motion.div
                key={z.name}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.04 }}
                className="glass aspect-square flex flex-col items-center justify-center rounded-sm hover:border-[var(--gold)] transition"
              >
                <span className="font-serif text-4xl gold-text">{z.glyph}</span>
                <span className="mt-2 text-xs uppercase tracking-[0.15em] text-[var(--foreground)]/80">{z.name}</span>
              </motion.div>
            ))}
          </div>
          <div className="mt-12 text-center">
            <Link to="/zodiac-guide" className="btn-gold">Explore Your Sign <ArrowRight className="h-3.5 w-3.5" /></Link>
          </div>
        </Section>

        {/* NUMEROLOGY PREVIEW */}
        <section className="relative py-24 lg:py-32 border-y border-[var(--gold)]/10 bg-[var(--midnight-deep)]/40 backdrop-blur">
          <div className="mx-auto max-w-7xl px-5 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <p className="text-[10px] uppercase tracking-[0.5em] text-[var(--gold)]">Numerology</p>
              <h2 className="mt-5 font-serif text-4xl md:text-5xl leading-[1.05]">Your <span className="gold-text italic">Mulank</span> holds a secret.</h2>
              <p className="mt-6 text-[var(--muted-foreground)] leading-relaxed">
                The single-digit root of your birth date reveals your planetary ruler, your karmic pattern, your soul contract. Every Mulank has its own perfume, gemstone and ritual.
              </p>
              <Link to="/numerology" className="btn-outline-gold mt-8 inline-flex">Read the Numerology Guide</Link>
            </div>
            <div className="grid grid-cols-3 gap-4">
              {mulanks.map((m) => (
                <div key={m.number} className="glass aspect-square rounded-sm flex flex-col items-center justify-center">
                  <div className="font-serif text-4xl gold-text">{m.number}</div>
                  <div className="mt-2 text-[10px] uppercase tracking-[0.15em] text-[var(--muted-foreground)]">{m.planet}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* TESTIMONIALS */}
        <Section eyebrow="Whispered by our clients" title="Blessings, sent back" subtitle="Real notes from those who found the perfume that changed something invisible in their life.">
          <div className="grid gap-8 md:grid-cols-2">
            {testimonials.map((t, i) => (
              <motion.blockquote
                key={t.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, delay: i * 0.1 }}
                className="glass-strong relative p-10 rounded-sm"
              >
                <span className="absolute -top-6 left-8 font-serif text-7xl gold-text opacity-70">“</span>
                <p className="font-serif text-xl italic leading-relaxed text-[var(--foreground)]/90">{t.text}</p>
                <footer className="mt-6 flex items-center gap-3">
                  <span className="h-8 w-8 rounded-full bg-[var(--gradient-gold)] [background:var(--gradient-gold)]" />
                  <div>
                    <div className="text-sm font-medium text-[var(--gold-soft)]">{t.name}</div>
                    <div className="text-[10px] uppercase tracking-[0.25em] text-[var(--muted-foreground)]">{t.location}</div>
                  </div>
                </footer>
              </motion.blockquote>
            ))}
          </div>
        </Section>

        {/* BLOG PREVIEW */}
        <Section eyebrow="The Journal" title="Wisdom from the Stars">
          <div className="grid gap-8 md:grid-cols-3">
            {blogPosts.slice(0, 3).map((b) => (
              <Link key={b.slug} to="/blog" className="group glass rounded-sm overflow-hidden">
                <div className="aspect-[4/3] relative">
                  <div className="absolute inset-0 [background:var(--gradient-cosmos)]" />
                  <img src={zodiacWheel} alt="" width={1200} height={1200} loading="lazy" className="absolute inset-0 h-full w-full object-cover opacity-40 group-hover:opacity-60 transition" />
                  <span className="absolute top-4 left-4 text-[10px] uppercase tracking-[0.3em] text-[var(--gold)] glass px-3 py-1">{b.category}</span>
                </div>
                <div className="p-6">
                  <h3 className="font-serif text-xl leading-snug text-[var(--foreground)] group-hover:text-[var(--gold)] transition">{b.title}</h3>
                  <p className="mt-3 text-sm text-[var(--muted-foreground)] leading-relaxed line-clamp-3">{b.excerpt}</p>
                  <span className="mt-5 inline-flex text-[10px] uppercase tracking-[0.25em] text-[var(--muted-foreground)]">{b.date}</span>
                </div>
              </Link>
            ))}
          </div>
        </Section>

        {/* FINAL CTA */}
        <section className="relative py-32 overflow-hidden">
          <StarField density={60} />
          <div className="relative mx-auto max-w-4xl px-5 text-center">
            <p className="text-[10px] uppercase tracking-[0.5em] text-[var(--gold)]">Your fragrance awaits</p>
            <h2 className="mt-6 font-serif text-4xl md:text-6xl leading-[1.05]">
              <span className="gold-text italic">Discover the scent</span><br /><span>the universe chose for you.</span>
            </h2>
            <div className="mt-10 flex flex-wrap justify-center gap-4">
              <Link to="/find-my-remedy" className="btn-gold">Find My Perfect Remedy</Link>
              <Link to="/book-consultation" className="btn-outline-gold">Book Consultation</Link>
            </div>
          </div>
        </section>
      </div>
    );
  }
