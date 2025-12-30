
import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import AboutUs from './components/AboutUs';
import Services from './components/Services';
import AIConsultant from './components/AIConsultant';
import Testimonials from './components/Testimonials';
import Stats from './components/Stats';
import Contact from './components/Contact';
import Footer from './components/Footer';

const App: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen selection:bg-blue-500/30">
      {/* Background blobs for industrial mood */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none -z-10">
        <div className="absolute top-0 -left-4 w-[40rem] h-[40rem] bg-blue-900 rounded-full mix-blend-screen filter blur-[120px] opacity-10 animate-blob"></div>
        <div className="absolute bottom-0 -right-4 w-[40rem] h-[40rem] bg-purple-900 rounded-full mix-blend-screen filter blur-[120px] opacity-10 animate-blob animation-delay-2000"></div>
      </div>

      <Navbar scrolled={scrolled} />
      
      <main>
        <Hero />
        <AboutUs />
        <Services />
        <AIConsultant />
        <Testimonials />
        <Stats />
        <Contact />
      </main>

      <Footer />
    </div>
  );
};

export default App;
