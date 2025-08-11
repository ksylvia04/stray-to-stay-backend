import React from 'react';
import { Heart, MapPin, Calendar } from 'lucide-react';
import { Animal } from '../types/Animal';

interface AnimalCardProps {
  animal: Animal;
  onLearnMore: (animal: Animal) => void;
}

export const AnimalCard: React.FC<AnimalCardProps> = ({ animal, onLearnMore }) => {
  return (
    <div className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
      <div className="relative">
        <img
          src={animal.images[0]}
          alt={animal.name}
          className="w-full h-64 object-cover"
        />
        {animal.isAdopted && (
          <div className="absolute top-4 left-4 bg-green-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
            Adopted
          </div>
        )}
        <button className="absolute top-4 right-4 p-2 bg-white rounded-full shadow-md hover:bg-red-50 transition-colors group">
          <Heart className="h-5 w-5 text-gray-600 group-hover:text-red-500 transition-colors" />
        </button>
      </div>
      
      <div className="p-6">
        <div className="flex justify-between items-start mb-3">
          <div>
            <h3 className="text-xl font-bold text-gray-900">{animal.name}</h3>
            <p className="text-gray-600">{animal.breed}</p>
          </div>
          <div className="text-right">
            <p className="text-lg font-semibold text-orange-500">${animal.adoptionFee}</p>
            <p className="text-sm text-gray-500">adoption fee</p>
          </div>
        </div>
        
        <div className="flex items-center text-sm text-gray-600 mb-3 space-x-4">
          <span className="flex items-center">
            <Calendar className="h-4 w-4 mr-1" />
            {animal.age} year{animal.age !== 1 ? 's' : ''}
          </span>
          <span className="capitalize">{animal.size}</span>
          <span className="capitalize">{animal.gender}</span>
        </div>
        
        <p className="text-gray-700 mb-4 line-clamp-3">{animal.description}</p>
        
        <div className="flex flex-wrap gap-2 mb-4">
          {animal.personality.slice(0, 3).map((trait) => (
            <span
              key={trait}
              className="bg-blue-100 text-blue-800 px-2 py-1 rounded-full text-xs font-medium"
            >
              {trait}
            </span>
          ))}
        </div>
        
        <div className="flex items-center text-sm text-gray-600 mb-4">
          <MapPin className="h-4 w-4 mr-1" />
          {animal.location.city}, {animal.location.state}
        </div>
        
        <button
          onClick={() => onLearnMore(animal)}
          className="w-full bg-orange-500 text-white py-3 rounded-lg font-semibold hover:bg-orange-600 transition-colors"
          disabled={animal.isAdopted}
        >
          {animal.isAdopted ? 'Already Adopted' : 'Learn More'}
        </button>
      </div>
    </div>
  );
};