import React from 'react';
import { Heart, Phone, Mail, MapPin, Facebook, Instagram, Twitter } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-900 text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center mb-4">
              <Heart className="h-8 w-8 text-orange-500 mr-2" />
              <span className="text-2xl font-bold">PawHaven</span>
            </div>
            <p className="text-gray-400 mb-4">
              Connecting rescued animals with loving families since 2020. Every adoption saves two lives - the pet you adopt and the next one we can rescue.
            </p>
            <div className="flex space-x-4">
              <Facebook className="h-5 w-5 text-gray-400 hover:text-white cursor-pointer transition-colors" />
              <Instagram className="h-5 w-5 text-gray-400 hover:text-white cursor-pointer transition-colors" />
              <Twitter className="h-5 w-5 text-gray-400 hover:text-white cursor-pointer transition-colors" />
            </div>
          </div>
          
          <div>
            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li><a href="#adopt" className="text-gray-400 hover:text-white transition-colors">Adopt a Pet</a></li>
              <li><a href="#foster" className="text-gray-400 hover:text-white transition-colors">Foster</a></li>
              <li><a href="#volunteer" className="text-gray-400 hover:text-white transition-colors">Volunteer</a></li>
              <li><a href="#donate" className="text-gray-400 hover:text-white transition-colors">Donate</a></li>
              <li><a href="#success-stories" className="text-gray-400 hover:text-white transition-colors">Success Stories</a></li>
            </ul>
          </div>
          
          <div>
            <h3 className="text-lg font-semibold mb-4">Resources</h3>
            <ul className="space-y-2">
              <li><a href="#pet-care" className="text-gray-400 hover:text-white transition-colors">Pet Care Tips</a></li>
              <li><a href="#adoption-process" className="text-gray-400 hover:text-white transition-colors">Adoption Process</a></li>
              <li><a href="#faq" className="text-gray-400 hover:text-white transition-colors">FAQ</a></li>
              <li><a href="#events" className="text-gray-400 hover:text-white transition-colors">Events</a></li>
              <li><a href="#blog" className="text-gray-400 hover:text-white transition-colors">Blog</a></li>
            </ul>
          </div>
          
          <div id="contact">
            <h3 className="text-lg font-semibold mb-4">Contact Us</h3>
            <div className="space-y-2">
              <div className="flex items-center">
                <Phone className="h-4 w-4 mr-2 text-orange-500" />
                <span className="text-gray-400">(555) 123-PETS</span>
              </div>
              <div className="flex items-center">
                <Mail className="h-4 w-4 mr-2 text-orange-500" />
                <span className="text-gray-400">adopt@pawhaven.org</span>
              </div>
              <div className="flex items-center">
                <MapPin className="h-4 w-4 mr-2 text-orange-500" />
                <span className="text-gray-400">123 Pet Street, Animal City, AC 12345</span>
              </div>
            </div>
          </div>
        </div>
        
        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
          <p>&copy; 2024 PawHaven. All rights reserved. Made with ❤️ for animals in need.</p>
        </div>
      </div>
    </footer>
  );
};