import React, { useState } from 'react';
import { X, Heart, CreditCard, Gift } from 'lucide-react';
import { Animal } from '../types';

interface DonationModalProps {
  animal?: Animal;
  isOpen: boolean;
  onClose: () => void;
  onDonate: (amount: number, type: 'one-time' | 'monthly' | 'sponsorship', animalId?: string) => void;
}

export const DonationModal: React.FC<DonationModalProps> = ({
  animal,
  isOpen,
  onClose,
  onDonate
}) => {
  const [donationType, setDonationType] = useState<'one-time' | 'monthly' | 'sponsorship'>('one-time');
  const [amount, setAmount] = useState(25);
  const [customAmount, setCustomAmount] = useState('');

  if (!isOpen) return null;

  const predefinedAmounts = [10, 25, 50, 100, 250];

  const handleDonate = () => {
    const finalAmount = customAmount ? parseFloat(customAmount) : amount;
    onDonate(finalAmount, donationType, animal?.id);
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-xl max-w-md w-full">
        <div className="p-6 border-b">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <Heart className="h-6 w-6 text-red-500" />
              <div>
                <h2 className="text-xl font-bold text-gray-900">
                  {animal ? `Support ${animal.name}` : 'Make a Donation'}
                </h2>
                <p className="text-gray-600">
                  {animal ? 'Help with care costs' : 'Support animal welfare'}
                </p>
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

        <div className="p-6">
          {animal && (
            <div className="flex items-center space-x-3 mb-6 p-3 bg-gray-50 rounded-lg">
              <img
                src={animal.images[0]}
                alt={animal.name}
                className="w-12 h-12 rounded-full object-cover"
              />
              <div>
                <h3 className="font-semibold">{animal.name}</h3>
                <p className="text-sm text-gray-600">{animal.breed}</p>
                {animal.sponsorshipAmount && (
                  <p className="text-sm text-green-600">
                    ${animal.sponsorshipAmount}/month suggested
                  </p>
                )}
              </div>
            </div>
          )}

          {/* Donation Type */}
          <div className="mb-6">
            <label className="block text-sm font-semibold text-gray-700 mb-3">
              Donation Type
            </label>
            <div className="grid grid-cols-1 gap-2">
              <button
                onClick={() => setDonationType('one-time')}
                className={`p-3 rounded-lg border-2 text-left transition-colors ${
                  donationType === 'one-time'
                    ? 'border-blue-500 bg-blue-50 text-blue-700'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                <div className="flex items-center space-x-2">
                  <CreditCard className="h-4 w-4" />
                  <span className="font-medium">One-time Donation</span>
                </div>
                <p className="text-sm text-gray-600 mt-1">Make a single donation</p>
              </button>

              <button
                onClick={() => setDonationType('monthly')}
                className={`p-3 rounded-lg border-2 text-left transition-colors ${
                  donationType === 'monthly'
                    ? 'border-blue-500 bg-blue-50 text-blue-700'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                <div className="flex items-center space-x-2">
                  <Heart className="h-4 w-4" />
                  <span className="font-medium">Monthly Donation</span>
                </div>
                <p className="text-sm text-gray-600 mt-1">Recurring monthly support</p>
              </button>

              {animal && (
                <button
                  onClick={() => setDonationType('sponsorship')}
                  className={`p-3 rounded-lg border-2 text-left transition-colors ${
                    donationType === 'sponsorship'
                      ? 'border-blue-500 bg-blue-50 text-blue-700'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <div className="flex items-center space-x-2">
                    <Gift className="h-4 w-4" />
                    <span className="font-medium">Sponsor {animal.name}</span>
                  </div>
                  <p className="text-sm text-gray-600 mt-1">
                    Monthly sponsorship until adopted
                  </p>
                </button>
              )}
            </div>
          </div>

          {/* Amount Selection */}
          <div className="mb-6">
            <label className="block text-sm font-semibold text-gray-700 mb-3">
              Amount
            </label>
            <div className="grid grid-cols-3 gap-2 mb-3">
              {predefinedAmounts.map((presetAmount) => (
                <button
                  key={presetAmount}
                  onClick={() => {
                    setAmount(presetAmount);
                    setCustomAmount('');
                  }}
                  className={`p-3 rounded-lg border-2 font-semibold transition-colors ${
                    amount === presetAmount && !customAmount
                      ? 'border-green-500 bg-green-50 text-green-700'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  ${presetAmount}
                </button>
              ))}
            </div>
            <input
              type="number"
              placeholder="Custom amount"
              value={customAmount}
              onChange={(e) => {
                setCustomAmount(e.target.value);
                setAmount(0);
              }}
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500"
            />
          </div>

          {/* Impact Message */}
          <div className="bg-green-50 border border-green-200 rounded-lg p-4 mb-6">
            <h4 className="font-semibold text-green-800 mb-2">Your Impact</h4>
            <p className="text-sm text-green-700">
              {donationType === 'sponsorship' && animal
                ? `Your sponsorship will help cover ${animal.name}'s daily care, medical needs, and comfort until they find their forever home.`
                : `Your ${donationType === 'monthly' ? 'monthly ' : ''}donation helps provide food, medical care, shelter, and love to animals in need.`
              }
            </p>
          </div>

          {/* Donate Button */}
          <button
            onClick={handleDonate}
            className="w-full bg-green-500 text-white py-3 rounded-lg font-semibold hover:bg-green-600 transition-colors flex items-center justify-center"
          >
            <Heart className="h-5 w-5 mr-2" />
            Donate ${customAmount || amount}
            {donationType === 'monthly' || donationType === 'sponsorship' ? '/month' : ''}
          </button>

          <p className="text-xs text-gray-500 text-center mt-3">
            Secure payment processing. Your donation is tax-deductible.
          </p>
        </div>
      </div>
    </div>
  );
};