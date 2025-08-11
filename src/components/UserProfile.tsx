import React, { useState } from 'react';
import { User } from '../types';
import { Star, Award, MapPin, Edit3, Save, X } from 'lucide-react';
import { GamificationService } from '../services/gamification';

interface UserProfileProps {
  user: User;
  onUpdateUser: (user: User) => void;
}

export const UserProfile: React.FC<UserProfileProps> = ({ user, onUpdateUser }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editedUser, setEditedUser] = useState<User>(user);

  const handleSave = () => {
    onUpdateUser(editedUser);
    setIsEditing(false);
  };

  const handleCancel = () => {
    setEditedUser(user);
    setIsEditing(false);
  };

  const pointsToNext = GamificationService.getPointsToNextLevel(user.points);
  const levelBenefits = GamificationService.getLevelBenefits(user.level);

  return (
    <div className="max-w-4xl mx-auto p-6">
      <div className="bg-white rounded-xl shadow-lg overflow-hidden">
        {/* Header */}
        <div className="bg-gradient-to-r from-orange-500 to-pink-500 p-6 text-white">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center">
                <span className="text-2xl">👤</span>
              </div>
              <div>
                <h1 className="text-2xl font-bold">{user.name}</h1>
                <p className="opacity-90">{user.email}</p>
                <div className="flex items-center space-x-2 mt-1">
                  <MapPin className="h-4 w-4" />
                  <span>{user.location.city}, {user.location.state}</span>
                </div>
              </div>
            </div>
            <button
              onClick={() => setIsEditing(!isEditing)}
              className="bg-white bg-opacity-20 hover:bg-opacity-30 p-2 rounded-lg transition-colors"
            >
              <Edit3 className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Gamification Stats */}
        <div className="p-6 border-b">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="text-center">
              <div className="text-3xl font-bold text-orange-500">{user.level}</div>
              <div className="text-sm text-gray-600">Level</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-blue-500">{user.points}</div>
              <div className="text-sm text-gray-600">Points</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-green-500">{user.adoptionHistory.length}</div>
              <div className="text-sm text-gray-600">Adoptions</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-purple-500">{user.badges.length}</div>
              <div className="text-sm text-gray-600">Badges</div>
            </div>
          </div>
          
          {/* Progress Bar */}
          <div className="mt-4">
            <div className="flex justify-between text-sm text-gray-600 mb-1">
              <span>Level {user.level}</span>
              <span>{pointsToNext} points to next level</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div 
                className="bg-gradient-to-r from-orange-500 to-pink-500 h-2 rounded-full transition-all duration-300"
                style={{ width: `${((user.points % 100) / 100) * 100}%` }}
              ></div>
            </div>
          </div>
        </div>

        {/* Badges */}
        {user.badges.length > 0 && (
          <div className="p-6 border-b">
            <h3 className="text-lg font-semibold mb-4 flex items-center">
              <Award className="h-5 w-5 mr-2 text-yellow-500" />
              Badges Earned
            </h3>
            <div className="flex flex-wrap gap-3">
              {user.badges.map((badge) => (
                <div
                  key={badge.id}
                  className="bg-gradient-to-br from-yellow-100 to-yellow-200 p-3 rounded-lg text-center min-w-[100px]"
                  title={badge.description}
                >
                  <div className="text-2xl mb-1">{badge.icon}</div>
                  <div className="text-xs font-semibold text-gray-700">{badge.name}</div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Level Benefits */}
        {levelBenefits.length > 0 && (
          <div className="p-6 border-b">
            <h3 className="text-lg font-semibold mb-4 flex items-center">
              <Star className="h-5 w-5 mr-2 text-blue-500" />
              Your Level Benefits
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
              {levelBenefits.map((benefit, index) => (
                <div key={index} className="flex items-center text-sm text-gray-700">
                  <span className="text-green-500 mr-2">✓</span>
                  {benefit}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Lifestyle & Preferences */}
        <div className="p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold">Lifestyle & Preferences</h3>
            {isEditing && (
              <div className="flex space-x-2">
                <button
                  onClick={handleSave}
                  className="bg-green-500 text-white px-3 py-1 rounded-lg text-sm hover:bg-green-600 transition-colors flex items-center"
                >
                  <Save className="h-4 w-4 mr-1" />
                  Save
                </button>
                <button
                  onClick={handleCancel}
                  className="bg-gray-500 text-white px-3 py-1 rounded-lg text-sm hover:bg-gray-600 transition-colors flex items-center"
                >
                  <X className="h-4 w-4 mr-1" />
                  Cancel
                </button>
              </div>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Lifestyle */}
            <div>
              <h4 className="font-semibold text-gray-800 mb-3">Lifestyle</h4>
              <div className="space-y-3">
                <div>
                  <label className="text-sm text-gray-600">Living Space</label>
                  {isEditing ? (
                    <select
                      value={editedUser.lifestyle.livingSpace}
                      onChange={(e) => setEditedUser({
                        ...editedUser,
                        lifestyle: { ...editedUser.lifestyle, livingSpace: e.target.value as 'apartment' | 'house' | 'farm' }
                      })}
                      className="w-full mt-1 p-2 border rounded-lg"
                    >
                      <option value="apartment">Apartment</option>
                      <option value="house">House</option>
                      <option value="farm">Farm</option>
                    </select>
                  ) : (
                    <p className="capitalize font-medium">{user.lifestyle.livingSpace}</p>
                  )}
                </div>

                <div>
                  <label className="text-sm text-gray-600">Activity Level</label>
                  {isEditing ? (
                    <select
                      value={editedUser.lifestyle.activityLevel}
                      onChange={(e) => setEditedUser({
                        ...editedUser,
                        lifestyle: { ...editedUser.lifestyle, activityLevel: parseInt(e.target.value) as 1 | 2 | 3 | 4 | 5 }
                      })}
                      className="w-full mt-1 p-2 border rounded-lg"
                    >
                      <option value={1}>Very Low</option>
                      <option value={2}>Low</option>
                      <option value={3}>Moderate</option>
                      <option value={4}>High</option>
                      <option value={5}>Very High</option>
                    </select>
                  ) : (
                    <p className="font-medium">
                      {['Very Low', 'Low', 'Moderate', 'High', 'Very High'][user.lifestyle.activityLevel - 1]}
                    </p>
                  )}
                </div>

                <div>
                  <label className="text-sm text-gray-600">Has Children</label>
                  <p className="font-medium">{user.lifestyle.hasChildren ? 'Yes' : 'No'}</p>
                </div>

                <div>
                  <label className="text-sm text-gray-600">Has Other Pets</label>
                  <p className="font-medium">{user.lifestyle.hasOtherPets ? 'Yes' : 'No'}</p>
                </div>
              </div>
            </div>

            {/* Preferences */}
            <div>
              <h4 className="font-semibold text-gray-800 mb-3">Adoption Preferences</h4>
              <div className="space-y-3">
                <div>
                  <label className="text-sm text-gray-600">Preferred Animal Types</label>
                  <div className="flex flex-wrap gap-2 mt-1">
                    {user.preferences.animalTypes.map((type) => (
                      <span key={type} className="bg-blue-100 text-blue-800 px-2 py-1 rounded-full text-sm capitalize">
                        {type}
                      </span>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="text-sm text-gray-600">Size Preference</label>
                  <div className="flex flex-wrap gap-2 mt-1">
                    {user.preferences.sizePreference.map((size) => (
                      <span key={size} className="bg-green-100 text-green-800 px-2 py-1 rounded-full text-sm capitalize">
                        {size}
                      </span>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="text-sm text-gray-600">Age Range</label>
                  <p className="font-medium">
                    {user.preferences.ageRange.min} - {user.preferences.ageRange.max} years
                  </p>
                </div>

                <div>
                  <label className="text-sm text-gray-600">Max Adoption Fee</label>
                  <p className="font-medium">${user.preferences.maxAdoptionFee}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};