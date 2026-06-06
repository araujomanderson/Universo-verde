import { motion } from 'motion/react';
import galleryImg1 from '../assets/images/regenerated_image_1780755822121.jpg';
import galleryImg2 from '../assets/images/regenerated_image_1780755823073.png';

const images = [
  {
    url: galleryImg1,
    title: "Ambientes Educativos",
    span: "col-span-1"
  },
  {
    url: galleryImg2,
    title: "Área Externa",
    span: "col-span-1"
  }
];

export default function Gallery() {
  return (
    <section id="estrutura" className="py-24 bg-brand-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.span 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-brand-primary font-semibold tracking-wider uppercase text-sm mb-2 block"
          >
            Nossa Estrutura
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl sm:text-4xl font-heading font-bold text-gray-900 mb-6"
          >
            Ambientes projetados para o <span className="text-brand-primary">desenvolvimento</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-gray-600 text-lg"
          >
            Espaços arejados, seguros e equipados com materiais que estimulam a criatividade e o bem-estar das crianças.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 auto-rows-[400px] gap-6">
          {images.map((img, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              className={`relative overflow-hidden rounded-3xl group cursor-pointer ${img.span}`}
            >
              <img 
                src={img.url} 
                alt={img.title} 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 pointer-events-none bg-gradient-to-t from-brand-dark/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                <h3 className="text-white font-heading font-bold text-xl translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                  {img.title}
                </h3>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
