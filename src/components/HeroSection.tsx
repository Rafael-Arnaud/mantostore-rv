import { motion } from "framer-motion";
import { ShoppingBag, Star } from "lucide-react";

interface HeroSectionProps {
  onRequestClick: () => void;
}

const HeroSection = ({ onRequestClick }: HeroSectionProps) => {
  return (
    <section className="relative overflow-hidden py-24 md:py-40 min-h-[90vh] flex items-center" id="início">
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
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mx-auto max-w-3xl text-center"
        >
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            className="mb-8 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-4 py-1.5 backdrop-blur-sm"
          >
            <Star size={14} className="text-primary" />
            <span className="font-body text-xs font-medium text-primary">Copa do Mundo 2026 — Novos mantos disponíveis</span>
          </motion.div>

          <h1 className="mb-8 font-heading text-5xl font-black uppercase leading-[1.1] tracking-tighter md:text-7xl lg:text-8xl">
            <span className="text-foreground">Vista o </span>
            <span className="text-gradient-gold">Manto</span>
            <br />
            <span className="text-foreground">do seu Time</span>
          </h1>

          <p className="mx-auto mb-12 max-w-2xl font-body text-lg leading-relaxed text-muted-foreground/80 md:text-xl">
            Camisas de futebol das melhores ligas do mundo. Brasileirão, LaLiga e seleções da Copa 2026 com qualidade premium.
          </p>

          <div className="flex flex-col items-center justify-center gap-5 sm:flex-row">
            <motion.button
              whileHover={{ scale: 1.03, y: -2 }}
              whileTap={{ scale: 0.97 }}
              onClick={onRequestClick}
              className="flex items-center gap-3 rounded-full bg-gradient-gold px-10 py-4 font-heading text-sm font-extrabold uppercase tracking-widest text-primary-foreground shadow-2xl shadow-primary/20 transition-all hover:shadow-primary/40"
            >
              <ShoppingBag size={18} />
              Solicitar Manto
            </motion.button>
            <a
              href="#camisas"
              className="rounded-full border border-white/10 bg-white/5 backdrop-blur-md px-10 py-4 font-heading text-sm font-extrabold uppercase tracking-widest text-foreground transition-all hover:bg-white/10 hover:border-white/20"
            >
              Ver Coleção
            </a>
          </div>

          {/* Stats */}
          <div className="mt-16 grid grid-cols-3 gap-6 border-t border-gold-subtle pt-8">
            {[
              { value: "1.200+", label: "Modelos" },
              { value: "50+", label: "Times" },
              { value: "4.9★", label: "Avaliação" },
            ].map((stat) => (
              <div key={stat.label}>
                <div className="font-heading text-2xl font-bold text-primary md:text-3xl">{stat.value}</div>
                <div className="font-body text-xs text-muted-foreground md:text-sm">{stat.label}</div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;
