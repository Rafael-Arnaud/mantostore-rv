import { motion } from "framer-motion";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Star, CheckCircle2 } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

const reviews = [
  {
    name: "Lucas Silva",
    date: "há 2 dias",
    rating: 5,
    message: "A camisa chegou perfeita! Qualidade absurda, idêntica à original. Recomendo demais!",
    verified: true,
    avatar: "LS"
  },
  {
    name: "Mariana Rocha",
    date: "há 1 semana",
    rating: 5,
    message: "Presenteei meu namorado e ele amou. O atendimento foi nota 10, chegou super rápido aqui em SP. 👏",
    verified: true,
    avatar: "MR"
  },
  {
    name: "Pedro Henrique",
    date: "há 2 semanas",
    rating: 5,
    message: "Tive medo de comprar online, mas me surpreenderam. Manto impecável, já tô pensando na próxima! Valeu galera.",
    verified: true,
    avatar: "PH"
  },
  {
    name: "Ana Paula",
    date: "há 3 semanas",
    rating: 5,
    message: "Gente, surreal essa qualidade! Podem comprar sem medo. 😍 Atendimento impecável pelo WhatsApp.",
    verified: true,
    avatar: "AP"
  },
];

const ReviewsSection = () => {
  return (
    <section className="py-24 md:py-32 bg-black/40 backdrop-blur-sm" id="avaliacoes">
      <div className="container px-4">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="font-heading text-4xl md:text-6xl font-black uppercase text-foreground mb-6 tracking-tighter">
            <span className="text-gradient-gold">Voz</span> da Torcida
          </h2>
          <div className="flex items-center justify-center gap-2 mb-2">
            <div className="flex">
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={20} className="fill-primary text-primary" />
              ))}
            </div>
            <span className="font-bold text-lg">4.9/5</span>
          </div>
          <p className="text-muted-foreground font-body">Mais de 500 clientes satisfeitos em todo o Brasil</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {reviews.map((review, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
            >
              <Card className="h-full border-white/5 bg-[#1A1A1A] hover:border-primary/40 transition-all duration-500 hover:shadow-2xl hover:shadow-primary/5 hover:-translate-y-1 rounded-2xl">
                <CardHeader className="flex flex-row items-center gap-4 pb-2">
                  <Avatar className="h-10 w-10 border border-primary/20">
                    <AvatarFallback className="bg-primary/10 text-primary font-bold">{review.avatar}</AvatarFallback>
                  </Avatar>
                  <div className="flex flex-col">
                    <div className="flex items-center gap-1.5">
                      <span className="font-bold text-sm">{review.name}</span>
                      {review.verified && <CheckCircle2 size={14} className="text-blue-500" />}
                    </div>
                    <span className="text-xs text-muted-foreground">{review.date}</span>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="flex mb-2">
                    {[...Array(review.rating)].map((_, i) => (
                      <Star key={i} size={14} className="fill-primary text-primary" />
                    ))}
                  </div>
                  <p className="text-sm leading-relaxed text-muted-foreground italic">
                    "{review.message}"
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
        
        <div className="mt-12 text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-gold-subtle bg-background px-6 py-3 shadow-sm">
            <div className="flex -space-x-2">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="h-8 w-8 rounded-full border-2 border-background bg-secondary flex items-center justify-center overflow-hidden">
                  <img src={`https://i.pravatar.cc/100?img=${i + 10}`} alt="User" />
                </div>
              ))}
            </div>
            <p className="text-sm font-medium">
              <span className="font-bold text-primary">+500</span> clientes já compraram e aprovaram
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ReviewsSection;