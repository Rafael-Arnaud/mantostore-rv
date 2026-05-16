import { useState, useMemo, useEffect } from "react";
import { motion } from "framer-motion";
import ShirtCard from "./ShirtCard";
 import productsData from "../../products.json";
 import type { Shirt } from "./ShirtCard";
 
 interface CategoryConfig {
   key: string;
   label: string;
   emoji: string;
 }

interface ProductGridProps {
  searchQuery: string;
  onRequestClick: (productName: string, year?: string) => void;
}

 const ProductGrid = ({ searchQuery, onRequestClick }: ProductGridProps) => {
   const [activeCategory, setActiveCategory] = useState<string>("todas");
   const [visibleCount, setVisibleCount] = useState(20);
 
   const products = productsData as Shirt[];
 
   const CATEGORIES = useMemo(() => {
     const cats: CategoryConfig[] = [{ key: "todas", label: "Todas as Camisas", emoji: "👕" }];
    
    // Calculate counts
    const counts = products.reduce((acc: Record<string, number>, p) => {
      if (p.competition) acc[p.competition] = (acc[p.competition] || 0) + 1;
      return acc;
    }, {});
    const total = products.length;

    // Fixed order — only show categories that actually have products
    const ORDER: { key: string; emoji: string }[] = [
      { key: "Brasileirão", emoji: "🇧🇷" },
      { key: "LaLiga", emoji: "🇪🇸" },
      { key: "Premier League", emoji: "🏴󠁧󠁢󠁥󠁮󠁧󠁿" },
      { key: "Copa 2026", emoji: "🏆" },
      { key: "Outras", emoji: "⚽" },
    ];

    const available = new Set(products.map(p => p.competition).filter(Boolean));
    
    // Update 'Todas' label with count
    cats[0].label = `Todas (${total})`;

    ORDER.forEach(({ key, emoji }) => {
      if (available.has(key)) {
        cats.push({ key, label: `${key} (${counts[key] || 0})`, emoji });
      }
    });
     
     return cats;
   }, [products]);
 
   const filteredShirts = useMemo(() => {
     let shirts = products;
     
     if (activeCategory !== "todas") {
       shirts = shirts.filter(s => s.competition === activeCategory);
     }
 
     if (!searchQuery) return shirts;
     
     const q = searchQuery.toLowerCase();
     return shirts.filter((s) => {
       const name = (s.team || s.title || "").toLowerCase();
       return name.includes(q) || s.competition?.toLowerCase().includes(q);
     });
   }, [activeCategory, searchQuery, products]);

  useEffect(() => {
    setVisibleCount(20);
  }, [activeCategory, searchQuery]);

  const displayed = filteredShirts.slice(0, visibleCount);
  const totalCount = filteredShirts.length;
  const hasMore = visibleCount < totalCount;

  const handleLoadMore = () => {
    setVisibleCount(prev => prev + 20);
  };

  return (
    <section className="py-16 md:py-24" id="camisas">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16 text-center"
        >
          <h2 className="mb-4 font-heading text-4xl font-black uppercase tracking-tighter text-foreground md:text-6xl">
            Nossa <span className="text-gradient-gold">Coleção</span>
          </h2>
          <p className="font-body text-lg text-muted-foreground max-w-2xl mx-auto">
            Explore {totalCount} mantos disponíveis em nosso catálogo completo. Design autêntico, qualidade premium.
          </p>
        </motion.div>

        <div className="mb-16 flex flex-wrap justify-center gap-4">
          {CATEGORIES.map((cat) => (
            <button
              key={cat.key}
              onClick={() => { setActiveCategory(cat.key); }}
              className={`rounded-full px-8 py-3 font-heading text-[10px] font-extrabold uppercase tracking-widest transition-all duration-300 ${
                activeCategory === cat.key
                  ? "bg-gradient-gold text-primary-foreground shadow-xl shadow-primary/20 scale-105"
                  : "bg-white/5 border border-white/10 text-muted-foreground hover:border-primary/50 hover:text-primary hover:bg-white/10"
              }`}
            >
              {cat.emoji} {cat.label}
            </button>
          ))}
          <button
            onClick={() => {
              const el = document.getElementById("comparacao");
              if (el) el.scrollIntoView({ behavior: "smooth" });
            }}
            className="rounded-full px-6 py-2.5 font-heading text-xs font-bold uppercase tracking-wider transition-all border border-primary/50 text-primary hover:bg-primary hover:text-primary-foreground"
          >
            ⚖️ Diferença de Modelos
          </button>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 lg:gap-6">
          {displayed.map((shirt, i) => (
             <ShirtCard key={shirt.id || i} shirt={shirt} index={i} onRequestClick={onRequestClick} />
          ))}
        </div>

        {hasMore && (
          <div className="mt-16 flex justify-center">
            <button
              onClick={handleLoadMore}
              className="group relative overflow-hidden rounded-full px-8 py-3 font-heading text-sm font-bold uppercase tracking-widest transition-all hover:scale-105 active:scale-95"
            >
              <span className="absolute inset-0 bg-gradient-gold opacity-100 transition-opacity group-hover:opacity-90"></span>
              <span className="relative z-10 text-primary-foreground">
                Carregar Mais Mantos
              </span>
            </button>
          </div>
        )}

        {filteredShirts.length === 0 && (
          <p className="py-12 text-center font-body text-muted-foreground">
            Nenhuma camisa encontrada.
          </p>
        )}

      </div>
    </section>
  );
};

export default ProductGrid;
