import { createFileRoute } from "@tanstack/react-router";
import { PageHero, Section } from "@/components/site/Section";
import { useState } from "react";
import { MessageCircle, Check } from "lucide-react";

export const Route = createFileRoute("/book-consultation")({
  component: BookPage,
  head: () => ({
    meta: [
      { title: "Book Consultation — Scent & Stars Vedic Astrologer" },
      { name: "description", content: "Book a personal Vedic astrology consultation. Share your birth details and receive your custom remedy and perfume prescription." },
      { property: "og:title", content: "Book Consultation — Scent & Stars" },
      { property: "og:url", content: "/book-consultation" },
    ],
    links: [{ rel: "canonical", href: "/book-consultation" }],
  }),
});

const WHATSAPP = "917668952567";

function BookPage() {
  const [sent, setSent] = useState(false);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const fields = ["name", "phone", "email", "dob", "birthTime", "birthPlace", "concern", "date", "time"] as const;
    const values = Object.fromEntries(fields.map((k) => [k, (f.get(k) as string) ?? ""]));
    const msg = [
      "*✦ SCENT & STARS — Consultation Request ✦*",
      "",
      `*Name:* ${values.name}`,
      `*Phone:* ${values.phone}`,
      `*Email:* ${values.email}`,
      `*Date of Birth:* ${values.dob}`,
      `*Time of Birth:* ${values.birthTime}`,
      `*Place of Birth:* ${values.birthPlace}`,
      `*Current Concern:* ${values.concern}`,
      `*Preferred Date:* ${values.date}`,
      `*Preferred Time:* ${values.time}`,
      "",
      "Please guide me with my personal remedy 🙏",
    ].join("\n");
    const url = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(msg)}`;
    window.open(url, "_blank");
    setSent(true);
  }

  return (
    <div>
      <PageHero eyebrow="Consult" title="Book a Personal Reading" subtitle="Share your birth details. On submit, your inquiry is sent to us on WhatsApp — pre-formatted and ready. We reply within 24 hours with your remedy prescription." />
      <Section>
        <div className="grid gap-12 lg:grid-cols-[1fr_1.2fr] max-w-5xl mx-auto">
          <aside className="glass-strong rounded-sm p-8 h-fit">
            <h3 className="font-serif text-2xl gold-text">What You Get</h3>
            <ul className="mt-6 space-y-4 text-sm text-[var(--foreground)]/85">
              {["Kundli reading with dasha analysis", "Personal planetary remedy prescription", "Chakra + numerology insights", "Custom perfume recommendation", "Mantra, gemstone & ritual guidance", "24-hour response on WhatsApp"].map((x) => (
                <li key={x} className="flex gap-3"><Check className="h-4 w-4 mt-0.5 text-[var(--gold)] flex-none" />{x}</li>
              ))}
            </ul>
            <div className="mt-8 border-t border-[var(--gold)]/15 pt-6">
              <div className="text-[10px] uppercase tracking-[0.3em] text-[var(--gold)]">Direct WhatsApp</div>
              <a href={`https://wa.me/${WHATSAPP}`} className="mt-2 flex items-center gap-2 text-[var(--gold-soft)] hover:text-[var(--gold)]"><MessageCircle className="h-4 w-4" /> +91 76689 52567</a>
            </div>
          </aside>

          <form onSubmit={handleSubmit} className="glass-strong rounded-sm p-8 space-y-5">
            <Row>
              <Field label="Full Name" name="name" required />
              <Field label="Phone" name="phone" type="tel" required />
            </Row>
            <Field label="Email" name="email" type="email" required />
            <Row>
              <Field label="Date of Birth" name="dob" type="date" required />
              <Field label="Time of Birth" name="birthTime" type="time" required />
            </Row>
            <Field label="Place of Birth" name="birthPlace" placeholder="City, Country" required />
            <div>
              <Label>Current Concerns / What You Seek</Label>
              <textarea name="concern" required rows={4} className="mt-2 w-full bg-transparent border border-[var(--gold)]/30 focus:border-[var(--gold)] outline-none px-4 py-3 text-sm rounded-sm" />
            </div>
            <Row>
              <Field label="Preferred Date" name="date" type="date" />
              <Field label="Preferred Time" name="time" type="time" />
            </Row>
            <div>
              <Label>Upload Kundli (optional)</Label>
              <input name="kundli" type="file" accept="image/*,.pdf" className="mt-2 w-full text-xs text-[var(--muted-foreground)] file:mr-4 file:py-2 file:px-4 file:rounded-sm file:border-0 file:bg-[var(--gold)]/20 file:text-[var(--gold-soft)]" />
              <p className="mt-1 text-[10px] text-[var(--muted-foreground)]">Please attach it to WhatsApp after the message opens — this uploader is for your reference.</p>
            </div>
            <button type="submit" className="btn-gold w-full"><MessageCircle className="h-4 w-4" /> Send via WhatsApp</button>
            {sent && (
              <div className="mt-4 flex items-start gap-3 p-4 rounded-sm border border-[var(--gold)]/40 bg-[var(--gold)]/10 text-sm">
                <Check className="h-5 w-5 text-[var(--gold)] flex-none mt-0.5" />
                <div><strong className="text-[var(--gold-soft)]">Consultation request sent.</strong> WhatsApp opened in a new tab with your details pre-filled. Please tap send there — we'll reply within 24 hours.</div>
              </div>
            )}
          </form>
        </div>
      </Section>
    </div>
  );
}

function Row({ children }: { children: React.ReactNode }) {
  return <div className="grid gap-5 md:grid-cols-2">{children}</div>;
}
function Label({ children }: { children: React.ReactNode }) {
  return <label className="text-[10px] uppercase tracking-[0.3em] text-[var(--gold)]">{children}</label>;
}
function Field({ label, name, type = "text", required, placeholder }: { label: string; name: string; type?: string; required?: boolean; placeholder?: string }) {
  return (
    <div>
      <Label>{label}</Label>
      <input name={name} type={type} required={required} placeholder={placeholder} className="mt-2 w-full bg-transparent border border-[var(--gold)]/30 focus:border-[var(--gold)] outline-none px-4 py-3 text-sm rounded-sm" />
    </div>
  );
}