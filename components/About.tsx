import React from 'react';
import { motion as m } from 'framer-motion';

const motion = m as any;

const About: React.FC = () => {
  return (
    <section id="legacy" className="py-32 bg-alabaster text-hunter relative overflow-hidden">
      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          
          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: "easeOut" }}
          >
            <div className="flex items-center space-x-4 mb-8">
              <span className="text-gold uppercase tracking-[0.2em] text-xs font-bold">The Legacy</span>
              <div className="h-[1px] w-16 bg-gold/50"></div>
            </div>
            
            <h2 className="font-serif text-5xl md:text-6xl leading-[1.1] mb-10 text-hunter">
              Almost a century of <br/><span className="italic text-hunter-light">uncompromising excellence.</span>
            </h2>
            
            <div className="space-y-6 text-lg text-hunter/80 font-light leading-relaxed">
              <p>
                Founded in 1931 by the Sheikh family, Index Hospitality Group (IHG) has evolved from a humble start in South Mumbai to a multinational leader. 
              </p>
              <p>
                Today, IHG stands as a bridge between tradition and modern luxury, ensuring that every guest experience reflects our core values of trust, warmth, and impeccable service.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-10 mt-14">
               <div className="border-l border-gold/40 pl-8">
                 <h4 className="font-serif text-2xl mb-3 text-hunter italic">Hybrid Revenue</h4>
                 <p className="text-sm text-hunter/60 tracking-wide uppercase">Balancing social impact with commercial stability.</p>
               </div>
               <div className="border-l border-gold/40 pl-8">
                 <h4 className="font-serif text-2xl mb-3 text-hunter italic">Organic Growth</h4>
                 <p className="text-sm text-hunter/60 tracking-wide uppercase">Strategic acquisition & methodical expansion.</p>
               </div>
            </div>
          </motion.div>

          {/* Image Grid / Visual */}
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, delay: 0.2 }}
            className="relative pl-8 pt-8"
          >
            {/* Background Accent */}
            <div className="absolute top-0 left-0 w-full h-full border border-gold/30 -translate-x-4 -translate-y-4 z-0"></div>

            <div className="relative z-10 grid grid-cols-2 gap-6">
              <img 
                src="https://images.unsplash.com/photo-1566665797739-1674de7a421a?q=80&w=1000&auto=format&fit=crop" 
                alt="Vintage Bombay Architecture" 
                className="w-full h-96 object-cover grayscale hover:grayscale-0 transition-all duration-1000 ease-in-out mt-12 border border-white/50"
              />
              <img 
                src="https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?q=80&w=1000&auto=format&fit=crop" 
                alt="Modern Luxury Hotel Interior" 
                className="w-full h-96 object-cover grayscale hover:grayscale-0 transition-all duration-1000 ease-in-out border border-white/50"
              />
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default About;