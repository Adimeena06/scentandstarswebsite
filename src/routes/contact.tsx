import { createFileRoute } from "@tanstack/react-router";
import { Section } from "@/components/site/Section";
import { PageHero } from "@/components/site/PageHero";
import { MessageCircle, Instagram, Facebook, Youtube, Mail, MapPin, Phone } from "lucide-react";
import { useState } from "react";

export const Route = createFileRoute("/contact")({
  component: ContactPage,
  head: () => ({
    meta: [
      { title: "Contact — Scent & Stars" },
      { name: "description", content: "Reach Scent & Stars for orders, consultations, gifting and wholesale. WhatsApp, Instagram, Facebook, YouTube." },
      { property: "og:title", content: "Contact — Scent & Stars" },
      { property: "og:url", content: "/contact" },
    ],
    links: [{ rel: "canonical", href: "/contact" }],
  }),
});

const WHATSAPP = "917668952567";

function ContactPage() {
  const [sent, setSent] = useState(false);
  function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const msg = [
      "*✦ SCENT & STARS — Enquiry ✦*",
      "",
      `*Name:* ${f.get("name")}`,
      `*Email:* ${f.get("email")}`,
      `*Phone:* ${f.get("phone")}`,
      "",
      `${f.get("message")}`,
    ].join("\n");
    window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(msg)}`, "_blank");
    setSent(true);
  }
  return (
    <div>
     <PageHero
  title="Contact Us"
  subtitle="We're here to help you find your perfect scent."
/>
      <Section>
        <div className="grid gap-10 lg:grid-cols-[1fr_1.2fr]">
          <aside className="space-y-8">
            <div className="glass-strong rounded-sm p-8">
              <h3 className="font-serif text-2xl gold-text">Speak With Us</h3>
              <ul className="mt-6 space-y-4 text-sm">
                <li className="flex items-start gap-3"><MessageCircle className="h-4 w-4 mt-0.5 text-[var(--gold)] flex-none" /><a href={`https://wa.me/${WHATSAPP}`} className="hover:text-[var(--gold)]">WhatsApp · +91 76689 52567</a></li>
                <li className="flex items-start gap-3"><Phone className="h-4 w-4 mt-0.5 text-[var(--gold)] flex-none" /><a href="tel:+917668952567" className="hover:text-[var(--gold)]">+91 76689 52567</a></li>
                <li className="flex items-start gap-3"><Mail className="h-4 w-4 mt-0.5 text-[var(--gold)] flex-none" /><a href="mailto:hello@scentandstars.in" className="hover:text-[var(--gold)]">hello@scentandstars.in</a></li>
                <li className="flex items-start gap-3"><MapPin className="h-4 w-4 mt-0.5 text-[var(--gold)] flex-none" /><span className="text-[var(--foreground)]/85">Handcrafted in India · Shipped worldwide</span></li>
              </ul>
              <div className="mt-8 flex gap-3">
                <a href="https://instagram.com" target="_blank" rel="noreferrer" className="h-10 w-10 flex items-center justify-center rounded-full border border-[var(--gold)]/40 text-[var(--gold-soft)] hover:text-[var(--gold)]"><Instagram className="h-4 w-4" /></a>
                <a href="https://facebook.com" target="_blank" rel="noreferrer" className="h-10 w-10 flex items-center justify-center rounded-full border border-[var(--gold)]/40 text-[var(--gold-soft)] hover:text-[var(--gold)]"><Facebook className="h-4 w-4" /></a>
                <a href="https://youtube.com" target="_blank" rel="noreferrer" className="h-10 w-10 flex items-center justify-center rounded-full border border-[var(--gold)]/40 text-[var(--gold-soft)] hover:text-[var(--gold)]"><Youtube className="h-4 w-4" /></a>
              </div>
            </div>
            <div className="glass rounded-sm overflow-hidden">
              <iframe title="Location" src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d448077.0!2d77.06!3d28.61!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390cfd5b347eb62d%3A0x37205b715389640!2sDelhi!5e0!3m2!1sen!2sin!4v1700000000000" width="100%" height="260" style={{ border: 0, filter: "invert(0.9) hue-rotate(180deg) saturate(0.4)" }} loading="lazy" />
            </div>
          </aside>
          <form onSubmit={submit} className="glass-strong rounded-sm p-8 space-y-5">
            <h3 className="font-serif text-2xl gold-text">Send a Message</h3>
            <div className="grid gap-5 md:grid-cols-2">
              <F label="Name" name="name" required />
              <F label="Phone" name="phone" type="tel" />
            </div>
            <F label="Email" name="email" type="email" required />
            <div>
              <label className="text-[10px] uppercase tracking-[0.3em] text-[var(--gold)]">Message</label>
              <textarea name="message" required rows={6} className="mt-2 w-full bg-transparent border border-[var(--gold)]/30 focus:border-[var(--gold)] outline-none px-4 py-3 text-sm rounded-sm" />
            </div>
            <button type="submit" className="btn-gold w-full"><MessageCircle className="h-4 w-4" /> Send via WhatsApp</button>
            {sent && <p className="text-sm text-[var(--gold-soft)]">Message ready in WhatsApp — please tap send there.</p>}
          </form>
        </div>
      </Section>
    </div>
  );
}
function F({ label, name, type = "text", required }: { label: string; name: string; type?: string; required?: boolean }) {
  return (
    <div>
      <label className="text-[10px] uppercase tracking-[0.3em] text-[var(--gold)]">{label}</label>
      <input name={name} type={type} required={required} className="mt-2 w-full bg-transparent border border-[var(--gold)]/30 focus:border-[var(--gold)] outline-none px-4 py-3 text-sm rounded-sm" />
    </div>
  );
}