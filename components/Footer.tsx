import React from 'react';
import { Instagram, Facebook, Twitter, Mail, Phone, MapPin } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer id="contact" className="bg-baloch-rock text-white pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {/* Brand */}
          <div className="space-y-4">
            <h3 className="text-2xl font-bold">
              Explore<span className="text-baloch-gold">Balochistan</span>
            </h3>
            <p className="text-gray-400 text-sm leading-relaxed">
              Your ultimate guide to the unseen wonders of Pakistan. From the mountains of Ziarat to the shores of Gwadar, we help you discover the true beauty of this land.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-baloch-gold transition-colors"><Instagram size={20} /></a>
              <a href="#" className="text-gray-400 hover:text-baloch-gold transition-colors"><Facebook size={20} /></a>
              <a href="#" className="text-gray-400 hover:text-baloch-gold transition-colors"><Twitter size={20} /></a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-6">Quick Links</h4>
            <ul className="space-y-3">
              <li><a href="#home" className="text-gray-400 hover:text-white transition-colors">Home</a></li>
              <li><a href="#about" className="text-gray-400 hover:text-white transition-colors">About Us</a></li>
              <li><a href="#destinations" className="text-gray-400 hover:text-white transition-colors">Destinations</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Travel Policy</a></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-semibold mb-6">Contact Us</h4>
            <ul className="space-y-4">
              <li className="flex items-start">
                <MapPin className="text-baloch-gold mr-3 mt-1" size={18} />
                <span className="text-gray-400 text-sm">Tourism Dept, Quetta, Balochistan, Pakistan</span>
              </li>
              <li className="flex items-center">
                <Phone className="text-baloch-gold mr-3" size={18} />
                <span className="text-gray-400 text-sm">+92 300 1234567</span>
              </li>
              <li className="flex items-center">
                <Mail className="text-baloch-gold mr-3" size={18} />
                <span className="text-gray-400 text-sm">info@explorebalochistan.pk</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-700 mt-12 pt-8 text-center">
          <p className="text-gray-500 text-sm">
            &copy; {new Date().getFullYear()} Explore Balochistan. All rights reserved.
          </p>
          <p className="text-gray-600 text-xs mt-2">
            Images courtesy of Picsum (Placeholders).
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;