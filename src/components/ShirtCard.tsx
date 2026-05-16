import { useState, memo } from "react";
import { motion, AnimatePresence } from "framer-motion";
 import { ShoppingBag, X, ZoomIn } from "lucide-react";
 import { buildCloudinaryUrl } from "@/utils/cloudinary";

 export interface Shirt {
   id?: string;
   team?: string;
   title?: string;
   competition?: string;
   year: string;
   image: string;
   price?: number;
 }

interface ShirtCardProps {
  shirt: Shirt;
  index: number;
  onRequestClick: (productName: string, year?: string) => void;
}

const ShirtCard = memo(({ shirt, index, onRequestClick }: ShirtCardProps) => {
  const [imageError, setImageError] = useState(false);
  const [isZoomed, setIsZoomed] = useState(false);

  const toggleZoom = (val: boolean) => {
    setIsZoomed(val);
    document.body.style.overflow = val ? "hidden" : "unset";
  };

   const imageUrl = buildCloudinaryUrl(shirt.image || (shirt as any).url);
 
    const shirtName = shirt.team || shirt.title || "Camisa de Time";
    const isConsulting = shirt.price === 0 || shirtName.toLowerCase().includes("retro");
     const formattedPrice = isConsulting ? "Consultar" : `R$ ${(shirt.price || 139.9).toFixed(2).replace(".", ",")}`;

  return (
    <>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: (index % 4) * 0.1, duration: 0.4 }}
        whileHover={{ y: -6 }}
        className="group cursor-pointer overflow-hidden rounded-2xl border border-white/5 bg-[#1A1A1A] transition-all duration-500 hover:border-primary/50 hover:shadow-2xl hover:shadow-primary/10 hover:-translate-y-2"
      >
        <div className="relative aspect-[3/4] overflow-hidden bg-black/20">
          {imageError ? (
            <div className="flex h-full items-center justify-center bg-secondary">
              <span className="text-sm text-muted-foreground">Imagem indisponível</span>
            </div>
          ) : (
            <div
              className="h-full w-full cursor-zoom-in overflow-hidden"
              onClick={() => toggleZoom(true)}
            >
              <motion.img
               src={imageUrl}
               alt={shirtName}
                className="h-full w-full object-contain transition-transform duration-700 ease-out group-hover:scale-110"
                onError={() => setImageError(true)}
                loading="lazy"
                decoding="async"
              />
              <div className="absolute inset-0 flex items-center justify-center bg-black/20 opacity-0 transition-opacity group-hover:opacity-100">
                <span className="rounded-full bg-primary/20 p-2 text-primary-foreground backdrop-blur-sm">
                  <ZoomIn size={18} />
                </span>
              </div>
            </div>
          )}
          <span className="absolute left-3 top-3 rounded-full bg-gradient-gold px-3 py-1 font-heading text-[10px] font-bold uppercase tracking-wider text-primary-foreground">
             {shirt.competition || "Manto"}
          </span>
        </div>

        <div className="flex flex-col gap-2 p-4">
          <h3 className="line-clamp-2 font-heading text-sm font-semibold leading-tight text-foreground">
             {shirtName}
          </h3>
          <p className="font-body text-xs text-muted-foreground">{shirt.year}</p>
          <div className="mt-1 flex items-center justify-between">
            <span className="font-heading text-lg font-bold text-primary">
               {formattedPrice}
            </span>
            <button
               onClick={() => onRequestClick(shirtName, shirt.year)}
              className="flex items-center gap-1.5 rounded-full border border-primary bg-transparent px-3 py-1.5 font-heading text-[10px] font-bold uppercase tracking-wider text-primary transition-all hover:bg-primary hover:text-primary-foreground"
            >
              <ShoppingBag size={12} />
              Solicitar Manto
            </button>
          </div>
        </div>
      </motion.div>

      <AnimatePresence>
        {isZoomed && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 p-4 backdrop-blur-sm md:p-10"
            onClick={() => toggleZoom(false)}
          >
            <motion.button
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.5 }}
              className="absolute right-4 top-4 z-[110] rounded-full bg-white/10 p-2 text-white transition-colors hover:bg-white/20"
              onClick={(e) => {
                e.stopPropagation();
                toggleZoom(false);
              }}
            >
              <X size={24} />
            </motion.button>

            <motion.img
               src={imageUrl}
               alt={shirtName}
              initial={{ scale: 0.7, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.7, opacity: 0 }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="max-h-[80vh] max-w-full rounded-lg object-contain shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            />

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
              className="absolute bottom-10 left-0 right-0 px-6 text-center"
            >
              <h3 className="font-heading text-xl font-bold text-white md:text-2xl">
                 {shirtName}
              </h3>
              <p className="font-body text-gold-subtle">{shirt.year}</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
});

ShirtCard.displayName = "ShirtCard";

export default ShirtCard;
