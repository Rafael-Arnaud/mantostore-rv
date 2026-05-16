import { motion } from "framer-motion";
import banner from "@/assets/promo-banner.png";

const PromoBanner = () => {
  return (
    <section className="py-10 md:py-16" id="promocao">
      <div className="container">
        <motion.a
          href="#camisas"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          whileHover={{ scale: 1.01 }}
          className="group relative block overflow-hidden rounded-2xl border border-gold-subtle bg-secondary/40 shadow-[var(--shadow-gold)]"
          aria-label="Promoção: Pague 2 e ganhe personalização"
        >
          {/* Glow */}
          <div className="pointer-events-none absolute -inset-1 rounded-2xl bg-gradient-gold opacity-20 blur-2xl transition-opacity duration-500 group-hover:opacity-40" />

          <div className="relative overflow-hidden rounded-2xl">
            <img
              src={banner}
              alt="Promoção Manto Store — Pague 2 e ganhe personalização. Mais de 2000 camisas no site."
              loading="lazy"
              className="block h-auto w-full object-cover transition-transform duration-700 group-hover:scale-[1.02]"
            />
            {/* Edge fade for blending with site */}
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-background/60 via-transparent to-background/30" />
            <div className="pointer-events-none absolute inset-y-0 left-0 w-12 bg-gradient-to-r from-background to-transparent" />
            <div className="pointer-events-none absolute inset-y-0 right-0 w-12 bg-gradient-to-l from-background to-transparent" />
          </div>
        </motion.a>
      </div>
    </section>
  );
};

export default PromoBanner;