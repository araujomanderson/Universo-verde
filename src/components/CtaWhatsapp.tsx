import { motion } from 'motion/react';
import { MessageCircle } from 'lucide-react';

export default function CtaWhatsapp() {
  return (
    <section className="py-20 bg-brand-white">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="bg-gradient-to-br from-brand-primary to-brand-dark rounded-[2.5rem] p-10 md:p-16 text-center shadow-2xl relative overflow-hidden"
        >
          {/* Decorative shapes */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-white opacity-5 rounded-full filter blur-2xl transform translate-x-1/2 -translate-y-1/2"></div>
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-white opacity-5 rounded-full filter blur-2xl transform -translate-x-1/2 translate-y-1/2"></div>
          
          <div className="relative z-10">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-heading font-bold text-white mb-6">
              O futuro do seu filho começa aqui.
            </h2>
            <p className="text-brand-light text-lg mb-10 max-w-2xl mx-auto">
              Agende uma visita e conheça um ambiente preparado e cheio de carinho para o desenvolvimento do seu filho. Estamos com matrículas abertas.
            </p>
            
            <a 
              href="https://wa.me/554130824034"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-3 bg-white text-brand-dark px-10 py-5 rounded-full font-bold text-lg hover:bg-brand-gray transition-all shadow-xl hover:shadow-2xl hover:-translate-y-1"
            >
              <MessageCircle className="w-6 h-6 text-brand-primary" />
              Conversar no WhatsApp
            </a>
            
            <p className="text-white/60 text-sm mt-6">
              Ou ligue para nós: <span className="text-white font-medium">(41) 3082-4034</span>
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
