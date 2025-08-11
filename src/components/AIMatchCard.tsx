import React from 'react';
import { Heart, Star, AlertCircle, CheckCircle } from 'lucide-react';
import { Animal, AIMatchResult } from '../types';
import { AIMatchingService } from '../services/aiMatching';

interface AIMatchCardProps {
  animal: Animal;
  matchResult: AIMatchResult;
  onViewDetails: (animal: Animal) => void;
  onStartChat: (animalId: string) => void;
}

export const AIMatchCard: React.FC<AIMatchCardProps> = ({
  animal,
  matchResult,
  onViewDetails,
  onStartChat
}) => {
  const matchInfo = AIMatchingService.getMatchLevel(matchResult.matchScore);

  return (
    <div className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
      <div className="relative">
        <img
          src={animal.images[0]}
          alt={animal.name}
          className="w-full h-64 object-cover"
        />
        <div className="absolute top-4 left-4 bg-white rounded-full px-3 py-1 shadow-md">
          <div className="flex items-center space-x-1">
            <Star className="h-4 w-4 text-yellow-500 fill-current" />
            <span className={`font-bold ${matchInfo.color}`}>
              {matchResult.matchScore}%
            </span>
          </div>
        </div>
        <div className={`absolute top-4 right-4 px-3 py-1 rounded-full text-white text-sm font-semibold ${
          matchResult.matchScore >= 75 ? 'bg-green-500' : 
          matchResult.matchScore >= 60 ? 'bg-yellow-500' : 'bg-red-500'
        }`}>
          {matchInfo.level}
        </div>
        <button className="absolute bottom-4 right-4 p-2 bg-white rounded-full shadow-md hover:bg-red-50 transition-colors group">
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
        
        <div className="mb-4">
          <p className={`text-sm font-medium ${matchInfo.color} mb-2`}>
            {matchInfo.description}
          </p>
          
          {matchResult.reasons.length > 0 && (
            <div className="mb-3">
              <h4 className="text-sm font-semibold text-green-700 mb-1 flex items-center">
                <CheckCircle className="h-4 w-4 mr-1" />
                Why it's a great match:
              </h4>
              <ul className="text-xs text-gray-600 space-y-1">
                {matchResult.reasons.slice(0, 2).map((reason, index) => (
                  <li key={index} className="flex items-start">
                    <span className="text-green-500 mr-1">•</span>
                    {reason}
                  </li>
                ))}
              </ul>
            </div>
          )}
          
          {matchResult.concerns && matchResult.concerns.length > 0 && (
            <div className="mb-3">
              <h4 className="text-sm font-semibold text-amber-700 mb-1 flex items-center">
                <AlertCircle className="h-4 w-4 mr-1" />
                Things to consider:
              </h4>
              <ul className="text-xs text-gray-600 space-y-1">
                {matchResult.concerns.slice(0, 1).map((concern, index) => (
                  <li key={index} className="flex items-start">
                    <span className="text-amber-500 mr-1">•</span>
                    {concern}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
        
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
        
        <div className="flex space-x-2">
          <button
            onClick={() => onViewDetails(animal)}
            className="flex-1 bg-orange-500 text-white py-2 rounded-lg font-semibold hover:bg-orange-600 transition-colors text-sm"
          >
            View Details
          </button>
          <button
            onClick={() => onStartChat(animal.id)}
            className="flex-1 border-2 border-blue-500 text-blue-500 py-2 rounded-lg font-semibold hover:bg-blue-500 hover:text-white transition-colors text-sm"
          >
            Chat with Rescuer
          </button>
        </div>
      </div>
    </div>
  );
};