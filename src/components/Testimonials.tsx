import { motion } from 'motion/react';
import { Star, Quote } from 'lucide-react';

const testimonials = [
  {
    author: "Marcia Kovalski",
    time: "3 anos atrás",
    content: "Só a agradecer professores e colaboradores, excelente escola.",
    rating: 5
  },
  {
    author: "Rosana Pereira Salgueiro Vargas",
    time: "6 anos atrás",
    content: "Eles AMAM nossos filhos isto basta para descrever o cuidado com responsabilidade que nossos filhotes recebem nesta escola, super indico.",
    rating: 5
  },
  {
    author: "Shayene Albuquerque",
    time: "3 anos atrás",
    content: "Uma excelente escola, com um ambiente maravilhoso e professores super dedicados.",
    rating: 5
  }
];

export default function Testimonials() {
  return (
    <section className="py-24 bg-brand-gray relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div className="max-w-2xl">
            <motion.span 
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-brand-primary font-semibold tracking-wider uppercase text-sm mb-2 block"
            >
              Depoimentos Constatados
            </motion.span>
            <motion.h2 
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-3xl sm:text-4xl font-heading font-bold text-gray-900"
            >
              O que dizem as <span className="text-brand-primary">famílias</span>
            </motion.h2>
          </div>

          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex items-center gap-4 bg-white p-4 rounded-2xl shadow-sm border border-gray-100"
          >
            <div className="w-12 h-12 bg-blue-50 rounded-full flex items-center justify-center">
              <span className="text-blue-600 font-bold text-xl">G</span>
            </div>
            <div>
              <div className="flex items-center gap-1 mb-1">
                <span className="font-bold text-gray-900 mr-1">4.8</span>
                {[1,2,3,4,5].map(i => (
                  <Star key={i} className={`w-4 h-4 ${i === 5 ? 'text-gray-300 fill-gray-300' : 'text-brand-yellow fill-brand-yellow'}`} />
                ))}
              </div>
              <span className="text-xs text-gray-500">Com base em 13 avaliações no Google</span>
            </div>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((testi, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 flex flex-col h-full relative"
            >
              <Quote className="absolute top-6 right-8 w-8 h-8 text-brand-gray" />
              
              <div className="flex gap-1 mb-4">
                {[...Array(testi.rating)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 text-brand-yellow fill-brand-yellow" />
                ))}
              </div>
              
              <p className="text-gray-600 mb-8 italic flex-grow">"{testi.content}"</p>
              
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-brand-primary/10 rounded-full flex items-center justify-center text-brand-primary font-bold">
                  {testi.author.charAt(0)}
                </div>
                <div>
                  <h4 className="font-heading font-bold text-gray-900 text-sm">{testi.author}</h4>
                  <p className="text-xs text-gray-500">{testi.time}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
