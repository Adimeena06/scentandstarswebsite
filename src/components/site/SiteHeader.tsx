import { Link } from "@tanstack/react-router";
import { useState } from "react";
import logo from "@/assets/logo.jpg";
import { Menu, X } from "lucide-react";

const primary = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/remedies", label: "Remedies" },
  { to: "/zodiac-guide", label: "Zodiac" },
  { to: "/numerology", label: "Numerology" },
  { to: "/planetary-remedies", label: "Planets" },
  { to: "/chakra-healing", label: "Chakras" },
  { to: "/gemstones", label: "Gemstones" },
  { to: "/shop", label: "Shop" },
  { to: "/blog", label: "Journal" },
  { to: "/contact", label: "Contact" },
] as const;

const secondary = [
  { to: "/love", label: "Love & Relationships" },
  { to: "/career", label: "Career & Wealth" },
  { to: "/yoga", label: "Yoga & Meditation" },
  { to: "/find-my-remedy", label: "Find My Remedy" },
] as const;

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  return (
    <header className="fixed inset-x-0 top-0 z-50 glass-strong">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 lg:px-8">
        <Link to="/" className="group flex items-center gap-3" onClick={() => setOpen(false)}>
          <span className="relative flex h-10 w-10 items-center justify-center rounded-full border border-[var(--gold)]/40 bg-[var(--midnight-deep)]">
            <img
                         src={logo}
                       alt="Logo"
                           className="h-10 w-10 rounded-full object-contain"
                              />
          </span>
          <span className="flex flex-col leading-none">
            <span className="font-serif text-lg tracking-wider text-[var(--gold-soft)] group-hover:text-[var(--gold)] transition">
              Scent <span className="text-[var(--foreground)]/70">&amp;</span> Stars
            </span>
            <span className="mt-1 text-[9px] uppercase tracking-[0.35em] text-[var(--muted-foreground)]">
              Fragrance · Destiny
            </span>
          </span>
        </Link>

        <nav className="hidden xl:flex items-center gap-7">
          {primary.slice(1, 9).map((l) => (
            <Link
              key={l.to}
              to={l.to}
              className="text-xs uppercase tracking-[0.2em] text-[var(--foreground)]/75 hover:text-[var(--gold)] transition"
              activeProps={{ className: "!text-[var(--gold)]" }}
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="hidden xl:flex items-center gap-3">
          <Link to="/book-consultation" className="btn-outline-gold">Book Consult</Link>
          <Link to="/find-my-remedy" className="btn-gold">My Remedy</Link>
        </div>

        <button
          className="xl:hidden flex h-10 w-10 items-center justify-center rounded-full border border-[var(--gold)]/40 text-[var(--gold)]"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <div className="xl:hidden border-t border-[var(--gold)]/15 glass-strong">
          <div className="mx-auto max-w-7xl px-5 py-6 grid grid-cols-2 gap-x-6 gap-y-3">
            {[...primary, ...secondary].map((l) => (
              <Link
                key={l.to}
                to={l.to}
                onClick={() => setOpen(false)}
                className="text-sm uppercase tracking-[0.15em] text-[var(--foreground)]/80 hover:text-[var(--gold)] py-2"
                activeProps={{ className: "!text-[var(--gold)]" }}
              >
                {l.label}
              </Link>
            ))}
            <Link to="/book-consultation" onClick={() => setOpen(false)} className="btn-outline-gold col-span-2 mt-2">Book Consultation</Link>
            <Link to="/find-my-remedy" onClick={() => setOpen(false)} className="btn-gold col-span-2">Find My Remedy</Link>
          </div>
        </div>
      )}
    </header>
  );
}