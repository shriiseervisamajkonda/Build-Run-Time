import { useCallback, useState } from 'react';
import { About } from './components/About';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
import { Portfolio } from './components/Portfolio';
import { Process } from './components/Process';
import { Services } from './components/Services';
import { WhyChooseUs } from './components/WhyChooseUs';

export function App() {
  const [preselectedService, setPreselectedService] = useState('');

  const handleSelectService = useCallback((serviceTitle: string) => {
    // Append nonce/reset not needed unless clicking same service twice; use clean scroll + selection
    setPreselectedService('');
    requestAnimationFrame(() => {
      setPreselectedService(serviceTitle);
      const el = document.getElementById('contact');
      el?.scrollIntoView({ behavior: 'smooth' });
    });
  }, []);

  return (
    <div className="min-h-screen bg-white text-[#334155]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-[#1A1E4E] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        Skip to main content
      </a>

      <Navbar />

      <main id="main-content">
        <Hero />
        <About />
        <Services onSelectService={handleSelectService} />
        <WhyChooseUs />
        <Portfolio onInquireSimilar={handleSelectService} />
        <Process />
        <Contact preselectedService={preselectedService} />
      </main>

      <Footer onSelectService={handleSelectService} />
    </div>
  );
}

export default App;
