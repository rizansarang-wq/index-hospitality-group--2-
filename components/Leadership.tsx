import React from 'react';
import { motion as m } from 'framer-motion';
import { Leader } from '../types';

const motion = m as any;

const leaders: Leader[] = [
  {
    name: 'Mr. Sharif Shaikh',
    title: 'Managing Director',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=1000&auto=format&fit=crop',
    bio: "A hospitality veteran with 25 years of industry leadership. Having entered the family business at age 15, he successfully navigated the corporate ladder to become the Managing Director of this rapidly expanding conglomerate."
  },
  {
    name: 'Mr. Sayyed Mohammed Salim',
    title: 'Director & CEO',
    image: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?q=80&w=1000&auto=format&fit=crop',
    bio: "A seasoned expert with 30+ years of hands-on experience in operations and strategic development. He brings a deep understanding of diverse market demands across Mumbai and Delhi."
  },
  {
    name: 'Mrs. Neetha',
    title: 'Director',
    image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=1000&auto=format&fit=crop',
  },
  {
    name: 'Mr. Basheer Ahamed',
    title: 'Director',
    image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=1000&auto=format&fit=crop',
  },
];

const Leadership: React.FC = () => {
  return (
    <section id="leadership" className="py-32 bg-alabaster text-hunter">
      <div className="container mx-auto px-6 md:px-12">
        <div className="flex flex-col md:flex-row justify-between items-end mb-24 border-b border-gold/30 pb-12">
          <div className="max-w-2xl">
             <div className="flex items-center space-x-4 mb-6">
              <span className="text-gold uppercase tracking-[0.2em] text-xs font-bold">The Leadership</span>
              <div className="h-[1px] w-12 bg-gold"></div>
            </div>
            <h2 className="font-serif text-5xl md:text-6xl leading-tight text-hunter">
              Stewards of a <span className="italic text-gold">timeless legacy.</span>
            </h2>
          </div>
          <p className="text-hunter/70 max-w-sm mt-8 md:mt-0 text-right md:text-left font-sans font-light text-sm leading-loose">
            Decades of operational excellence and diverse market expertise driving organic growth across international borders.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-x-10 gap-y-16">
          {leaders.map((leader, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: index * 0.15 }}
              className="group flex flex-col"
            >
              {/* Museum Style Image Container - Thin Gold Border */}
              <div className="relative mb-8 w-full aspect-[3/4] p-1 border border-gold/40">
                <div className="w-full h-full overflow-hidden bg-hunter/5 relative">
                  <div className="absolute inset-0 bg-hunter/20 group-hover:opacity-0 transition-opacity duration-700 z-10 mix-blend-multiply"></div>
                  <img 
                    src={leader.image} 
                    alt={leader.name} 
                    className="w-full h-full object-cover object-top filter grayscale group-hover:grayscale-0 transition-all duration-1000 ease-in-out"
                  />
                </div>
              </div>
              
              {/* Text Content */}
              <div className="flex flex-col flex-grow text-center md:text-left">
                <h3 className="font-serif text-2xl mb-2 text-hunter">
                  {leader.name}
                </h3>
                <p className="text-gold text-lg font-serif italic mb-4">
                  {leader.title}
                </p>
                {leader.bio && (
                  <p className="text-hunter/60 text-sm leading-relaxed font-sans font-light opacity-80 group-hover:opacity-100 transition-opacity duration-500">
                    {leader.bio}
                  </p>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Leadership;