import { motion } from "framer-motion";
import { Ruler, User, Users } from "lucide-react";

const femaleSizes = [
  { size: "S = P", comp: "61-63", larg: "40-41", alt: "150-160" },
  { size: "M = M", comp: "63-66", larg: "41-44", alt: "160-165" },
  { size: "L = G", comp: "66-69", larg: "44-47", alt: "165-170" },
  { size: "XL = GG", comp: "69-71", larg: "47-50", alt: "170-175" },
];

const maleSizes = [
  { size: "S = P", comp: "67-69", larg: "49-51", alt: "162-170", peso: "50-62" },
  { size: "M = M", comp: "69-71", larg: "51-53", alt: "170-176", peso: "62-78" },
  { size: "L = G", comp: "71-73", larg: "53-55", alt: "176-182", peso: "78-83" },
  { size: "XL = GG", comp: "73-75", larg: "55-57", alt: "182-190", peso: "83-90" },
  { size: "XXL = XG", comp: "75-77", larg: "57-59", alt: "190-195", peso: "90-97" },
];

const SizesSection = () => {
  return (
    <section id="tamanhos" className="container mx-auto px-4 py-16 md:py-24">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true, margin: "-100px" }}
        className="text-center mb-12"
      >
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-4">
          <Ruler className="h-4 w-4 text-primary" />
          <span className="text-sm font-medium text-primary">Guia de Medidas</span>
        </div>
        <h2 className="text-3xl md:text-5xl font-bold mb-3">Tabela de Tamanhos</h2>
        <p className="text-muted-foreground max-w-2xl mx-auto">
          Confira as medidas para escolher o tamanho ideal do seu manto.
        </p>
      </motion.div>

      <div className="grid md:grid-cols-2 gap-6 md:gap-8 max-w-6xl mx-auto">
        {/* Female */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true, margin: "-50px" }}
          className="rounded-2xl border border-border bg-card/50 backdrop-blur-sm overflow-hidden shadow-lg hover:shadow-xl hover:border-primary/40 transition-all"
        >
          <div className="flex items-center gap-3 p-5 border-b border-border bg-gradient-to-r from-primary/10 to-transparent">
            <div className="h-10 w-10 rounded-full bg-primary/20 flex items-center justify-center">
              <Users className="h-5 w-5 text-primary" />
            </div>
            <h3 className="text-xl font-bold">Tamanhos Femininos</h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-left text-xs uppercase tracking-wider text-muted-foreground bg-muted/30">
                  <th className="px-4 py-3">Tamanho</th>
                  <th className="px-4 py-3">Comprimento</th>
                  <th className="px-4 py-3">Largura</th>
                  <th className="px-4 py-3">Altura</th>
                </tr>
              </thead>
              <tbody>
                {femaleSizes.map((row, i) => (
                  <tr key={i} className="border-t border-border/50 hover:bg-primary/5 transition-colors">
                    <td className="px-4 py-3 font-bold text-primary">{row.size}</td>
                    <td className="px-4 py-3">{row.comp} cm</td>
                    <td className="px-4 py-3">{row.larg} cm</td>
                    <td className="px-4 py-3">{row.alt} cm</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>

        {/* Male */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true, margin: "-50px" }}
          className="rounded-2xl border border-border bg-card/50 backdrop-blur-sm overflow-hidden shadow-lg hover:shadow-xl hover:border-primary/40 transition-all"
        >
          <div className="flex items-center gap-3 p-5 border-b border-border bg-gradient-to-r from-primary/10 to-transparent">
            <div className="h-10 w-10 rounded-full bg-primary/20 flex items-center justify-center">
              <User className="h-5 w-5 text-primary" />
            </div>
            <h3 className="text-xl font-bold">Versão de Jogador (Masculina)</h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-left text-xs uppercase tracking-wider text-muted-foreground bg-muted/30">
                  <th className="px-4 py-3">Tamanho</th>
                  <th className="px-4 py-3">Comp.</th>
                  <th className="px-4 py-3">Larg.</th>
                  <th className="px-4 py-3">Altura</th>
                  <th className="px-4 py-3">Peso</th>
                </tr>
              </thead>
              <tbody>
                {maleSizes.map((row, i) => (
                  <tr key={i} className="border-t border-border/50 hover:bg-primary/5 transition-colors">
                    <td className="px-4 py-3 font-bold text-primary whitespace-nowrap">{row.size}</td>
                    <td className="px-4 py-3 whitespace-nowrap">{row.comp} cm</td>
                    <td className="px-4 py-3 whitespace-nowrap">{row.larg} cm</td>
                    <td className="px-4 py-3 whitespace-nowrap">{row.alt} cm</td>
                    <td className="px-4 py-3 whitespace-nowrap">{row.peso} kg</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>
      </div>

      <motion.p
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        viewport={{ once: true }}
        className="text-center text-xs text-muted-foreground mt-8 max-w-xl mx-auto"
      >
        * As medidas podem variar ligeiramente. Em caso de dúvida entre dois tamanhos, recomendamos optar pelo maior.
      </motion.p>
    </section>
  );
};

export default SizesSection;