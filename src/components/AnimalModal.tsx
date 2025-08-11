import React from 'react';
import { X, Heart, MapPin, Calendar, Shield } from 'lucide-react';
import { Animal } from '../types/Animal';

interface AnimalModalProps {
  animal: Animal | null;
  isOpen: boolean;
  onClose: () => void;
}

export const AnimalModal: React.FC<AnimalModalProps> = ({ animal, isOpen, onClose }) => {
  if (!isOpen || !animal) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        <div className="relative">
          <img
            src={animal.image}
            alt={animal.name}
            className="w-full h-80 object-cover rounded-t-xl"
          />
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2 bg-white rounded-full shadow-md hover:bg-gray-100 transition-colors"
          >
            <X className="h-5 w-5 text-gray-600" />
          </button>
          {animal.isAdopted && (
            <div className="absolute top-4 left-4 bg-green-500 text-white px-4 py-2 rounded-full font-semibold">
              Adopted
            </div>
          )}
        </div>
        
        <div className="p-8">
          <div className="flex flex-col md:flex-row justify-between items-start mb-6">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-2">{animal.name}</h2>
              <p className="text-xl text-gray-600 mb-4">{animal.breed}</p>
            </div>
            <div className="text-right">
              <p className="text-2xl font-bold text-orange-500">${animal.adoptionFee}</p>
              <p className="text-gray-500">adoption fee</p>
            </div>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
            <div className="text-center">
              <Calendar className="h-6 w-6 mx-auto text-blue-500 mb-2" />
              <p className="font-semibold">{animal.age} years</p>
              <p className="text-sm text-gray-600">Age</p>
            </div>
            <div className="text-center">
              <div className="h-6 w-6 mx-auto mb-2 bg-blue-500 rounded-full"></div>
              <p className="font-semibold capitalize">{animal.size}</p>
              <p className="text-sm text-gray-600">Size</p>
            </div>
            <div className="text-center">
              <Heart className="h-6 w-6 mx-auto text-blue-500 mb-2" />
              <p className="font-semibold capitalize">{animal.gender}</p>
              <p className="text-sm text-gray-600">Gender</p>
            </div>
            <div className="text-center">
              <MapPin className="h-6 w-6 mx-auto text-blue-500 mb-2" />
              <p className="font-semibold">Available</p>
              <p className="text-sm text-gray-600">Status</p>
            </div>
          </div>
          
          <div className="mb-6">
            <h3 className="text-xl font-bold text-gray-900 mb-3">About {animal.name}</h3>
            <p className="text-gray-700 leading-relaxed">{animal.description}</p>
          </div>
          
          <div className="mb-6">
            <h3 className="text-xl font-bold text-gray-900 mb-3">Personality</h3>
            <div className="flex flex-wrap gap-2">
              {animal.personality.map((trait) => (
                <span
                  key={trait}
                  className="bg-blue-100 text-blue-800 px-3 py-2 rounded-full font-medium"
                >
                  {trait}
                </span>
              ))}
            </div>
          </div>
          
          <div className="mb-6">
            <h3 className="text-xl font-bold text-gray-900 mb-3 flex items-center">
              <Shield className="h-5 w-5 mr-2 text-green-500" />
              Health Status
            </h3>
            <p className="text-gray-700">{animal.healthStatus}</p>
          </div>
          
          <div className="mb-6">
            <div className="flex items-center text-gray-600 mb-2">
              <MapPin className="h-5 w-5 mr-2" />
              <span>Location: {animal.location}</span>
            </div>
            <div className="flex items-center text-gray-600">
              <Calendar className="h-5 w-5 mr-2" />
              <span>Rescued: {new Date(animal.dateRescued).toLocaleDateString()}</span>
            </div>
          </div>
          
          {!animal.isAdopted && (
            <div className="flex flex-col sm:flex-row gap-4">
              <button className="flex-1 bg-orange-500 text-white py-4 rounded-lg font-semibold text-lg hover:bg-orange-600 transition-colors">
                Start Adoption Process
              </button>
              <button className="flex-1 border-2 border-blue-500 text-blue-500 py-4 rounded-lg font-semibold text-lg hover:bg-blue-500 hover:text-white transition-colors">
                Schedule Meet & Greet
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};