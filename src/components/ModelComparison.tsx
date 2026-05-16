import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const TORCEDOR_IMAGE = "https://cvbgrjauqjawrsyknhyj.supabase.co/storage/v1/object/public/files/uploads/v19tRZjP02cNnIkz2SGPbY7PlMu2/1777672802887-tnrt3-image.png";
const JOGADOR_IMAGE = "https://cvbgrjauqjawrsyknhyj.supabase.co/storage/v1/object/public/files/uploads/v19tRZjP02cNnIkz2SGPbY7PlMu2/1777672810766-sghyf-image.png";

const versions = {
  torcedor: {
    label: "🏟️ Versão Torcedor",
    image: TORCEDOR_IMAGE,
    features: [
      { icon: "🛡️", title: "Escudo", description: "Bordado clássico e resistente." },
      { icon: "👕", title: "Modelagem", description: "Padrão/Reta (Ideal para o dia a dia)." },
      { icon: "🧵", title: "Tecido", description: "Confortável e durável." },
    ],
  },
  jogador: {
    label: "⚡ Versão Jogador",
    image: JOGADOR_IMAGE,
    features: [
      { icon: "🛡️", title: "Escudo", description: "Emborrachado/Silkado (Mais leve, não incomoda no peito)." },
      { icon: "👕", title: "Modelagem", description: "Slim Fit (Corte atlético, mais justo ao corpo)." },
      { icon: "🧵", title: "Tecido", description: "Alta tecnologia, respirável e ultraleve (Feito para performance)." },
    ],
  },
};

const ModelComparison = () => {
  const [activeVersion, setActiveVersion] = useState<"torcedor" | "jogador">("torcedor");

  return (
    <section className="container py-16 md:py-24">
      <div className="bg-[#161616] rounded-3xl overflow-hidden border border-white/5 shadow-2xl">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-0">
          {/* Image Section */}
          <div className="relative aspect-[3/4] md:aspect-[4/5] overflow-hidden bg-black/20">
            <AnimatePresence mode="wait">
              <motion.img
                key={activeVersion}
                src={versions[activeVersion].image}
                alt={versions[activeVersion].label}
                initial={{ opacity: 0 }}
                animate={{ 
                  opacity: 1,
                  scale: [1, 1.03],
                }}
                exit={{ opacity: 0 }}
                transition={{ 
                  opacity: { duration: 0.3 },
                  scale: { duration: 20, repeat: Infinity, repeatType: "reverse", ease: "linear" }
                }}
                className="absolute inset-0 w-full h-full object-cover"
              />
            </AnimatePresence>
          </div>

          {/* Content Section */}
          <div className="p-8 md:p-12 lg:p-16 flex flex-col justify-center text-left">
            <h2 className="text-3xl md:text-4xl font-heading font-bold mb-4 text-white">
              Diferença de Modelos
            </h2>
            <p className="text-muted-foreground mb-8 text-lg">
              Escolha a versão que melhor se adapta ao seu estilo e necessidade.
            </p>

            {/* Toggle Switch */}
            <div className="relative flex p-1 bg-black/60 rounded-full mb-10 w-full max-w-md border border-white/10">
              <motion.div
                className="absolute top-1 bottom-1 left-1 rounded-full bg-white shadow-xl"
                initial={false}
                animate={{
                  x: activeVersion === "torcedor" ? "0%" : "100%",
                }}
                style={{ width: "calc(50% - 4px)" }}
                transition={{ type: "spring", stiffness: 400, damping: 35 }}
              />
              <button
                onClick={() => setActiveVersion("torcedor")}
                className={`relative z-10 flex-1 py-3.5 text-xs md:text-sm font-bold transition-colors duration-300 ${
                  activeVersion === "torcedor" ? "text-black" : "text-white/60 hover:text-white"
                }`}
              >
                🏟️ Versão Torcedor
              </button>
              <button
                onClick={() => setActiveVersion("jogador")}
                className={`relative z-10 flex-1 py-3.5 text-xs md:text-sm font-bold transition-colors duration-300 ${
                  activeVersion === "jogador" ? "text-black" : "text-white/60 hover:text-white"
                }`}
              >
                ⚡ Versão Jogador
              </button>
            </div>

            {/* Features List */}
            <div className="space-y-6">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeVersion}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.2 }}
                  className="space-y-6"
                >
                  {versions[activeVersion].features.map((feature, index) => (
                    <motion.div 
                      key={index} 
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 }}
                      className="flex gap-4 items-start group"
                    >
                      <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center text-2xl shrink-0 border border-white/5 group-hover:bg-white/10 transition-colors duration-300">
                        {feature.icon}
                      </div>
                      <div>
                        <h4 className="text-lg font-bold text-white mb-1">
                          {feature.title}
                        </h4>
                        <p className="text-muted-foreground leading-relaxed text-sm md:text-base">
                          {feature.description}
                        </p>
                      </div>
                    </motion.div>
                  ))}
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ModelComparison;
