import { motion } from 'motion/react';
import { Palette, BookOpen, Music, UsersRound } from 'lucide-react';

const methodologies = [
  {
    icon: Palette,
    title: "Estímulo à Criatividade",
    desc: "Atividades artísticas e expressivas que ajudam a criança a manifestar suas emoções e ideias livremente."
  },
  {
    icon: BookOpen,
    title: "Aprendizado Lúdico",
    desc: "Projetos investigativos onde as crianças constroem conhecimento brincando e experimentando materiais."
  },
  {
    icon: UsersRound,
    title: "Socialização e Respeito",
    desc: "Dinâmicas que fortalecem o convívio em grupo, a empatia e a resolução pacífica de conflitos infantis."
  },
  {
    icon: Music,
    title: "Cuidado Emocional",
    desc: "Um olhar sensível da equipe para garantir que a criança se sinta amparada em suas fases de desenvolvimento."
  }
];

export default function Methodology() {
  return (
    <section id="metodologia" className="py-24 bg-brand-dark relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-brand-primary rounded-full mix-blend-multiply filter blur-[120px] opacity-60"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-brand-light rounded-full mix-blend-multiply filter blur-[120px] opacity-30"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          
          <div className="w-full lg:w-1/2">
            <motion.span 
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-brand-light font-semibold tracking-wider uppercase text-sm mb-2 block"
            >
              Nossa Metodologia
            </motion.span>
            <motion.h2 
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-3xl sm:text-4xl lg:text-5xl font-heading font-bold text-white mb-6 leading-tight"
            >
              Valorizando cada passo do <span className="text-brand-yellow">desenvolvimento infantil</span>
            </motion.h2>
            <motion.p 
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="text-brand-gray/80 text-lg mb-8"
            >
              Nossa proposta pedagógica entende a criança como um indivíduo potente. Unimos atividades direcionadas ao brincar livre para formar uma base sólida, afetuosa e saudável para o futuro.
            </motion.p>
            
            <motion.a 
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              href="https://wa.me/554130824034"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center text-brand-dark bg-brand-yellow px-6 py-3 rounded-full font-semibold hover:bg-white transition-colors"
            >
              Agende uma visita para conhecer
            </motion.a>
          </div>

          <div className="w-full lg:w-1/2 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {methodologies.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white/10 backdrop-blur-md border border-white/10 p-6 rounded-3xl hover:bg-white/20 transition-all"
              >
                <div className="w-12 h-12 rounded-full bg-brand-primary/80 flex items-center justify-center mb-4 text-white">
                  <item.icon className="w-6 h-6" />
                </div>
                <h3 className="font-heading font-bold text-white mb-2 text-lg">{item.title}</h3>
                <p className="text-brand-gray/80 text-sm leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}
