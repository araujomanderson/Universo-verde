import { motion } from 'motion/react';
import { MessageCircle, Calendar, Sparkles, ShieldCheck, Heart } from 'lucide-react';
import heroImage from '../assets/images/regenerated_image_1780755127266.png';

export default function Hero() {
  return (
    <section className="relative min-h-[90vh] flex items-center pt-28 pb-12 overflow-hidden bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative w-full flex flex-col lg:flex-row items-center gap-12">
        
        {/* Left Content */}
        <div className="w-full lg:w-1/2 flex flex-col items-start z-10 py-10">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-50 border border-emerald-100 mb-8"
          >
            <Sparkles className="w-4 h-4 text-brand-primary" />
            <span className="text-sm font-medium text-brand-dark">Atendimento de crianças de 0 a 5 anos · Hauer, Curitiba</span>
          </motion.div>

          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-5xl sm:text-6xl lg:text-[4rem] font-heading font-extrabold leading-[1.1] mb-8 text-gray-900"
          >
            Educação infantil com <span className="text-brand-primary">carinho</span>, <span className="text-brand-primary">segurança</span> e desenvolvimento em Curitiba.
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg sm:text-xl text-gray-600 mb-10 max-w-lg font-light leading-relaxed"
          >
            Um ambiente acolhedor e preparado para estimular o aprendizado, a criatividade e o cuidado individual com cada criança — todos os dias.
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto"
          >
            <a 
              href="https://wa.me/554130824034"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#20b858] text-white px-8 py-4 rounded-full font-semibold text-lg transition-all shadow-md hover:-translate-y-1"
            >
              <MessageCircle className="w-5 h-5" />
              Falar no WhatsApp
            </a>
            <a 
              href="#sobre"
              className="flex items-center justify-center gap-2 px-8 py-4 rounded-full font-semibold text-lg text-brand-primary border border-brand-primary hover:bg-emerald-50 transition-colors"
            >
              <Calendar className="w-5 h-5" />
              Agendar Visita
            </a>
          </motion.div>
        </div>

        {/* Right Content - Image with Floating Cards */}
        <div className="w-full lg:w-1/2 relative min-h-[500px] lg:h-[700px] flex justify-end">
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="w-full lg:w-[90%] h-full rounded-[2rem] overflow-hidden shadow-2xl relative"
          >
            <img 
              src={heroImage}
              alt="Ambiente escolar moderno e seguro" 
              className="w-full h-full object-cover object-center"
            />
          </motion.div>

          {/* Floating Pill - Top Left */}
          <motion.div 
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="absolute left-0 top-16 bg-white p-4 pr-8 rounded-2xl shadow-xl flex items-center gap-4 border border-gray-100"
          >
            <div className="w-12 h-12 bg-emerald-100 rounded-xl flex items-center justify-center text-brand-dark">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <p className="text-xs text-gray-500 mb-0.5">Ambiente</p>
              <p className="font-heading font-bold text-gray-900 leading-none">100% Seguro</p>
            </div>
          </motion.div>

          {/* Floating Pill - Bottom Right */}
          <motion.div 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.8 }}
            className="absolute right-4 md:right-10 bottom-16 bg-white p-4 pr-8 rounded-2xl shadow-xl flex items-center gap-4 border border-gray-100"
          >
            <div className="w-12 h-12 justify-center rounded-xl bg-orange-100 flex items-center text-orange-600">
              <Heart className="w-6 h-6" />
            </div>
            <div>
              <p className="text-xs text-gray-500 mb-0.5">Cuidado</p>
              <p className="font-heading font-bold text-gray-900 leading-none">Humanizado e<br/>individual</p>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
