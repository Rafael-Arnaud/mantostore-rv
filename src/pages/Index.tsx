import { useState, useCallback } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import ProductGrid from "@/components/ProductGrid";
import ReviewsSection from "@/components/ReviewsSection";
import RequestForm from "@/components/RequestForm";
import Footer from "@/components/Footer";
import ModelComparison from "@/components/ModelComparison";
import PromoBanner from "@/components/PromoBanner";

const Index = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [formOpen, setFormOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<{ name: string; year?: string } | undefined>();

  const { scrollYProgress } = useScroll();
  const smoothY = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  const spotlightY = useTransform(smoothY, [0, 1], ["-10%", "80%"]);
  const spotlightOpacity = useTransform(smoothY, [0, 0.2, 0.8, 1], [0.4, 0.6, 0.6, 0.4]);

  const handleOpenForm = useCallback((productName?: string, year?: string) => {
    if (productName) {
      setSelectedProduct({ name: productName, year });
    } else {
      setSelectedProduct(undefined);
    }
    setFormOpen(true);
  }, []);

  const handleCloseForm = useCallback(() => {
    setFormOpen(false);
    setSelectedProduct(undefined);
  }, []);

  return (
    <div className="relative min-h-screen bg-background text-foreground overflow-x-hidden">
      {/* Visual background details */}
      <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
        {/* Subtle grid pattern with gradient mask */}
        <div 
          className="absolute inset-0 opacity-[0.05]" 
          style={{
            backgroundImage: `linear-gradient(to right, hsl(var(--primary)) 1px, transparent 1px), linear-gradient(to bottom, hsl(var(--primary)) 1px, transparent 1px)`,
            backgroundSize: '40px 40px',
            maskImage: 'radial-gradient(circle at 50% 50%, black, transparent 80%)'
          }} 
        />
        
        {/* Dynamic lighting effects */}
        <motion.div 
          style={{ 
            top: spotlightY,
            opacity: spotlightOpacity 
          }}
          className="absolute left-1/2 -translate-x-1/2 w-[150%] max-w-[1200px] aspect-square bg-primary/20 blur-[180px] rounded-full"
        />

        {/* Floating decorative elements */}
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0 }}
            animate={{ 
              opacity: [0.1, 0.3, 0.1],
              y: [0, -20, 0],
              x: [0, 10, 0]
            }}
            transition={{
              duration: 5 + i,
              repeat: Infinity,
              delay: i * 0.5
            }}
            style={{
              top: `${15 + i * 15}%`,
              left: `${10 + (i % 3) * 35}%`,
            }}
            className="absolute h-32 w-32 rounded-full bg-primary/5 blur-3xl"
          />
        ))}
        
        <div className="absolute top-0 left-0 w-full h-screen bg-gradient-to-b from-background via-transparent to-transparent" />
        <div className="absolute bottom-0 left-0 w-full h-screen bg-gradient-to-t from-background via-transparent to-transparent" />
      </div>

      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}
        className="relative z-10"
      >
        <Header onSearch={setSearchQuery} onRequestClick={() => handleOpenForm()} />
        <div className="pt-16 md:pt-20">
          <HeroSection onRequestClick={() => handleOpenForm()} />
        
        <div className="space-y-8 md:space-y-16">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true, margin: "-100px" }}
          >
            <PromoBanner />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true, margin: "-100px" }}
          >
            <ProductGrid searchQuery={searchQuery} onRequestClick={handleOpenForm} />
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true, margin: "-100px" }}
          >
            <ModelComparison />
          </motion.div>

          <ReviewsSection />
        </div>

          <Footer />
        </div>
        <RequestForm 
          open={formOpen} 
          onClose={handleCloseForm} 
          initialProduct={selectedProduct} 
        />
      </motion.div>
    </div>
  );
};

export default Index;