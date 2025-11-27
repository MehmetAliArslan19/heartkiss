import React, { useState, useEffect } from 'react';

// --- Components ---

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-white shadow-sm py-4' : 'bg-transparent py-6'}`}>
      <div className="container mx-auto px-4 flex justify-between items-center">
        <div className="flex items-center gap-3">
          <img 
            src="kuromi-sitting-on-the-floor-1-removebg-preview.png"
            alt="Kuromi logo" 
            className="h-12 w-12 object-contain" 
          />
          <span className={`text-3xl font-bold tracking-tighter ${isScrolled ? 'text-gray-900' : 'text-pink-500'}`}>
            heartkiss
          </span>
        </div>
      </div>
    </nav>
  );
};

const Hero = () => (
  <div className="relative h-screen w-full bg-black overflow-hidden">
    
    <div className="relative h-full container mx-auto px-4 flex flex-col justify-center items-center">
      {/* Subtle glow effect in the center */}
      <div className="w-1/2 h-1/2 rounded-full blur-[100px] bg-pink-500/10 transition-all duration-1000">
        {/* Intentionally empty for the glow */}
      </div>
    </div>
  </div>
);

// --- Main App ---

export default function HeartKissApp() {
  return (
    <div className="font-sans text-gray-900 bg-black min-h-screen flex flex-col">
      <Navbar />
      
      <Hero />

      {/* Main Content - Restored to the empty placeholder */}
      <main className="flex-grow container mx-auto px-4 py-24 min-h-[50vh] flex items-center justify-center bg-black">
        <div className="w-full max-w-4xl h-96 border-2 border-dashed border-pink-500/50 rounded-3xl flex items-center justify-center p-8">
           <p className="text-pink-500/70 font-mono text-lg">--- Content Area Placeholder ---</p>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-black text-gray-900 py-12 border-t border-pink-500/20">
        <div className="container mx-auto px-4 flex justify-center">
          <span className="text-2xl font-bold tracking-tight text-pink-500">
            heartkiss
          </span>
        </div>
      </footer>
    </div>
  );
}