import React, { useState } from 'react';
import { AlertTriangle, MapPin, Camera, Send, X } from 'lucide-react';
import { EmergencyRescue, Location } from '../types';

interface EmergencyRescueFormProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (rescue: Omit<EmergencyRescue, 'id' | 'reporterId' | 'submittedAt' | 'status'>) => void;
}

export const EmergencyRescueForm: React.FC<EmergencyRescueFormProps> = ({
  isOpen,
  onClose,
  onSubmit
}) => {
  const [formData, setFormData] = useState({
    location: {
      city: '',
      state: '',
      coordinates: { lat: 0, lng: 0 }
    } as Location,
    description: '',
    urgencyLevel: 'medium' as 'low' | 'medium' | 'high' | 'critical',
    images: [] as string[]
  });

  const [imageFiles, setImageFiles] = useState<File[]>([]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit({
      location: formData.location,
      description: formData.description,
      urgencyLevel: formData.urgencyLevel,
      images: formData.images
    });
    onClose();
    // Reset form
    setFormData({
      location: { city: '', state: '', coordinates: { lat: 0, lng: 0 } },
      description: '',
      urgencyLevel: 'medium',
      images: []
    });
    setImageFiles([]);
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    setImageFiles(prev => [...prev, ...files]);
    
    // In a real app, you would upload these to a server
    // For now, we'll create mock URLs
    const mockUrls = files.map((_, index) => 
      `https://images.pexels.com/photos/emergency-${Date.now()}-${index}.jpeg`
    );
    setFormData(prev => ({
      ...prev,
      images: [...prev.images, ...mockUrls]
    }));
  };

  const getUrgencyColor = (level: string) => {
    switch (level) {
      case 'low': return 'text-green-600 bg-green-100';
      case 'medium': return 'text-yellow-600 bg-yellow-100';
      case 'high': return 'text-orange-600 bg-orange-100';
      case 'critical': return 'text-red-600 bg-red-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <div className="sticky top-0 bg-white border-b p-6 rounded-t-xl">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <AlertTriangle className="h-6 w-6 text-red-500" />
              <div>
                <h2 className="text-xl font-bold text-gray-900">
                  Emergency Rescue Request
                </h2>
                <p className="text-gray-600">Report an animal in need of immediate help</p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="p-2 hover:bg-gray-100 rounded-full transition-colors"
            >
              <X className="h-5 w-5 text-gray-600" />
            </button>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          {/* Location */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              <MapPin className="h-4 w-4 inline mr-1" />
              Location
            </label>
            <div className="grid grid-cols-2 gap-4">
              <input
                type="text"
                placeholder="City"
                value={formData.location.city}
                onChange={(e) => setFormData(prev => ({
                  ...prev,
                  location: { ...prev.location, city: e.target.value }
                }))}
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500"
                required
              />
              <input
                type="text"
                placeholder="State"
                value={formData.location.state}
                onChange={(e) => setFormData(prev => ({
                  ...prev,
                  location: { ...prev.location, state: e.target.value }
                }))}
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500"
                required
              />
            </div>
          </div>

          {/* Urgency Level */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Urgency Level
            </label>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
              {(['low', 'medium', 'high', 'critical'] as const).map((level) => (
                <button
                  key={level}
                  type="button"
                  onClick={() => setFormData(prev => ({ ...prev, urgencyLevel: level }))}
                  className={`p-3 rounded-lg border-2 transition-colors capitalize ${
                    formData.urgencyLevel === level
                      ? `border-current ${getUrgencyColor(level)}`
                      : 'border-gray-200 text-gray-600 hover:border-gray-300'
                  }`}
                >
                  {level}
                </button>
              ))}
            </div>
          </div>

          {/* Description */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Description
            </label>
            <textarea
              value={formData.description}
              onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
              placeholder="Please describe the situation, animal condition, and any immediate dangers..."
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500 resize-none"
              rows={4}
              required
            />
          </div>

          {/* Photo Upload */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              <Camera className="h-4 w-4 inline mr-1" />
              Photos (Optional but helpful)
            </label>
            <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-gray-400 transition-colors">
              <input
                type="file"
                multiple
                accept="image/*"
                onChange={handleImageUpload}
                className="hidden"
                id="image-upload"
              />
              <label htmlFor="image-upload" className="cursor-pointer">
                <Camera className="h-8 w-8 text-gray-400 mx-auto mb-2" />
                <p className="text-gray-600">Click to upload photos</p>
                <p className="text-sm text-gray-500">PNG, JPG up to 10MB each</p>
              </label>
            </div>
            
            {imageFiles.length > 0 && (
              <div className="mt-3">
                <p className="text-sm text-gray-600 mb-2">
                  {imageFiles.length} photo(s) selected
                </p>
                <div className="flex flex-wrap gap-2">
                  {imageFiles.map((file, index) => (
                    <div key={index} className="bg-gray-100 px-3 py-1 rounded-full text-sm">
                      {file.name}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Emergency Notice */}
          <div className="bg-red-50 border border-red-200 rounded-lg p-4">
            <div className="flex items-start space-x-3">
              <AlertTriangle className="h-5 w-5 text-red-500 mt-0.5" />
              <div className="text-sm">
                <p className="font-semibold text-red-800 mb-1">Emergency Notice</p>
                <p className="text-red-700">
                  If this is a life-threatening emergency, please contact local animal control 
                  or emergency services immediately at 911. This form is for non-immediate 
                  rescue coordination.
                </p>
              </div>
            </div>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full bg-red-500 text-white py-3 rounded-lg font-semibold hover:bg-red-600 transition-colors flex items-center justify-center"
          >
            <Send className="h-5 w-5 mr-2" />
            Submit Rescue Request
          </button>
        </form>
      </div>
    </div>
  );
};