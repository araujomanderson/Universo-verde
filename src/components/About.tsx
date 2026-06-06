import { motion } from 'motion/react';
import { Target, Heart, Sparkles, Sprout } from 'lucide-react';
import aboutImage from '../assets/images/regenerated_image_1780755128885.jpg';

export default function About() {
  return (
    <section id="sobre" className="py-24 bg-brand-white relative overflow-hidden">
      {/* Decorative background element */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-brand-gray/50 rounded-l-[100px] -z-10"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="w-full lg:w-1/2"
          >
            <div className="relative">
              <img 
                src={aboutImage}
                alt="Professora acolhendo crianças em sala de aula" 
                className="rounded-3xl shadow-2xl relative z-10 w-full object-cover h-[500px]"
              />
              {/* Abstract decorative element behind image */}
              <div className="absolute -bottom-6 -left-6 w-48 h-48 bg-brand-light/30 rounded-full z-0 blur-2xl"></div>
              <div className="absolute -top-6 -right-6 w-32 h-32 bg-brand-blue/40 rounded-full z-0 blur-xl"></div>
              
              <div className="absolute -bottom-8 right-8 bg-white p-6 rounded-2xl shadow-xl z-20 max-w-[220px]">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-10 h-10 bg-brand-primary rounded-xl flex justify-center items-center">
                    <Heart className="w-5 h-5 text-white" />
                  </div>
                  <h4 className="font-heading font-bold text-brand-dark">Acolhimento</h4>
                </div>
                <p className="text-sm text-gray-500">Cada criança é única e amada em nosso espaço.</p>
              </div>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="w-full lg:w-1/2"
          >
            <span className="text-brand-primary font-semibold tracking-wider uppercase text-sm mb-2 block">Nossa História</span>
            <h2 className="text-3xl sm:text-4xl font-heading font-bold text-gray-900 mb-6 leading-tight">
              Um ambiente familiar onde o <span className="text-brand-primary">amor</span> e a educacão se encontram.
            </h2>
            
            <p className="text-gray-600 mb-6 text-lg leading-relaxed">
              O <strong className="text-gray-900 font-medium">Centro de Educação Infantil Universo Verde</strong> nasceu do desejo de proporcionar um espaço seguro, acolhedor e estimulante para as crianças de Curitiba.
            </p>
            <p className="text-gray-600 mb-10 leading-relaxed">
              Acreditamos em uma educação humanizada, onde o desenvolvimento infantil acontece de forma natural, através do afeto, do brincar e do acompanhamento próximo. Nossa equipe é constantemente elogiada pelas famílias por seu <strong className="text-brand-primary">carinho e responsabilidade</strong>.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="bg-brand-gray p-6 rounded-2xl border border-gray-100/50 hover:border-brand-light transition-colors">
                <Target className="w-8 h-8 text-brand-primary mb-4" />
                <h3 className="font-heading font-bold text-gray-900 mb-2">Nossa Missão</h3>
                <p className="text-sm text-gray-600">Promover o desenvolvimento integral da criança em um ambiente seguro e afetuoso, preparando-as para o futuro.</p>
              </div>
              <div className="bg-brand-blue/30 p-6 rounded-2xl border border-brand-blue/50 hover:border-brand-primary/30 transition-colors">
                <Sprout className="w-8 h-8 text-brand-dark mb-4" />
                <h3 className="font-heading font-bold text-gray-900 mb-2">Nossos Valores</h3>
                <p className="text-sm text-gray-600">Respeito à individualidade, transparência com as famílias, inovação pedagógica e acolhimento incondicional.</p>
              </div>
            </div>

          </motion.div>
        </div>
      </div>
    </section>
  );
}
