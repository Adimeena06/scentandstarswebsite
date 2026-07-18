import { Link } from "@tanstack/react-router";
import { Instagram, Facebook, Youtube, MessageCircle, Star } from "lucide-react";

export function SiteFooter() {
  return (
    <footer className="relative mt-32 border-t border-[var(--gold)]/15 bg-[var(--midnight-deep)]/70 backdrop-blur">
      <div className="mx-auto max-w-7xl px-5 py-16 lg:px-8">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-full border border-[var(--gold)]/40">
                <Star className="h-5 w-5 text-[var(--gold)]" fill="currentColor" />
              </span>
              <span className="font-serif text-xl text-[var(--gold-soft)]">SCENT &amp; STARS</span>
            </div>
            <p className="mt-5 text-sm leading-relaxed text-[var(--muted-foreground)]">
              Luxury oil-based perfumes handcrafted as astrological remedies — attuned to your birth chart, zodiac, numerology and chakras.
            </p>
            <div className="mt-6 flex gap-4">
              <a href="https://wa.me/917668952567" target="_blank" rel="noreferrer" className="text-[var(--gold-soft)] hover:text-[var(--gold)] transition"><MessageCircle className="h-5 w-5" /></a>
              <a href="https://instagram/scentandstars" target="_blank" rel="noreferrer" className="text-[var(--gold-soft)] hover:text-[var(--gold)] transition"><Instagram className="h-5 w-5" /></a>
              <a href="https://facebook.scentandstars" target="_blank" rel="noreferrer" className="text-[var(--gold-soft)] hover:text-[var(--gold)] transition"><Facebook className="h-5 w-5" /></a>
              <a href="https://youtube/scentandstars" target="_blank" rel="noreferrer" className="text-[var(--gold-soft)] hover:text-[var(--gold)] transition"><Youtube className="h-5 w-5" /></a>
            </div>
          </div>

          <div>
            <h4 className="text-xs uppercase tracking-[0.25em] text-[var(--gold)]">Explore</h4>
            <ul className="mt-5 space-y-3 text-sm text-[var(--muted-foreground)]">
              <li><Link to="/about" className="hover:text-[var(--gold)]">About</Link></li>
              <li><Link to="/remedies" className="hover:text-[var(--gold)]">Remedies</Link></li>
              <li><Link to="/shop" className="hover:text-[var(--gold)]">Shop</Link></li>
              <li><Link to="/blog" className="hover:text-[var(--gold)]">Journal</Link></li>
              <li><Link to="/find-my-remedy" className="hover:text-[var(--gold)]">Find My Remedy</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs uppercase tracking-[0.25em] text-[var(--gold)]">Guides</h4>
            <ul className="mt-5 space-y-3 text-sm text-[var(--muted-foreground)]">
              <li><Link to="/zodiac-guide" className="hover:text-[var(--gold)]">Zodiac Guide</Link></li>
              <li><Link to="/numerology" className="hover:text-[var(--gold)]">Numerology</Link></li>
              <li><Link to="/planetary-remedies" className="hover:text-[var(--gold)]">Planetary Remedies</Link></li>
              <li><Link to="/chakra-healing" className="hover:text-[var(--gold)]">Chakra Healing</Link></li>
              <li><Link to="/gemstones" className="hover:text-[var(--gold)]">Gemstones</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs uppercase tracking-[0.25em] text-[var(--gold)]">Consult</h4>
            <ul className="mt-5 space-y-3 text-sm text-[var(--muted-foreground)]">
              <li><Link to="/book-consultation" className="hover:text-[var(--gold)]">Book Consultation</Link></li>
              <li><Link to="/love" className="hover:text-[var(--gold)]">Love &amp; Relationships</Link></li>
              <li><Link to="/career" className="hover:text-[var(--gold)]">Career &amp; Wealth</Link></li>
              <li><Link to="/yoga" className="hover:text-[var(--gold)]">Yoga &amp; Meditation</Link></li>
              <li><Link to="/contact" className="hover:text-[var(--gold)]">Contact</Link></li>
            </ul>
            <p className="mt-5 text-xs text-[var(--muted-foreground)]">
              WhatsApp: <a href="https://wa.me/917668952567" className="text-[var(--gold-soft)]">+91 76689 52567</a>
            </p>
          </div>
        </div>

        <div className="mt-14 pt-8 border-t border-[var(--gold)]/10 flex flex-col md:flex-row items-center justify-between gap-4 text-xs uppercase tracking-[0.2em] text-[var(--muted-foreground)]">
          <p>© {new Date().getFullYear()} Scent &amp; Stars · Crafted under the stars</p>
          <p className="text-[var(--gold-soft)]">Luxury · Astrology · Fragrance</p>
        </div>
      </div>
    </footer>
  );
}