import React, { Suspense } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Portfolio from './components/Portfolio';
import Leadership from './components/Leadership';
import Footer from './components/Footer';

// Loading fallback
const Loading: React.FC = () => (
  <div className="h-screen w-full flex items-center justify-center bg-hunter text-gold font-serif text-2xl animate-pulse">
    IHG
  </div>
);

const App: React.FC = () => {
  return (
    <Suspense fallback={<Loading />}>
      <div className="relative font-sans antialiased text-hunter selection:bg-gold selection:text-white">
        {/* Grain Texture Overlay */}
        <div className="fixed inset-0 pointer-events-none opacity-[0.08] z-50 bg-grain mix-blend-multiply"></div>
        
        <Navbar />
        <Hero />
        <About />
        <Portfolio />
        <Leadership />
        <Footer />
      </div>
    </Suspense>
  );
};

export default App;