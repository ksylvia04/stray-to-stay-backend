import React, { useState } from 'react';
import { X, FileText, Send } from 'lucide-react';
import { Animal, ApplicationResponse } from '../types';
import { applicationQuestions } from '../data/mockData';

interface AdoptionApplicationProps {
  animal: Animal;
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (responses: ApplicationResponse[]) => void;
}

export const AdoptionApplication: React.FC<AdoptionApplicationProps> = ({
  animal,
  isOpen,
  onClose,
  onSubmit
}) => {
  const [responses, setResponses] = useState<ApplicationResponse[]>(
    applicationQuestions.map(question => ({ question, answer: '' }))
  );
  const [currentStep, setCurrentStep] = useState(0);

  if (!isOpen) return null;

  const handleResponseChange = (index: number, answer: string) => {
    const newResponses = [...responses];
    newResponses[index].answer = answer;
    setResponses(newResponses);
  };

  const handleNext = () => {
    if (currentStep < applicationQuestions.length - 1) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handlePrevious = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleSubmit = () => {
    onSubmit(responses);
    onClose();
  };

  const isCurrentStepComplete = responses[currentStep]?.answer.trim().length > 0;
  const allStepsComplete = responses.every(r => r.answer.trim().length > 0);

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <div className="sticky top-0 bg-white border-b p-6 rounded-t-xl">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <FileText className="h-6 w-6 text-blue-500" />
              <div>
                <h2 className="text-xl font-bold text-gray-900">
                  Adoption Application
                </h2>
                <p className="text-gray-600">for {animal.name}</p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="p-2 hover:bg-gray-100 rounded-full transition-colors"
            >
              <X className="h-5 w-5 text-gray-600" />
            </button>
          </div>
          
          {/* Progress Bar */}
          <div className="mt-4">
            <div className="flex justify-between text-sm text-gray-600 mb-2">
              <span>Question {currentStep + 1} of {applicationQuestions.length}</span>
              <span>{Math.round(((currentStep + 1) / applicationQuestions.length) * 100)}% Complete</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div 
                className="bg-blue-500 h-2 rounded-full transition-all duration-300"
                style={{ width: `${((currentStep + 1) / applicationQuestions.length) * 100}%` }}
              ></div>
            </div>
          </div>
        </div>

        <div className="p-6">
          {/* Current Question */}
          <div className="mb-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-3">
              {applicationQuestions[currentStep]}
            </h3>
            <textarea
              value={responses[currentStep]?.answer || ''}
              onChange={(e) => handleResponseChange(currentStep, e.target.value)}
              placeholder="Please provide a detailed answer..."
              className="w-full p-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 resize-none"
              rows={4}
            />
          </div>

          {/* Navigation */}
          <div className="flex justify-between items-center">
            <button
              onClick={handlePrevious}
              disabled={currentStep === 0}
              className="px-4 py-2 text-gray-600 hover:text-gray-800 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              Previous
            </button>

            <div className="flex space-x-2">
              {applicationQuestions.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentStep(index)}
                  className={`w-3 h-3 rounded-full transition-colors ${
                    index === currentStep
                      ? 'bg-blue-500'
                      : responses[index]?.answer.trim()
                      ? 'bg-green-500'
                      : 'bg-gray-300'
                  }`}
                />
              ))}
            </div>

            {currentStep === applicationQuestions.length - 1 ? (
              <button
                onClick={handleSubmit}
                disabled={!allStepsComplete}
                className="bg-green-500 text-white px-6 py-2 rounded-lg font-semibold hover:bg-green-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex items-center"
              >
                <Send className="h-4 w-4 mr-2" />
                Submit Application
              </button>
            ) : (
              <button
                onClick={handleNext}
                disabled={!isCurrentStepComplete}
                className="bg-blue-500 text-white px-4 py-2 rounded-lg font-semibold hover:bg-blue-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                Next
              </button>
            )}
          </div>
        </div>

        {/* Application Summary (shown on last step) */}
        {currentStep === applicationQuestions.length - 1 && (
          <div className="border-t p-6 bg-gray-50">
            <h4 className="font-semibold text-gray-900 mb-3">Application Summary</h4>
            <div className="text-sm text-gray-600 space-y-2">
              <p>• All questions completed: {allStepsComplete ? '✅' : '❌'}</p>
              <p>• Animal: {animal.name} ({animal.breed})</p>
              <p>• Adoption Fee: ${animal.adoptionFee}</p>
              <p className="text-xs text-gray-500 mt-3">
                By submitting this application, you agree to our terms and conditions 
                and understand that this does not guarantee adoption.
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};