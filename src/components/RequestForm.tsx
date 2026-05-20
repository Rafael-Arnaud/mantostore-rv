import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ShoppingBag } from "lucide-react";

interface RequestFormProps {
  open: boolean;
  onClose: () => void;
  initialProduct?: { name: string; year?: string; imageUrl?: string };
}

const RequestForm = ({ open, onClose, initialProduct }: RequestFormProps) => {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    manto: initialProduct?.name || "",
    ano: initialProduct?.year || "2026",
    versao: "" as "Jogador" | "Torcedor" | "",
    genero: "" as "Masculino" | "Feminino" | "",
    tamanho: "",
    personalizar: null as "sim" | "não" | null,
    nome: "",
    numero: "",
    imageUrl: initialProduct?.imageUrl || "",
  });

  useEffect(() => {
    if (open) {
      setStep(1);
      const isRetro = initialProduct?.name?.toLowerCase().includes("retro");
      setFormData({
        manto: initialProduct?.name || "",
        ano: initialProduct?.year || "2026",
        versao: isRetro ? "Torcedor" : "",
        genero: "",
        tamanho: "",
        personalizar: null,
        nome: "",
        numero: "",
        imageUrl: initialProduct?.imageUrl || "",
      });
    }
  }, [open, initialProduct]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleWhatsApp = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();

    if (!formData.manto || !formData.tamanho) {
      console.error("Campos obrigatórios faltando:", { manto: formData.manto, tamanho: formData.tamanho });
      return;
    }
    
    const personalizacaoStr = formData.personalizar === "sim" 
      ? `Sim (Nome: ${formData.nome}, Número: ${formData.numero})`
      : "Não";
    
    let msg = `Olá! Tenho interesse em um manto:\n\n` +
      `Manto: ${formData.manto}\n` +
      `Ano: ${formData.ano}\n` +
      `Versão: ${formData.versao}\n` +
      `Gênero: ${formData.genero}\n` +
      `Tamanho: ${formData.tamanho}\n` +
      `Personalização: ${personalizacaoStr}`;

    if (formData.imageUrl) {
      msg += `\n\nImagem do produto: ${formData.imageUrl}`;
    }
    
    const whatsappUrl = `https://wa.me/558185402833?text=${encodeURIComponent(msg)}`;
    
    // Tenta abrir em nova aba. Se falhar (bloqueio de popup), tenta na mesma aba.
    const newWindow = window.open(whatsappUrl, "_blank", "noopener,noreferrer");
    if (!newWindow || newWindow.closed || typeof newWindow.closed === "undefined") {
      window.location.href = whatsappUrl;
    }
    
    onClose();
  };

  const nextStep = () => {
    if (step === 1) {
      setStep(2);
    } else if (step === 2) {
      setStep(3);
    } else if (step === 3) {
      setStep(4);
    } else if (step === 4) {
      setStep(5);
    } else if (step === 5) {
      if (formData.personalizar === "não") {
        setStep(7);
      } else {
        setStep(6);
      }
    } else {
      setStep(step + 1);
    }
  };

  const prevStep = () => {
    const isRetro = formData.manto.toLowerCase().includes("retro");

    if (step === 3 && isRetro) {
      setStep(1);
    } else if (step === 7 && formData.personalizar === "não") {
      setStep(5);
    } else {
      setStep(step - 1);
    }
  };

  const inputClass =
    "w-full rounded-lg border border-gold-subtle bg-background px-4 py-3 font-body text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary";

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-background/80 p-4 backdrop-blur-sm"
          onClick={onClose}
        >
          <motion.div
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.95, opacity: 0 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md overflow-hidden rounded-2xl border border-primary bg-card"
          >
            <div className="flex items-center justify-between border-b border-gold-subtle p-6">
              <h2 className="font-heading text-xl font-bold uppercase text-gradient-gold">Solicitar Manto</h2>
              <button onClick={onClose} className="text-muted-foreground hover:text-foreground">
                <X size={20} />
              </button>
            </div>

            {/* Progress */}
            <div className="flex gap-1.5 px-6 pt-4">
              {[1, 2, 3, 4, 5, 6, 7].map((s) => (
                <div
                  key={s}
                  className={`h-1 flex-1 rounded-full transition-colors ${
                    step >= s ? "bg-gradient-gold" : "bg-muted"
                  }`}
                />
              ))}
            </div>

            <div className="p-6">
              {step === 1 && (
                <div className="flex flex-col gap-4">
                  <div>
                    <label className="mb-1.5 block font-heading text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                      Manto / Time / Seleção
                    </label>
                    <input
                      name="manto"
                      placeholder="Ex: Flamengo, Barcelona, Brasil"
                      value={formData.manto}
                      onChange={handleChange}
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block font-heading text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                      Ano do Manto
                    </label>
                    <input
                      name="ano"
                      placeholder="Ex: 24/25, 2022, Retrô"
                      value={formData.ano}
                      onChange={handleChange}
                      className={inputClass}
                    />
                  </div>
                </div>
              )}

              {step === 2 && (
                <div className="flex flex-col gap-4">
                  <div>
                    <label className="mb-1.5 block font-heading text-xs font-semibold uppercase tracking-wider text-muted-foreground text-center">
                      Escolha a versão do manto
                    </label>
                    <div className="flex gap-4 pt-2">
                       <div className="flex flex-col gap-3 w-full">
                         <div className="flex gap-4">
                           <button
                             onClick={() => {
                               setFormData({ ...formData, versao: "Jogador" });
                               nextStep();
                             }}
                             className={`flex-1 rounded-xl border p-6 text-center transition-all ${
                               formData.versao === "Jogador"
                                 ? "border-primary bg-primary/10 text-primary"
                                 : "border-gold-subtle hover:border-primary"
                             }`}
                           >
                             <span className="block font-heading text-lg font-bold">JOGADOR</span>
                             <span className="text-[10px] text-muted-foreground">Ajuste atlético</span>
                           </button>
                           <button
                             onClick={() => {
                               setFormData({ ...formData, versao: "Torcedor" });
                               nextStep();
                             }}
                             className={`flex-1 rounded-xl border p-6 text-center transition-all ${
                               formData.versao === "Torcedor"
                                 ? "border-primary bg-primary/10 text-primary"
                                 : "border-gold-subtle hover:border-primary"
                             }`}
                           >
                             <span className="block font-heading text-lg font-bold">TORCEDOR</span>
                             <span className="text-[10px] text-muted-foreground">Corte padrão</span>
                           </button>
                         </div>
                         <button
                           type="button"
                           onClick={() => {
                             onClose();
                             const el = document.getElementById('comparacao');
                             if (el) el.scrollIntoView({ behavior: 'smooth' });
                           }}
                           className="text-[10px] font-heading font-bold uppercase tracking-widest text-primary/60 hover:text-primary transition-colors text-center"
                         >
                           Dúvida na versão? Ver diferenças detalhadas
                         </button>
                       </div>
                    </div>
                  </div>
                </div>
              )}

              {step === 3 && (
                <div className="flex flex-col gap-4">
                  <div>
                    <label className="mb-1.5 block font-heading text-xs font-semibold uppercase tracking-wider text-muted-foreground text-center">
                      Qual o gênero do manto?
                    </label>
                    <div className="flex gap-4 pt-2">
                      <button
                        onClick={() => {
                          setFormData({ ...formData, genero: "Masculino" });
                          setStep(4);
                        }}
                        className={`flex-1 rounded-xl border p-6 text-center transition-all ${
                          formData.genero === "Masculino"
                            ? "border-primary bg-primary/10 text-primary"
                            : "border-gold-subtle hover:border-primary"
                        }`}
                      >
                        <span className="block font-heading text-lg font-bold">MASCULINO</span>
                      </button>
                      <button
                        onClick={() => {
                          setFormData({ ...formData, genero: "Feminino" });
                          setStep(4);
                        }}
                        className={`flex-1 rounded-xl border p-6 text-center transition-all ${
                          formData.genero === "Feminino"
                            ? "border-primary bg-primary/10 text-primary"
                            : "border-gold-subtle hover:border-primary"
                        }`}
                      >
                        <span className="block font-heading text-lg font-bold">FEMININO</span>
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {step === 4 && (
                <div className="flex flex-col gap-4">
                  <div>
                    <label className="mb-1.5 block font-heading text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                      Tamanho ({formData.genero})
                    </label>
                    <div className="grid grid-cols-3 gap-2">
                      {(formData.genero === "Feminino" 
                        ? ["P", "M", "G", "GG"] 
                        : ["P", "M", "G", "GG", "XGG", "Infantil"]
                      ).map((t) => (
                        <button
                          key={t}
                          onClick={() => setFormData({ ...formData, tamanho: t })}
                          className={`rounded-lg border py-3 text-center text-sm font-medium transition-all ${
                            formData.tamanho === t
                              ? "border-primary bg-primary/10 text-primary"
                              : "border-gold-subtle hover:border-primary"
                          }`}
                        >
                          {t}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {step === 5 && (
                <div className="flex flex-col gap-4">
                  <div>
                    <label className="mb-1.5 block font-heading text-xs font-semibold uppercase tracking-wider text-muted-foreground text-center">
                      Deseja personalização? (Nome e Número)
                    </label>
                    <div className="flex gap-4 pt-2">
                      <button
                        onClick={() => {
                          setFormData({ ...formData, personalizar: "sim" });
                          setStep(6);
                        }}
                        className={`flex-1 rounded-xl border p-6 text-center transition-all ${
                          formData.personalizar === "sim"
                            ? "border-primary bg-primary/10 text-primary"
                            : "border-gold-subtle hover:border-primary"
                        }`}
                      >
                        <span className="block font-heading text-lg font-bold">SIM</span>
                        <span className="text-xs text-muted-foreground">+ R$ 35,00</span>
                      </button>
                      <button
                        onClick={() => {
                          setFormData({ ...formData, personalizar: "não", nome: "", numero: "" });
                          setStep(7);
                        }}
                        className={`flex-1 rounded-xl border p-6 text-center transition-all ${
                          formData.personalizar === "não"
                            ? "border-primary bg-primary/10 text-primary"
                            : "border-gold-subtle hover:border-primary"
                        }`}
                      >
                        <span className="block font-heading text-lg font-bold">NÃO</span>
                        <span className="text-xs text-muted-foreground">Sem custo</span>
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {step === 6 && (
                <div className="flex flex-col gap-4">
                  <div>
                    <label className="mb-1.5 block font-heading text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                      Nome para o Manto
                    </label>
                    <input
                      name="nome"
                      placeholder="Ex: NEYMAR JR"
                      value={formData.nome}
                      onChange={handleChange}
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block font-heading text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                      Número
                    </label>
                    <input
                      name="numero"
                      placeholder="Ex: 10"
                      value={formData.numero}
                      onChange={handleChange}
                      className={inputClass}
                    />
                  </div>
                </div>
              )}

              {step === 7 && (
                <div className="flex flex-col gap-4">
                  <div className="rounded-lg border border-gold-subtle bg-background p-4">
                    <h4 className="mb-2 font-heading text-sm font-bold text-foreground">Resumo do seu Manto</h4>
                    <div className="space-y-1 font-body text-sm text-muted-foreground">
                      <p>Manto: <span className="text-foreground">{formData.manto || "—"}</span></p>
                      <p>Ano: <span className="text-foreground">{formData.ano || "—"}</span></p>
                      <p>Versão: <span className="text-foreground">{formData.versao || "—"}</span></p>
                      <p>Gênero: <span className="text-foreground">{formData.genero || "—"}</span></p>
                      <p>Tamanho: <span className="text-foreground">{formData.tamanho || "—"}</span></p>
                      <p>Personalização: <span className="text-foreground">
                        {formData.personalizar === "sim" 
                          ? `Sim (${formData.nome || "A definir"}, #${formData.numero || "—"})` 
                          : "Não"}
                      </span></p>
                    </div>
                  </div>
                  <p className="text-center text-[10px] text-muted-foreground">
                    Ao clicar abaixo, você será redirecionado para o WhatsApp para finalizar seu pedido com nossa equipe.
                  </p>
                </div>
              )}
            </div>

            <div className="flex gap-3 border-t border-gold-subtle p-6">
              {step > 1 && (
                <button
                  onClick={prevStep}
                  className="flex-1 rounded-full border border-gold-subtle py-3 font-heading text-xs font-bold uppercase tracking-wider text-muted-foreground transition-colors hover:border-primary hover:text-primary"
                >
                  Voltar
                </button>
              )}
              {step < 7 ? (
                (step !== 2 && step !== 3 && step !== 5) && (
                  <button
                    onClick={nextStep}
                    disabled={(step === 1 && (!formData.manto || !formData.ano)) || (step === 4 && !formData.tamanho) || (step === 6 && (!formData.nome || !formData.numero))}
                    className="flex-1 rounded-full bg-gradient-gold py-3 font-heading text-xs font-bold uppercase tracking-wider text-primary-foreground disabled:opacity-50"
                  >
                    Próximo
                  </button>
                )
              ) : (
                <button
                  type="button"
                  onClick={handleWhatsApp}
                  className="relative z-[110] flex-1 rounded-full bg-[#25D366] py-3 font-heading text-xs font-bold uppercase tracking-wider text-white transition-opacity hover:opacity-90"
                >
                  Solicitar via WhatsApp
                </button>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default RequestForm;