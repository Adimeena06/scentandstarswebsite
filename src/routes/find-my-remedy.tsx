import { createFileRoute } from "@tanstack/react-router";
import { PageHero, Section } from "@/components/site/Section";
import { useState } from "react";
import { motion } from "framer-motion";
import { Sparkles, ArrowRight, MessageCircle } from "lucide-react";

export const Route = createFileRoute("/find-my-remedy")({
  component: FindRemedyPage,
  head: () => ({
    meta: [
      { title: "Find My Perfect Remedy — Personal Perfume Match | Scent & Stars" },
      { name: "description", content: "Answer a few questions and receive a personalized recommendation — the perfect Scent & Stars perfume, planetary remedy and chakra focus." },
      { property: "og:title", content: "Find My Remedy — Scent & Stars" },
      { property: "og:url", content: "/find-my-remedy" },
    ],
    links: [{ rel: "canonical", href: "/find-my-remedy" }],
  }),
});

const WHATSAPP = "917668952567";

type Focus = "Love" | "Career" | "Health" | "Wealth";

const recs: Record<Focus, { perfume: string; planet: string; chakra: string; consult: string; note: string }> = {
  Love: { perfume: "Venus Bloom — Rose Attar", planet: "Venus (Shukra) activation with rose & neroli", chakra: "Heart (Anahata)", consult: "Love & Relationships Reading", note: "Anoint the heart, wrists and behind the ears at sunset. Chant Om Shukraya Namah 21 times." },
  Career: { perfume: "Sun King — Amber Oud", planet: "Sun & Jupiter for authority and expansion", chakra: "Solar Plexus (Manipura) & Crown", consult: "Career & Confidence Reading", note: "Anoint the solar plexus at sunrise before important days. Chant Om Suryaya Namah 108 times." },
  Health: { perfume: "Sacred Sage — Green Attar", planet: "Moon & Mercury balancing for the mind-body axis", chakra: "Root, Sacral & Heart", consult: "Health & Balance Reading", note: "Anoint after morning yoga. Use during pranayama. Chant Om Chandraya Namah at moonrise." },
  Wealth: { perfume: "Jupiter Gold — Amber Wood", planet: "Jupiter (Guru) + Kubera activation for abundance", chakra: "Solar Plexus & Crown", consult: "Wealth & Career Reading", note: "Anoint the left palm on Thursdays. Keep a small vial in your wallet or safe." },
};

function FindRemedyPage() {
  const [step, setStep] = useState(0);
  const [data, setData] = useState({ name: "", dob: "", birthTime: "", birthPlace: "", focus: "" as Focus | "" });

  const canNext =
    step === 0 ? data.name.trim().length > 1 :
    step === 1 ? !!data.dob && !!data.birthTime && data.birthPlace.trim().length > 1 :
    step === 2 ? !!data.focus : true;

  return (
    <div>
      <PageHero eyebrow="AI-Guided Reading" title="Find My Perfect Remedy" subtitle="A short cosmic quiz. Answer four questions and receive your personal perfume, planet and chakra recommendation." />
      <Section>
        <div className="max-w-2xl mx-auto glass-strong rounded-sm p-8 md:p-12">
          {step < 3 && (
            <div className="flex items-center gap-2 mb-8">
              {[0, 1, 2].map((s) => (
                <span key={s} className={`h-[2px] flex-1 rounded-full transition ${s <= step ? "bg-[var(--gold)]" : "bg-[var(--gold)]/20"}`} />
              ))}
            </div>
          )}

          {step === 0 && (
            <StepWrap eyebrow="Step 1 · Introduction" title="What shall we call you?">
              <input placeholder="Your full name" value={data.name} onChange={(e) => setData({ ...data, name: e.target.value })} className="w-full bg-transparent border-b border-[var(--gold)]/40 focus:border-[var(--gold)] outline-none px-2 py-4 text-xl font-serif" />
            </StepWrap>
          )}
          {step === 1 && (
            <StepWrap eyebrow="Step 2 · Birth Coordinates" title="When and where did you arrive?">
              <div className="grid gap-5 md:grid-cols-2">
                <Input label="Date of Birth" type="date" value={data.dob} onChange={(v) => setData({ ...data, dob: v })} />
                <Input label="Time of Birth" type="time" value={data.birthTime} onChange={(v) => setData({ ...data, birthTime: v })} />
              </div>
              <Input label="Place of Birth" placeholder="City, Country" value={data.birthPlace} onChange={(v) => setData({ ...data, birthPlace: v })} />
            </StepWrap>
          )}
          {step === 2 && (
            <StepWrap eyebrow="Step 3 · Your Focus" title="Which area calls loudest right now?">
              <div className="grid gap-4 grid-cols-2">
                {(["Love", "Career", "Health", "Wealth"] as Focus[]).map((f) => (
                  <button key={f} onClick={() => setData({ ...data, focus: f })} className={`p-6 rounded-sm border transition ${data.focus === f ? "border-[var(--gold)] bg-[var(--gold)]/10" : "border-[var(--gold)]/30 hover:border-[var(--gold)]"}`}>
                    <div className="font-serif text-2xl gold-text">{f}</div>
                  </button>
                ))}
              </div>
            </StepWrap>
          )}
          {step === 3 && data.focus && (
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
              <p className="text-[10px] uppercase tracking-[0.4em] text-[var(--gold)] flex items-center gap-2"><Sparkles className="h-3 w-3" /> Your Reading</p>
              <h2 className="mt-4 font-serif text-4xl">Dear <span className="gold-text italic">{data.name}</span>,</h2>
              <p className="mt-4 text-[var(--foreground)]/85 leading-relaxed">Born on {data.dob} at {data.birthTime} in {data.birthPlace}, seeking harmony in <strong className="text-[var(--gold-soft)]">{data.focus}</strong> — the stars whisper this remedy:</p>
              <div className="mt-8 space-y-5">
                <ResultRow k="Recommended Perfume" v={recs[data.focus].perfume} />
                <ResultRow k="Planetary Remedy" v={recs[data.focus].planet} />
                <ResultRow k="Chakra Focus" v={recs[data.focus].chakra} />
                <ResultRow k="Consultation Type" v={recs[data.focus].consult} />
                <ResultRow k="Daily Ritual" v={recs[data.focus].note} />
              </div>
              <div className="mt-10 flex flex-wrap gap-3">
                <a
                  href={`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(`✦ Scent & Stars — Personal Remedy Request ✦\n\nName: ${data.name}\nDOB: ${data.dob} at ${data.birthTime}\nPlace: ${data.birthPlace}\nFocus: ${data.focus}\n\nRecommended: ${recs[data.focus].perfume}\n\nI'd like to order this and book a consultation. 🙏`)}`}
                  target="_blank" rel="noreferrer" className="btn-gold"
                ><MessageCircle className="h-4 w-4" /> Order + Book on WhatsApp</a>
                <button onClick={() => { setStep(0); setData({ name: "", dob: "", birthTime: "", birthPlace: "", focus: "" }); }} className="btn-outline-gold">Start Again</button>
              </div>
            </motion.div>
          )}

          {step < 3 && (
            <div className="mt-10 flex items-center justify-between">
              <button onClick={() => setStep((s) => Math.max(0, s - 1))} disabled={step === 0} className="text-xs uppercase tracking-[0.25em] text-[var(--muted-foreground)] disabled:opacity-30">← Back</button>
              <button onClick={() => setStep((s) => s + 1)} disabled={!canNext} className="btn-gold disabled:opacity-40 disabled:cursor-not-allowed">{step === 2 ? "Reveal My Remedy" : "Continue"} <ArrowRight className="h-3.5 w-3.5" /></button>
            </div>
          )}
        </div>
      </Section>
    </div>
  );
}

function StepWrap({ eyebrow, title, children }: { eyebrow: string; title: string; children: React.ReactNode }) {
  return (
    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }} className="space-y-6">
      <p className="text-[10px] uppercase tracking-[0.4em] text-[var(--gold)]">{eyebrow}</p>
      <h2 className="font-serif text-3xl md:text-4xl">{title}</h2>
      {children}
    </motion.div>
  );
}
function Input({ label, type = "text", value, onChange, placeholder }: { label: string; type?: string; value: string; onChange: (v: string) => void; placeholder?: string }) {
  return (
    <div>
      <label className="text-[10px] uppercase tracking-[0.3em] text-[var(--gold)]">{label}</label>
      <input type={type} placeholder={placeholder} value={value} onChange={(e) => onChange(e.target.value)} className="mt-2 w-full bg-transparent border border-[var(--gold)]/30 focus:border-[var(--gold)] outline-none px-4 py-3 text-sm rounded-sm" />
    </div>
  );
}
function ResultRow({ k, v }: { k: string; v: string }) {
  return (
    <div className="border-t border-[var(--gold)]/15 pt-4">
      <div className="text-[10px] uppercase tracking-[0.3em] text-[var(--gold)]">{k}</div>
      <div className="mt-1 text-[var(--foreground)]/90 leading-relaxed">{v}</div>
    </div>
  );
}