import React from 'react';
import { CheckCircle, AlertCircle, Leaf, Zap } from 'lucide-react';

const ResultDisplay = ({ result, type, isLoading, error }) => {
  if (isLoading) {
    return (
      <div className="bg-white rounded-lg shadow-lg p-6 max-w-2xl mx-auto">
        <div className="flex items-center justify-center gap-3">
          <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-green-600"></div>
          <span className="text-lg font-medium text-gray-700">Processing your data...</span>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-white rounded-lg shadow-lg p-6 max-w-2xl mx-auto">
        <div className="flex items-center gap-3 text-red-600">
          <AlertCircle className="w-6 h-6" />
          <span className="text-lg font-medium">Error: {error}</span>
        </div>
      </div>
    );
  }

  if (!result) {
    return null;
  }

  const isCropRecommendation = type === 'crop';
  const Icon = isCropRecommendation ? Leaf : Zap;
  const bgColor = isCropRecommendation ? 'bg-green-50' : 'bg-blue-50';
  const borderColor = isCropRecommendation ? 'border-green-200' : 'border-blue-200';
  const iconColor = isCropRecommendation ? 'text-green-600' : 'text-blue-600';

  return (
    <div className={`${bgColor} rounded-lg shadow-lg p-6 max-w-2xl mx-auto border-2 ${borderColor}`}>
      <div className="flex items-center gap-3 mb-4">
        <CheckCircle className={`w-6 h-6 ${iconColor}`} />
        <h3 className="text-xl font-bold text-gray-800">
          {isCropRecommendation ? 'Crop Recommendation' : 'Fertilizer Recommendation'}
        </h3>
      </div>
      
      <div className="bg-white rounded-lg p-4 border border-gray-200">
        <div className="flex items-center gap-3 mb-3">
          <Icon className={`w-5 h-5 ${iconColor}`} />
          <span className="font-medium text-gray-700">Recommendation:</span>
        </div>
        <p className="text-lg text-gray-800 leading-relaxed">
          {result}
        </p>
      </div>
      
      <div className="mt-4 text-sm text-gray-600">
        <p>
          {isCropRecommendation 
            ? 'This recommendation is based on your soil conditions and environmental factors.'
            : 'This fertilizer recommendation is optimized for your specific crop and soil conditions.'
          }
        </p>
      </div>
    </div>
  );
};

export default ResultDisplay;
