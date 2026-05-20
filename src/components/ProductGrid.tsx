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
  onRequestClick: (productName: string, year?: string, imageUrl?: string) => void;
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
    
    // Search normalization and mapping
    const normalizeQuery = (query: string) => {
      let q = query.toLowerCase().trim();
      
      // Mapping common terms
      const mappings: Record<string, string> = {
        "brasil": "brazil",
        "espanha": "spain",
        "alemanha": "germany",
        "frança": "france",
        "itália": "italy",
        "inglaterra": "england",
        "japão": "japan",
        "holanda": "netherlands",
        "bélgica": "belgium",
        "suécia": "sweden"
      };

      // Check for exact mapping or replace in string
      Object.entries(mappings).forEach(([key, value]) => {
        if (q.includes(key)) {
          q = q.replace(new RegExp(key, 'g'), value);
        }
      });

      return q;
    };

    const q = normalizeQuery(searchQuery);
    
    return shirts.filter((s) => {
      const name = (s.team || s.title || "").toLowerCase();
      const competition = (s.competition || "").toLowerCase();
      const imageUrl = (s.image || "").toLowerCase();
      
      return (
        name.includes(q) || 
        competition.includes(q) || 
        imageUrl.includes(q)
      );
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
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-10 text-center"
        >
          <h2 className="mb-3 font-heading text-3xl font-black uppercase tracking-tight text-foreground md:text-4xl">
            Nossa <span className="text-gradient-gold">Coleção</span>
          </h2>
          <p className="font-body text-muted-foreground">
            Explore {totalCount} mantos disponíveis em nosso catálogo completo
          </p>
        </motion.div>

        {/* Category tabs */}
        <div className="mb-10 flex flex-wrap justify-center gap-3">
          {CATEGORIES.map((cat) => (
            <button
              key={cat.key}
              onClick={() => { setActiveCategory(cat.key); }}
              className={`rounded-full px-6 py-2.5 font-heading text-xs font-bold uppercase tracking-wider transition-all ${
                activeCategory === cat.key
                  ? "bg-gradient-gold text-primary-foreground shadow-[var(--shadow-gold)]"
                  : "border border-gold-subtle text-muted-foreground hover:border-primary hover:text-primary"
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
