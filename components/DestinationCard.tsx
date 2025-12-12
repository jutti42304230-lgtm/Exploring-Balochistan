import React from 'react';
import { Destination } from '../types';
import { MapPin } from 'lucide-react';

interface Props {
  destination: Destination;
}

const DestinationCard: React.FC<Props> = ({ destination }) => {
  return (
    <div className="bg-white rounded-xl shadow-lg overflow-hidden group hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1">
      <div className="relative h-56 overflow-hidden">
        <img
          src={destination.imageUrl}
          alt={destination.name}
          className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
        />
        <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold text-baloch-rock uppercase tracking-wider">
          {destination.category}
        </div>
      </div>
      <div className="p-6">
        <div className="flex items-center text-baloch-teal text-sm font-medium mb-2">
          <MapPin size={16} className="mr-1" />
          <span>Balochistan</span>
        </div>
        <h3 className="text-xl font-bold text-baloch-rock mb-3 group-hover:text-baloch-gold transition-colors">
          {destination.name}
        </h3>
        <p className="text-gray-600 text-sm leading-relaxed mb-4">
          {destination.description}
        </p>
        <button className="text-baloch-teal font-semibold text-sm hover:text-baloch-gold flex items-center transition-colors">
          View Details &rarr;
        </button>
      </div>
    </div>
  );
};

export default DestinationCard;