import { Mail, MapPin, Phone } from 'lucide-react';
import logoImage from '../assets/images/regenerated_image_1780755126614.jpg';

export default function Navbar() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-brand-white/90 backdrop-blur-md border-b border-brand-gray shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <div className="flex items-center gap-3">
            <img 
              src={logoImage}
              alt="Logo" 
              className="h-12 w-auto object-contain drop-shadow-sm"
              onError={(e) => {
                const target = e.target as HTMLImageElement;
                target.src = 'https://ui-avatars.com/api/?name=U+V&background=43A047&color=fff&rounded=true&size=128';
              }}
            />
            <div className="flex flex-col">
              <span className="text-brand-dark font-heading font-bold text-xl sm:text-2xl leading-none">Universo Verde</span>
              <span className="text-brand-primary/80 font-sans text-[10px] font-bold uppercase tracking-wider">Centro de Educação Infantil</span>
            </div>
          </div>
          
          <div className="hidden md:flex items-center gap-8">
            <a href="#sobre" className="text-gray-600 hover:text-brand-primary font-medium transition-colors">Sobre Nós</a>
            <a href="#diferenciais" className="text-gray-600 hover:text-brand-primary font-medium transition-colors">Diferenciais</a>
            <a href="#metodologia" className="text-gray-600 hover:text-brand-primary font-medium transition-colors">Metodologia</a>
            <a href="#estrutura" className="text-gray-600 hover:text-brand-primary font-medium transition-colors">Estrutura</a>
            <a 
              href="https://wa.me/554130824034"
              target="_blank"
              rel="noopener noreferrer" 
              className="bg-brand-primary text-white px-6 py-2.5 rounded-full font-medium hover:bg-brand-dark transition-all shadow-md shadow-brand-primary/20 hover:shadow-lg hover:-translate-y-0.5"
            >
              Agendar Visita
            </a>
          </div>

          <div className="md:hidden flex items-center">
            {/* Mobile menu button could go here, simplified for now */}
            <a 
              href="https://wa.me/554130824034"
              target="_blank"
              rel="noopener noreferrer" 
              className="bg-brand-primary text-white px-4 py-2 rounded-full font-medium text-sm hover:bg-brand-dark transition-colors shadow-md"
            >
              Contato
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
}
