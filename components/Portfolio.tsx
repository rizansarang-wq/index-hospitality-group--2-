import React from 'react';
import { motion as m } from 'framer-motion';
import { PortfolioItem } from '../types';

const motion = m as any;

const portfolioItems: PortfolioItem[] = [
  {
    id: 'leisure',
    category: 'Leisure Collection',
    title: 'Expansive Retreats',
    description: 'Expansive retreats in Goa, Panchgani, and Matheran designed for holistic rejuvenation.',
    properties: ['The Dhanhills', 'Peninsula Beach Resort'],
    image: '/assets/reception.jpg', 
  },
  {
    id: 'business',
    category: 'Business & Transit',
    title: 'Strategic Urban Assets',
    description: 'Strategic transit assets in Mumbai & Delhi aviation corridors providing efficiency and comfort.',
    properties: ['Ace Residency', 'Tara Hotel Dubai'],
    image: '/assets/tara-hotel.jpg', 
  },
  {
    id: 'medical',
    category: 'Restorative Sanctuaries',
    title: 'Healthcare Hospitality',
    description: 'Quiet, comfortable sanctuaries for healing. Bridging social impact with sustainable business near major medical hubs.',
    properties: ['Aura Index (near HNCII)'],
    // Updated image to something more serene/nature-focused rather than clinical
    image: 'https://images.unsplash.com/photo-1600210492493-0946911123ea?q=80&w=1000&auto=format&fit=crop',
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.3,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 60 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 1,
      ease: [0.16, 1, 0.3, 1], // Ultra-smooth cubic bezier
    },
  },
};

const Portfolio: React.FC = () => {
  return (
    <section id="portfolio" className="py-32 bg-alabaster-dark relative">
      <div className="container mx-auto px-6 md:px-12">
        <div className="flex flex-col items-center text-center mb-24">
          <span className="text-gold uppercase tracking-[0.2em] font-bold text-xs mb-6">Our Portfolio</span>
          <h2 className="font-serif text-5xl md:text-6xl text-hunter mb-4">The Strategic Verticals</h2>
          <div className="w-24 h-[1px] bg-gold/40 mt-6"></div>
        </div>

        <motion.div 
          className="grid grid-cols-1 md:grid-cols-3 gap-10"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
        >
          {portfolioItems.map((item) => (
            <motion.div
              key={item.id}
              variants={itemVariants}
              whileHover={{ y: -10 }}
              className="group relative flex flex-col h-full bg-alabaster border border-transparent hover:border-gold/30 transition-all duration-700 ease-out p-3"
            >
              {/* Image Container with Zoom Effect */}
              <div className="relative h-96 overflow-hidden">
                <div className="absolute inset-0 bg-hunter/10 mix-blend-multiply z-10 transition-opacity duration-700 group-hover:opacity-0"></div>
                <img 
                  src={item.image} 
                  alt={item.title} 
                  className="w-full h-full object-cover transform scale-100 group-hover:scale-110 transition-transform duration-[1.5s] ease-out filter grayscale-[30%] group-hover:grayscale-0"
                />
                <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-hunter/90 to-transparent z-20">
                    <span className="text-gold text-[10px] font-bold uppercase tracking-widest border border-gold/50 px-3 py-1 inline-block bg-hunter/50 backdrop-blur-sm">
                        {item.category}
                    </span>
                </div>
              </div>
              
              <div className="pt-8 pb-4 px-4 flex flex-col flex-grow text-center">
                <h3 className="font-serif text-3xl text-hunter mb-4 group-hover:text-gold transition-colors duration-500 italic">
                  {item.title}
                </h3>
                <p className="text-hunter/70 text-sm font-light leading-relaxed mb-8 flex-grow font-sans">
                  {item.description}
                </p>
                <div className="border-t border-gold/20 pt-6 mt-auto">
                  <p className="text-[9px] uppercase tracking-[0.2em] text-hunter/50 mb-3 font-bold">Key Assets</p>
                  <ul className="text-hunter font-medium text-sm space-y-2 font-serif italic">
                    {item.properties.map((prop, i) => (
                      <li key={i} className="flex items-center justify-center">
                        {prop}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Portfolio;