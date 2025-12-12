import React from 'react';
import { ChevronDown } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <section id="home" className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://picsum.photos/seed/balochistanlandscape/1920/1080"
          alt="Balochistan Landscape"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/30 to-black/60"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
        <h2 className="text-lg md:text-xl font-medium text-baloch-gold tracking-widest uppercase mb-4 animate-fade-in-up">
          Welcome to the Land of Giants
        </h2>
        <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight drop-shadow-lg">
          Explore <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 to-baloch-gold">
            Balochistan
          </span>
        </h1>
        <p className="text-lg md:text-xl text-gray-200 mb-10 max-w-2xl mx-auto">
          Discover hidden canyons, pristine beaches, and ancient history in Pakistan's largest and most mysterious province.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href="#destinations"
            className="px-8 py-3 bg-baloch-gold text-white font-semibold rounded-full hover:bg-yellow-600 transition-all transform hover:scale-105 shadow-lg"
          >
            Top Destinations
          </a>
          <a
            href="#about"
            className="px-8 py-3 bg-transparent border-2 border-white text-white font-semibold rounded-full hover:bg-white hover:text-baloch-rock transition-all"
          >
            Learn More
          </a>
        </div>
      </div>

      {/* Scroll Down Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <a href="#about" className="text-white/70 hover:text-white">
          <ChevronDown size={32} />
        </a>
      </div>
    </section>
  );
};

export default Hero;