import { useState } from 'react';
import { About } from './components/About';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
import { Portfolio } from './components/Portfolio';
import { Process } from './components/Process';
import { Services } from './components/Services';

export default function App() {
  const [service, setService] = useState('');

  return (
    <>
      <a className="skip-link" href="#main-content">Skip to main content</a>
      <Navbar />
      <main id="main-content">
        <Hero />
        <Services onSelectService={setService} />
        <Portfolio onInquireSimilar={setService} />
        <About />
        <Process />
        <Contact service={service} onServiceChange={setService} />
      </main>
      <Footer onSelectService={setService} />
    </>
  );
}
