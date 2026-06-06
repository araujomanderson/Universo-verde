import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Differentials from './components/Differentials';
import Gallery from './components/Gallery';
import Methodology from './components/Methodology';
import Testimonials from './components/Testimonials';
import CtaWhatsapp from './components/CtaWhatsapp';
import Footer from './components/Footer';
import FloatingWhatsApp from './components/FloatingWhatsApp';

export default function App() {
  return (
    <div className="font-sans text-gray-900 bg-brand-white min-h-screen">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Differentials />
        <Gallery />
        <Methodology />
        <Testimonials />
        <CtaWhatsapp />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
