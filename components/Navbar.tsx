
import React from 'react';

interface NavbarProps {
  scrolled: boolean;
}

const Navbar: React.FC<NavbarProps> = ({ scrolled }) => {
  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'py-4 glass border-b border-blue-500/10' : 'py-8 bg-transparent'}`}>
      <div className="container mx-auto px-6 flex justify-between items-center">
        <div className="flex items-center space-x-2">
          <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center shadow-lg shadow-blue-500/20 group cursor-pointer overflow-hidden">
            <span className="font-display font-bold text-xl group-hover:scale-125 transition-transform">A</span>
          </div>
          <span className="text-2xl font-display font-bold tracking-tight">Amirait<span className="text-blue-500">.</span></span>
        </div>
        
        <div className="hidden md:flex items-center space-x-10 text-[10px] font-mono font-bold tracking-[0.2em] text-gray-500">
          <a href="#about" className="hover:text-blue-400 transition-colors uppercase">About</a>
          <a href="#services" className="hover:text-blue-400 transition-colors uppercase">Services</a>
          <a href="#consulting" className="hover:text-blue-400 transition-colors uppercase">AI Strategy</a>
          <a href="#contact" className="hover:text-blue-400 transition-colors uppercase">Contact</a>
        </div>

        <button className="px-6 py-2 bg-transparent border border-blue-500/30 text-blue-400 text-[10px] font-mono font-bold tracking-widest rounded uppercase hover:bg-blue-500 hover:text-white transition-all transform active:scale-95">
          [ Request Access ]
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
