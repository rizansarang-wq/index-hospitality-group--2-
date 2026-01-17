import React, { useState, useEffect } from 'react';
import { Menu, X, ChevronDown } from 'lucide-react';
import { motion as m, AnimatePresence } from 'framer-motion';

const motion = m as any;

const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isPortfolioOpen, setIsPortfolioOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav
      className={`fixed w-full z-40 transition-all duration-700 ease-in-out ${
        isScrolled ? 'bg-hunter/95 backdrop-blur-sm shadow-xl py-4' : 'bg-gradient-to-b from-black/60 to-transparent py-8'
      }`}
    >
      <div className="container mx-auto px-6 md:px-12 flex justify-between items-center text-white">
        {/* Logo Section */}
        <a href="#" className="flex items-center space-x-3 group">
          <div className="p-1 rounded-sm transition-colors">
             <img 
               src="/assets/logo.png" 
               alt="IHG Logo" 
               className="h-12 w-auto object-contain" 
             />
          </div>
          <div className="flex flex-col">
            <span className="font-serif text-lg md:text-xl tracking-widest uppercase font-bold text-white/90 group-hover:text-gold transition-colors duration-300">
              Index Hospitality Group
            </span>
            <span className="text-[9px] tracking-[0.3em] text-gold uppercase opacity-90 font-sans mt-0.5">
              Est. 1931
            </span>
          </div>
        </a>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center space-x-10 text-xs font-bold tracking-[0.15em] uppercase">
          <a href="#legacy" className="hover:text-gold transition-colors duration-300">Our Legacy</a>
          
          {/* Portfolio Dropdown */}
          <div className="relative group">
            <button className="flex items-center space-x-1 hover:text-gold transition-colors duration-300 focus:outline-none py-4">
              <span>Portfolio</span>
              <ChevronDown className="h-3 w-3" />
            </button>
            <div className="absolute top-full left-0 mt-0 w-56 bg-alabaster text-hunter border border-gold/20 shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 transform origin-top-left z-50">
              <div className="py-2">
                <a href="#portfolio-leisure" className="block px-6 py-3 hover:bg-gold/10 hover:text-gold transition-colors font-serif italic text-sm normal-case">Leisure Collection</a>
                <a href="#portfolio-business" className="block px-6 py-3 hover:bg-gold/10 hover:text-gold transition-colors font-serif italic text-sm normal-case">Business & Transit</a>
                <a href="#portfolio-medical" className="block px-6 py-3 hover:bg-gold/10 hover:text-gold transition-colors font-serif italic text-sm normal-case">Restorative Sanctuaries</a>
              </div>
            </div>
          </div>

          <a href="#leadership" className="hover:text-gold transition-colors duration-300">Leadership</a>
          <a href="#investors" className="hover:text-gold transition-colors duration-300">Investors</a>
          
          <a 
            href="#contact" 
            className="border border-gold text-gold px-6 py-2.5 hover:bg-gold hover:text-hunter transition-all duration-500"
          >
            Contact
          </a>
        </div>

        {/* Mobile Menu Toggle */}
        <button 
          className="md:hidden text-gold focus:outline-none"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Navigation */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-hunter border-t border-white/10 overflow-hidden"
          >
            <div className="flex flex-col p-8 space-y-6 text-white font-serif">
              <a href="#legacy" className="block text-2xl hover:text-gold hover:italic" onClick={() => setIsMobileMenuOpen(false)}>Our Legacy</a>
              
              <div className="space-y-4">
                <button 
                  onClick={() => setIsPortfolioOpen(!isPortfolioOpen)}
                  className="flex items-center justify-between w-full text-2xl hover:text-gold hover:italic"
                >
                  <span>Portfolio</span>
                  <ChevronDown className={`h-4 w-4 transform transition-transform ${isPortfolioOpen ? 'rotate-180' : ''}`} />
                </button>
                {isPortfolioOpen && (
                  <div className="pl-4 flex flex-col space-y-4 border-l border-gold/30 mt-2">
                    <a href="#portfolio-leisure" className="block text-lg text-gray-300 italic" onClick={() => setIsMobileMenuOpen(false)}>Leisure</a>
                    <a href="#portfolio-business" className="block text-lg text-gray-300 italic" onClick={() => setIsMobileMenuOpen(false)}>Business & Transit</a>
                    <a href="#portfolio-medical" className="block text-lg text-gray-300 italic" onClick={() => setIsMobileMenuOpen(false)}>Restorative Sanctuaries</a>
                  </div>
                )}
              </div>

              <a href="#leadership" className="block text-2xl hover:text-gold hover:italic" onClick={() => setIsMobileMenuOpen(false)}>Leadership</a>
              <a href="#investors" className="block text-2xl hover:text-gold hover:italic" onClick={() => setIsMobileMenuOpen(false)}>Investor Relations</a>
              <a href="#contact" className="block text-2xl text-gold italic mt-4" onClick={() => setIsMobileMenuOpen(false)}>Contact Us</a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;