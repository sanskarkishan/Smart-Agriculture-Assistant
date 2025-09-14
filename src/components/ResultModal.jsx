import React from 'react';
import { X, CheckCircle, AlertCircle, Leaf, Zap } from 'lucide-react';

const ResultModal = ({ isOpen, onClose, result, type, isLoading, error }) => {
  if (!isOpen) return null;

  const isCropRecommendation = type === 'crop';
  const Icon = isCropRecommendation ? Leaf : Zap;
  const bgColor = isCropRecommendation ? 'bg-green-50' : 'bg-blue-50';
  const borderColor = isCropRecommendation ? 'border-green-200' : 'border-blue-200';
  const iconColor = isCropRecommendation ? 'text-green-600' : 'text-blue-600';

  return (
    <div className="fixed inset-0 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-hidden">
        {/* Modal Header */}
        <div className={`${bgColor} px-6 py-4 border-b ${borderColor}`}>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              {isLoading ? (
                <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-gray-600"></div>
              ) : error ? (
                <AlertCircle className="w-6 h-6 text-red-600" />
              ) : (
                <CheckCircle className={`w-6 h-6 ${iconColor}`} />
              )}
              <h3 className="text-xl font-bold text-gray-800">
                {isLoading 
                  ? 'Processing...' 
                  : error 
                    ? 'Error' 
                    : isCropRecommendation 
                      ? 'Crop Recommendation' 
                      : 'Fertilizer Recommendation'
                }
              </h3>
            </div>
            <button
              onClick={onClose}
              className="p-2 hover:bg-white/50 rounded-full transition-colors"
            >
              <X className="w-5 h-5 text-gray-600" />
            </button>
          </div>
        </div>

        {/* Modal Body */}
        <div className="p-6">
          {isLoading ? (
            <div className="text-center py-8">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-600 mx-auto mb-4"></div>
              <p className="text-lg font-medium text-gray-700">Analyzing your data...</p>
              <p className="text-sm text-gray-500 mt-2">This may take a few moments</p>
            </div>
          ) : error ? (
            <div className="text-center py-8">
              <AlertCircle className="w-16 h-16 text-red-500 mx-auto mb-4" />
              <p className="text-lg font-medium text-red-700 mb-2">Something went wrong</p>
              <p className="text-gray-600">{error}</p>
            </div>
          ) : result ? (
            <div className="space-y-6">
              {/* Result Display */}
              <div className="bg-gray-50 rounded-xl p-6 border-2 border-gray-200">
                <div className="flex items-center gap-3 mb-4">
                  <Icon className={`w-6 h-6 ${iconColor}`} />
                  <span className="font-semibold text-gray-700">Recommendation:</span>
                </div>
                <div className="bg-white rounded-lg p-4 border border-gray-200">
                  <p className="text-lg text-gray-800 leading-relaxed font-medium">
                    {result}
                  </p>
                </div>
              </div>

              {/* Additional Info */}
              <div className="bg-gradient-to-r from-gray-50 to-gray-100 rounded-xl p-4">
                <h4 className="font-semibold text-gray-700 mb-2">About this recommendation:</h4>
                <p className="text-sm text-gray-600 leading-relaxed">
                  {isCropRecommendation 
                    ? 'This recommendation is based on your soil conditions, environmental factors, and nutrient levels. The AI model analyzes multiple parameters to suggest the most suitable crop for optimal yield.'
                    : 'This fertilizer recommendation is optimized for your specific crop type, soil conditions, and current nutrient levels. The suggestion aims to maximize crop health and productivity.'
                  }
                </p>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-3 pt-4">
                <button
                  onClick={onClose}
                  className="flex-1 bg-gray-600 text-white py-3 px-4 rounded-lg hover:bg-gray-700 transition-colors font-medium"
                >
                  Close
                </button>
                <button
                  onClick={() => {
                    navigator.clipboard.writeText(result);
                    // You could add a toast notification here
                  }}
                  className="flex-1 bg-green-600 text-white py-3 px-4 rounded-lg hover:bg-green-700 transition-colors font-medium"
                >
                  Copy Result
                </button>
              </div>
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
};

export default ResultModal;
