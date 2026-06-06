import { motion } from 'motion/react';
import { ShieldCheck, Users, Brain, HeartHandshake, Blocks, TentTree, Baby, Smile } from 'lucide-react';

const differentials = [
  {
    icon: ShieldCheck,
    title: "Ambiente Seguro",
    description: "Estrutura adaptada e monitorada para garantir a segurança e integridade física de todas as crianças.",
    color: "text-emerald-600",
    bg: "bg-emerald-50"
  },
  {
    icon: HeartHandshake,
    title: "Equipe Acolhedora",
    description: "Profissionais qualificados e apaixonados pela primeira infância, prontos para dar amor e carinho.",
    color: "text-brand-primary",
    bg: "bg-brand-light/30"
  },
  {
    icon: Brain,
    title: "Desenvolvimento Integral",
    description: "Atividades que estimulam os aspectos cognitivos, motores, sociais e emocionais.",
    color: "text-blue-600",
    bg: "bg-blue-50"
  },
  {
    icon: Users,
    title: "Atendimento Humanizado",
    description: "Parceria próxima com as famílias, com comunicação transparente e rotina compartilhada.",
    color: "text-amber-600",
    bg: "bg-amber-50"
  },
  {
    icon: Blocks,
    title: "Estrutura Organizada",
    description: "Salas de aula e espaços pensados para cada faixa etária, com materiais adequados.",
    color: "text-indigo-600",
    bg: "bg-indigo-50"
  },
  {
    icon: Smile,
    title: "Aprendizado Lúdico",
    description: "O brincar como principal ferramenta de descoberta do mundo e construção de conhecimento.",
    color: "text-rose-600",
    bg: "bg-rose-50"
  },
  {
    icon: TentTree,
    title: "Espaços Externos",
    description: "Contato com a natureza e áreas ao ar livre fundamentais para um crescimento saudável.",
    color: "text-teal-600",
    bg: "bg-teal-50"
  },
  {
    icon: Baby,
    title: "Cuidado Individual",
    description: "Respeito ao tempo, ritmo e particularidades de desenvolvimento de cada criança.",
    color: "text-purple-600",
    bg: "bg-purple-50"
  }
];

export default function Differentials() {
  return (
    <section id="diferenciais" className="py-24 bg-brand-gray relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.span 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-brand-primary font-semibold tracking-wider uppercase text-sm mb-2 block"
          >
            Por Que Nos Escolher?
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl sm:text-4xl font-heading font-bold text-gray-900 mb-6"
          >
            Diferenciais que fazem a diferença na <span className="text-brand-primary">vida do seu filho</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-gray-600 text-lg"
          >
            Unimos infraestrutura moderna, metodologia lúdica e uma equipe excepcionalmente carinhosa.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {differentials.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-brand-white p-8 rounded-3xl shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 hover:-translate-y-1 group"
            >
              <div className={`w-14 h-14 rounded-2xl ${item.bg} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                <item.icon className={`w-7 h-7 ${item.color}`} />
              </div>
              <h3 className="font-heading font-bold text-gray-900 mb-3 text-lg">{item.title}</h3>
              <p className="text-gray-500 text-sm leading-relaxed">{item.description}</p>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
