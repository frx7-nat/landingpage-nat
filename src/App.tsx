import { useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import { FilmSelection } from './components/FilmSelection';
import ValueProp from './components/ValueProp';
import Categories from './components/Categories';
import Portfolio from './components/Portfolio';
import BrandsMarquee from './components/BrandsMarquee';
import Testimonials from './components/Testimonials';
import About from './components/About';
import Offer from './components/Offer';
import SportsProject from './components/SportsProject';
import { EquipmentShowcase } from './components/EquipmentShowcase';


function App() {
  useEffect(() => {
    const scrollToHash = () => {
      const target = document.getElementById(window.location.hash.slice(1));
      target?.scrollIntoView({ behavior: 'instant' });
    };
    const frame = requestAnimationFrame(scrollToHash);
    window.addEventListener('hashchange', scrollToHash);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('hashchange', scrollToHash);
    };
  }, []);

  return (
    <div className="min-h-screen bg-soft-linen-50 overflow-x-hidden flex flex-col" id="top">
      <Navbar />
      <main>
        <Hero />
        <FilmSelection />
        <ValueProp />
        <Categories />
        <Portfolio />
        <EquipmentShowcase />
        <BrandsMarquee />
        <SportsProject />
        <Testimonials />
        <About />
        <Offer />
      </main>

      <footer className="bg-gunmetal-950 text-gunmetal-500 py-8 text-center text-sm border-t border-gunmetal-900">
        <p>&copy; {new Date().getFullYear()} Natalier Júnior. Todos os direitos reservados.</p>
      </footer>
    </div>
  );
}

export default App;
