import { motion } from "framer-motion";
import { ShoppingBag, Star } from "lucide-react";

interface HeroSectionProps {
  onRequestClick: () => void;
}

const HeroSection = ({ onRequestClick }: HeroSectionProps) => {
  return (
    <section className="relative overflow-hidden py-20 md:py-32" id="início">
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle at 2px 2px, hsl(var(--primary)) 1px, transparent 0)`,
          backgroundSize: '40px 40px'
        }} />
      </div>

      {/* Glow effects */}
      <div className="pointer-events-none absolute -left-40 top-20 h-80 w-80 rounded-full bg-primary/10 blur-[100px]" />
      <div className="pointer-events-none absolute -right-40 bottom-20 h-80 w-80 rounded-full bg-primary/5 blur-[100px]" />

      <div className="container relative">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mx-auto max-w-3xl text-center"
        >
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-gold-subtle bg-secondary px-4 py-1.5"
          >
            <Star size={14} className="text-primary animate-pulse" />
            <span className="font-body text-xs font-medium text-primary">Copa do Mundo 2026 — Novos mantos disponíveis</span>
          </motion.div>

          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="mb-6 font-heading text-4xl font-black uppercase leading-tight tracking-tight md:text-6xl lg:text-7xl"
          >
            <span className="text-foreground">Vista o </span>
            <span className="text-gradient-gold">Manto</span>
            <br />
            <span className="text-foreground">do seu Time</span>
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="mx-auto mb-10 max-w-xl font-body text-base leading-relaxed text-muted-foreground md:text-lg"
          >
            Camisas de futebol das melhores ligas do mundo. Brasileirão, LaLiga e seleções da Copa 2026 com qualidade premium.
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="flex flex-col items-center justify-center gap-4 sm:flex-row"
          >
            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              onClick={onRequestClick}
              className="flex items-center gap-2 rounded-full bg-gradient-gold px-8 py-3.5 font-heading text-sm font-bold uppercase tracking-wider text-primary-foreground shadow-[var(--shadow-gold)] transition-shadow hover:shadow-[0_4px_40px_hsl(43_65%_52%/0.35)]"
            >
              <ShoppingBag size={18} />
              Solicitar Manto
            </motion.button>
            <a
              href="#camisas"
              className="rounded-full border border-gold-subtle px-8 py-3.5 font-heading text-sm font-bold uppercase tracking-wider text-primary transition-colors hover:border-primary hover:bg-primary/5"
            >
              Ver Coleção
            </a>
            <a
              href="#avaliacoes"
              className="rounded-full border border-gold-subtle px-8 py-3.5 font-heading text-sm font-bold uppercase tracking-wider text-muted-foreground transition-colors hover:border-primary hover:text-primary hover:bg-primary/5"
            >
              Avaliações
            </a>
          </motion.div>

          {/* Stats */}
          <motion.div 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.7, duration: 1 }}
            className="mt-16 grid grid-cols-3 gap-6 border-t border-gold-subtle pt-8"
          >
            {[
              { value: "1.200+", label: "Modelos" },
              { value: "50+", label: "Times" },
              { value: "4.9★", label: "Avaliação" },
            ].map((stat, idx) => (
              <motion.div 
                key={stat.label}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.8 + (idx * 0.1), duration: 0.5 }}
              >
                <div className="font-heading text-2xl font-bold text-primary md:text-3xl">{stat.value}</div>
                <div className="font-body text-xs text-muted-foreground md:text-sm">{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;