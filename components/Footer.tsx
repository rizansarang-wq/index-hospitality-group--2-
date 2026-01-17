import React from 'react';
import { Facebook, Linkedin, Instagram, Mail, MapPin } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer id="contact" className="bg-hunter text-alabaster pt-28 pb-12 border-t border-gold/20 font-sans relative overflow-hidden">
      {/* Decorative background element */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-gold/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 pointer-events-none"></div>

      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-24">
          
          {/* Brand Column */}
          <div className="space-y-8">
            <div className="flex items-center space-x-3">
              <img 
                src="/assets/logo.png" 
                alt="IHG Logo" 
                className="h-12 w-auto object-contain brightness-0 invert opacity-90"
              />
              <div className="flex flex-col">
                <span className="font-serif text-lg tracking-widest uppercase font-bold text-white/90">
                  Index Hospitality
                </span>
                <span className="text-[10px] tracking-[0.3em] text-gold uppercase opacity-80">
                  Since 1931
                </span>
              </div>
            </div>
            <p className="text-alabaster/60 text-sm leading-loose font-light max-w-xs">
              Combining the warmth of Indian heritage with the exacting standards of global luxury. A legacy of trust spanning nearly a century.
            </p>
            <div className="flex space-x-6 pt-2">
              <a href="#" className="text-alabaster/50 hover:text-gold transition-colors duration-300"><Linkedin size={18} /></a>
              <a href="#" className="text-alabaster/50 hover:text-gold transition-colors duration-300"><Instagram size={18} /></a>
              <a href="#" className="text-alabaster/50 hover:text-gold transition-colors duration-300"><Facebook size={18} /></a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="pt-2">
            <h4 className="text-gold font-bold uppercase tracking-[0.2em] text-xs mb-8">Navigation</h4>
            <ul className="space-y-4 text-sm text-alabaster/70 font-light tracking-wide">
              <li><a href="#legacy" className="hover:text-white hover:pl-2 transition-all duration-300">Our Legacy</a></li>
              <li><a href="#portfolio" className="hover:text-white hover:pl-2 transition-all duration-300">Strategic Portfolio</a></li>
              <li><a href="#leadership" className="hover:text-white hover:pl-2 transition-all duration-300">Leadership Team</a></li>
              <li><a href="#investors" className="hover:text-white hover:pl-2 transition-all duration-300">Investor Relations</a></li>
            </ul>
          </div>

          {/* Contact 1 */}
          <div className="pt-2">
             <h4 className="text-gold font-bold uppercase tracking-[0.2em] text-xs mb-8">Headquarters</h4>
             <div className="flex items-start space-x-4 text-sm text-alabaster/70 mb-6 font-light">
               <MapPin className="h-5 w-5 mt-1 flex-shrink-0 text-gold/80" />
               <p className="leading-relaxed">34 Western India House<br/>Sir P.M. Road, Fort C S T<br/>Mumbai - 400 001</p>
             </div>
             <div className="flex items-center space-x-4 text-sm text-alabaster/70 font-light">
               <Mail className="h-5 w-5 flex-shrink-0 text-gold/80" />
               <a href="mailto:info@indexhospitalitygroup.com" className="hover:text-white transition-colors decoration-gold underline-offset-4 hover:underline">
                 info@indexhospitalitygroup.com
               </a>
             </div>
          </div>

          {/* Legal / Secondary */}
           <div className="pt-2">
             <h4 className="text-gold font-bold uppercase tracking-[0.2em] text-xs mb-8">Governance</h4>
             <ul className="space-y-4 text-sm text-alabaster/70 font-light tracking-wide">
              <li><a href="#" className="hover:text-white transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Terms of Service</a></li>
              <li><a href="#" className="hover:text-white transition-colors">CSR Initiatives</a></li>
            </ul>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center text-[10px] text-alabaster/40 uppercase tracking-widest font-bold">
          <p>&copy; {new Date().getFullYear()} Index Hospitality Group.</p>
          <p className="mt-2 md:mt-0">Excellence in every detail.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;