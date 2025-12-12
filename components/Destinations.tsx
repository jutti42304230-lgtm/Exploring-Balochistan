import React, { useState } from 'react';
import { DESTINATIONS } from '../constants';
import DestinationCard from './DestinationCard';

const Destinations: React.FC = () => {
  const [filter, setFilter] = useState<string>('All');

  const categories = ['All', 'Mountain', 'Beach', 'Landmark', 'City'];

  const filteredDestinations = filter === 'All' 
    ? DESTINATIONS 
    : DESTINATIONS.filter(d => d.category === filter);

  return (
    <section id="destinations" className="py-20 bg-stone-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-baloch-gold font-bold tracking-wide uppercase text-sm mb-2">Wanderlust</h2>
          <h3 className="text-3xl md:text-4xl font-bold text-baloch-rock">Top Destinations</h3>
          <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
            From the turquoise waters of Astola to the snowy peaks of Ziarat, explore the unmissable spots.
          </p>
        </div>

        {/* Filter Buttons */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-6 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                filter === cat
                  ? 'bg-baloch-teal text-white shadow-lg'
                  : 'bg-white text-gray-600 hover:bg-baloch-sand hover:text-baloch-rock'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {filteredDestinations.map((dest) => (
            <DestinationCard key={dest.id} destination={dest} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Destinations;