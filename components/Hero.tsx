import React from 'react';
import { motion as m, useScroll, useTransform } from 'framer-motion';

const motion = m as any;

const Hero: React.FC = () => {
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 1000], [0, 200]);

  return (
    <section className="relative h-screen w-full overflow-hidden flex items-center justify-center bg-hunter">
      {/* Background Overlay */}
      <div className="absolute inset-0 z-10 bg-hunter/30 mix-blend-multiply" />
      <div className="absolute inset-0 z-10 bg-black/20" />

      {/* Parallax Background Image */}
      <motion.div 
        style={{ translateY: y }}
        className="absolute inset-0 z-0"
      >
        <motion.div
           animate={{ scale: 1.1 }}
           transition={{ duration: 20, ease: "linear", repeat: Infinity, repeatType: "mirror" }}
           className="w-full h-full bg-cover bg-center"
           style={{ 
             backgroundImage: "url('/assets/grand-lobby.jpg')",
           }}
        />
      </motion.div>

      {/* Content */}
      <div className="relative z-20 text-center container mx-auto px-4 mt-16">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.3, ease: "easeOut" }}
        >
          <div className="flex flex-col items-center mb-6 space-y-2">
            <div className="w-[1px] h-12 bg-gold/80 mb-4"></div>
            <p className="text-gold tracking-[0.3em] uppercase text-xs md:text-sm font-bold">
              Est. 1931 &bull; Dubai &bull; Mumbai &bull; Delhi &bull; Panchjani 
            </p>
          </div>
          
          <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl text-white leading-tight mb-8 drop-shadow-lg">
            Bridging Tradition <br />
            <span className="italic font-light text-alabaster/90">& Modern Luxury</span>
          </h1>
          
          <motion.a
            href="#portfolio"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="inline-block px-12 py-4 border border-gold text-gold font-bold text-xs tracking-[0.2em] uppercase hover:bg-gold hover:text-hunter transition-all duration-500 ease-in-out backdrop-blur-sm"
          >
            Discover Our World
          </motion.a>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 2, delay: 1.5 }}
        className="absolute bottom-10 z-20 text-white/70 flex flex-col items-center"
      >
        <span className="font-serif italic text-sm mb-4">Scroll to Explore</span>
        <motion.div 
          animate={{ height: [0, 40, 0], y: [0, 0, 20], opacity: [0, 1, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          className="w-[1px] bg-gold"
        ></motion.div>
      </motion.div>
    </section>
  );
};

export default Hero;