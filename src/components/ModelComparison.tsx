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
     bgLabel: "CAMISA MODELO JOGADOR",
     features: [
       { icon: "🛡️", title: "Escudo", description: "Emborrachado/Silkado (Mais leve, não incomoda no peito)." },
       { icon: "👕", title: "Modelagem", description: "Slim Fit (Corte atlético, mais justo ao corpo)." },
       { icon: "🧵", title: "Tecido", description: "Alta tecnologia, respirável e ultraleve (Feito para performance)." },
     ],
   },
   torcedor: {
     label: "🏟️ Versão Torcedor",
     image: TORCEDOR_IMAGE,
     bgLabel: "CAMISA MODELO TORCEDOR",
     features: [
       { icon: "🛡️", title: "Escudo", description: "Bordado clássico e resistente." },
       { icon: "👕", title: "Modelagem", description: "Padrão/Reta (Ideal para o dia a dia)." },
       { icon: "🧵", title: "Tecido", description: "Confortável e durável." },
     ],
   },
 };

 const ModelComparison = () => {
   const [activeVersion, setActiveVersion] = useState<"torcedor" | "jogador">("torcedor");
 
   return (
     <section id="comparacao" className="container py-16 md:py-24">
       <div className="text-center mb-12">
         <h2 className="text-3xl md:text-5xl font-heading font-bold mb-4 text-white">
           Diferença de Modelos
         </h2>
         <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
           Entenda as principais diferenças entre as versões para escolher o seu manto ideal.
         </p>
       </div>
 
       <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
         {Object.entries(versions).map(([key, version]) => (
           <motion.div
             key={key}
             initial={{ opacity: 0, y: 20 }}
             whileInView={{ opacity: 1, y: 0 }}
             viewport={{ once: true }}
             className={`relative group bg-[#161616] rounded-3xl overflow-hidden border border-white/5 shadow-2xl transition-all duration-500 hover:border-primary/30 ${
               activeVersion === key ? "ring-2 ring-primary/20" : ""
             }`}
             onClick={() => setActiveVersion(key as "torcedor" | "jogador")}
           >
              <div className="relative aspect-[4/5] overflow-hidden flex items-center justify-center">
                <div className="absolute inset-0 z-0 flex items-center justify-center pointer-events-none opacity-20 overflow-hidden">
                  <span className="text-4xl md:text-6xl font-heading font-black text-white/40 whitespace-nowrap rotate-[-35deg] uppercase tracking-tighter scale-150">
                    {(version as any).bgLabel}
                  </span>
                </div>
               <motion.img
                 src={version.image}
                 alt={version.label}
                 animate={{ 
                   scale: activeVersion === key ? 1.05 : 1,
                 }}
                 transition={{ 
                   scale: { duration: 20, repeat: Infinity, repeatType: "reverse", ease: "linear" }
                 }}
                 className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
               />
               <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent opacity-80" />
               
               <div className="absolute bottom-0 left-0 right-0 p-8">
                 <div className="flex items-center gap-3 mb-4">
                   <span className="px-4 py-1.5 rounded-full bg-primary text-primary-foreground font-heading text-xs font-bold uppercase tracking-wider">
                     {version.label}
                   </span>
                 </div>
                 
                 <div className="space-y-4">
                   {version.features.map((feature, index) => (
                     <div key={index} className="flex gap-4 items-start">
                       <div className="w-10 h-10 rounded-xl bg-white/10 backdrop-blur-md flex items-center justify-center text-xl shrink-0 border border-white/10">
                         {feature.icon}
                       </div>
                       <div>
                         <h4 className="text-base font-bold text-white mb-0.5">
                           {feature.title}
                         </h4>
                         <p className="text-white/70 text-sm leading-relaxed">
                           {feature.description}
                         </p>
                       </div>
                     </div>
                   ))}
                 </div>
               </div>
             </div>
           </motion.div>
         ))}
       </div>
     </section>
   );
 };

export default ModelComparison;
