import logo from "@/assets/logo.jpg";
import { StarField } from "@/components/site/StarField";
import { motion } from "framer-motion";

type PageHeroProps = {
  title: string;
  subtitle: string;
};

export function PageHero({ title, subtitle }: PageHeroProps) {
  return (
    <section className="relative overflow-hidden py-24 lg:py-32">
      <StarField density={80} />

      <div className="absolute inset-0 -z-10 opacity-30 [background:radial-gradient(circle_at_70%_40%,oklch(0.30_0.10_265/0.6),transparent_55%)]" />

      <div className="relative mx-auto max-w-7xl px-5 lg:px-8 text-center">
        <motion.img
          src={logo}
          alt="Logo"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="mx-auto mb-8 w-36 md:w-44 animate-float-slow"
        />

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="font-serif text-5xl md:text-6xl lg:text-7xl leading-tight"
        >
          <span className="gold-text">{title}</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mx-auto mt-6 max-w-3xl text-lg text-[var(--muted-foreground)]"
        >
          {subtitle}
        </motion.p>
      </div>
    </section>
  );
}