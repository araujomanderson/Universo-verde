import { MapPin, Phone, Instagram, Facebook, Clock, Mail } from 'lucide-react';
import logoImage from '../assets/images/regenerated_image_1780755126614.jpg';

export default function Footer() {
  return (
    <footer className="bg-gray-50 pt-20 pb-10 border-t border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          {/* Brand Col */}
          <div className="col-span-1 lg:col-span-1">
            <div className="flex items-center gap-3 mb-6">
              <img 
                src={logoImage}
                alt="Logo" 
                className="h-16 w-auto object-contain drop-shadow-sm"
                onError={(e) => {
                  const target = e.target as HTMLImageElement;
                  target.src = 'https://ui-avatars.com/api/?name=U+V&background=43A047&color=fff&rounded=true&size=128';
                }}
              />
              <div className="flex flex-col">
                <span className="text-brand-dark font-heading font-bold text-2xl leading-none">Universo Verde</span>
                <span className="text-brand-primary/80 font-sans text-xs font-bold uppercase tracking-wider">Centro de Educação</span>
              </div>
            </div>
            <p className="text-gray-500 text-sm mb-6 leading-relaxed">
              Educação infantil moderna, afetiva e focada no desenvolvimento integral da criança em Curitiba – PR.
            </p>
            <div className="flex items-center gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-gray-400 hover:text-brand-primary hover:shadow-md transition-all border border-gray-200">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-gray-400 hover:text-brand-primary hover:shadow-md transition-all border border-gray-200">
                <Facebook className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Contact Col */}
          <div className="col-span-1">
            <h4 className="font-heading font-bold text-gray-900 mb-6 uppercase text-sm tracking-wider">Contato</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-sm text-gray-600">
                <MapPin className="w-5 h-5 text-brand-primary shrink-0 mt-0.5" />
                <span>R. Waldemar Kost, 1233<br/>Hauer, Curitiba — PR<br/>81630-180</span>
              </li>
              <li className="flex items-center gap-3 text-sm text-gray-600">
                <Phone className="w-5 h-5 text-brand-primary shrink-0" />
                <span>(41) 3082-4034</span>
              </li>
              <li className="flex items-center gap-3 text-sm text-gray-600">
                <Clock className="w-5 h-5 text-brand-primary shrink-0" />
                <span>Segunda a Sexta: 07:00 às 18:30</span>
              </li>
            </ul>
          </div>

          {/* Links Col */}
          <div className="col-span-1">
            <h4 className="font-heading font-bold text-gray-900 mb-6 uppercase text-sm tracking-wider">Acesso Rápido</h4>
            <ul className="space-y-3 text-sm text-gray-600">
              <li><a href="#sobre" className="hover:text-brand-primary transition-colors">Sobre a Escola</a></li>
              <li><a href="#diferenciais" className="hover:text-brand-primary transition-colors">Nossos Diferenciais</a></li>
              <li><a href="#metodologia" className="hover:text-brand-primary transition-colors">Proposta Pedagógica</a></li>
              <li><a href="#estrutura" className="hover:text-brand-primary transition-colors">Estrutura</a></li>
            </ul>
          </div>

          {/* Map Col */}
          <div className="col-span-1 md:col-span-2 lg:col-span-1 rounded-2xl overflow-hidden shadow-sm border border-gray-200 h-48 relative">
            {/* Elegant Map Placeholder - using an iframe for real maps is usually preferred, keeping it visual and simple for now */}
            <div className="w-full h-full bg-gray-200 flex items-center justify-center">
              <div className="flex flex-col items-center">
                 <MapPin className="w-8 h-8 text-brand-primary mb-2 animate-bounce" />
                 <span className="text-sm font-medium text-gray-500">Estamos no bairro Hauer</span>
              </div>
            </div>
            {/* Adding actual Google Maps embed iframe */}
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3601.55437877296!2d-49.2520335850989!3d-25.51080444158482!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x94dcfb18b6e6f16d%3A0x6b4ef8fa59e1966a!2sR.%20Waldemar%20Kost%2C%201233%20-%20Hauer%2C%20Curitiba%20-%20PR%2C%2081630-180!5e0!3m2!1spt-BR!2sbr!4v1700000000000!5m2!1spt-BR!2sbr" 
              width="100%" 
              height="100%" 
              style={{ border: 0, position: 'absolute', top: 0, left: 0 }} 
              allowFullScreen={false} 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
              title="Mapa localização Universo Verde"
            ></iframe>
          </div>

        </div>

        <div className="border-t border-gray-200 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-gray-500">
            &copy; {new Date().getFullYear()} Centro de Educação Infantil Universo Verde. Todos os direitos reservados.
          </p>
          <div className="text-xs text-gray-400">
            Desenvolvido com excelência.
          </div>
        </div>
      </div>
    </footer>
  );
}
