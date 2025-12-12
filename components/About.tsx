import React from 'react';
import { Mountain, Sun, Compass } from 'lucide-react';

const About: React.FC = () => {
  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-baloch-gold font-bold tracking-wide uppercase text-sm mb-2">Discover</h2>
          <h3 className="text-3xl md:text-4xl font-bold text-baloch-rock">About Balochistan</h3>
          <div className="w-20 h-1 bg-baloch-teal mx-auto mt-4 rounded-full"></div>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <p className="text-gray-600 leading-relaxed text-lg">
              Balochistan is a land of dramatic contrasts, where rugged mountains meet the Arabian Sea, and ancient civilizations whisper through the winds of the desert. It is the largest province of Pakistan by area, covering over 40% of the country's landmass, yet it remains an unexplored jewel for many.
            </p>
            <p className="text-gray-600 leading-relaxed text-lg">
              From the cool juniper forests of Ziarat to the golden beaches of Kund Malir and the mystical mud volcanoes of Hingol, Balochistan offers an adventure unlike any other. It is a place for those who seek raw nature, deep culture, and solitude.
            </p>
            
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mt-8">
              <div className="flex flex-col items-center text-center p-4 bg-stone-50 rounded-lg">
                <Mountain className="text-baloch-teal mb-2 h-8 w-8" />
                <h4 className="font-semibold text-baloch-rock">Rugged Terrain</h4>
              </div>
              <div className="flex flex-col items-center text-center p-4 bg-stone-50 rounded-lg">
                <Sun className="text-baloch-gold mb-2 h-8 w-8" />
                <h4 className="font-semibold text-baloch-rock">Sunny Coastlines</h4>
              </div>
              <div className="flex flex-col items-center text-center p-4 bg-stone-50 rounded-lg">
                <Compass className="text-orange-500 mb-2 h-8 w-8" />
                <h4 className="font-semibold text-baloch-rock">Rich History</h4>
              </div>
            </div>
          </div>

          <div className="relative group">
            <div className="absolute -inset-4 bg-baloch-sand/50 rounded-xl transform rotate-2 group-hover:rotate-1 transition-transform"></div>
            <img
              src="https://picsum.photos/seed/balochistanmap/800/600"
              alt="Balochistan Culture"
              className="relative rounded-lg shadow-xl w-full h-auto object-cover transform -rotate-1 group-hover:rotate-0 transition-transform duration-500"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;