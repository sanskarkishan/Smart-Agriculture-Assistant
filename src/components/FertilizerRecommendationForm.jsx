import React, { useState } from 'react';
import { Zap, Thermometer, Droplets, Sun, Wheat } from 'lucide-react';
import { useTheme } from '../contexts/ThemeContext';

const FertilizerRecommendationForm = ({ onSubmit }) => {
  const { isDark } = useTheme();
  const [formData, setFormData] = useState({
    temperature: '',
    humidity: '',
    moisture: '',
    soilType: '',
    cropType: '',
    nitrogen: '',
    potassium: '',
    phosphorous: ''
  });

  const [isLoading, setIsLoading] = useState(false);

  const soilTypes = [
    { value: 0, label: 'Sandy' },
    { value: 1, label: 'Loamy' },
    { value: 2, label: 'Black' },
    { value: 3, label: 'Red' },
    { value: 4, label: 'Clayey' }
  ];

  const cropTypes = [
    { value: 0, label: 'Maize' },
    { value: 1, label: 'Sugarcane' },
    { value: 2, label: 'Cotton' },
    { value: 3, label: 'Tobacco' },
    { value: 4, label: 'Paddy' },
    { value: 5, label: 'Barley' },
    { value: 6, label: 'Wheat' },
    { value: 7, label: 'Millets' },
    { value: 8, label: 'Oil seeds' },
    { value: 9, label: 'Pulses' },
    { value: 10, label: 'Ground Nuts' }
  ];

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    
    try {
      // Convert string values to numbers
      const numericData = {
        temperature: parseFloat(formData.temperature),
        humidity: parseFloat(formData.humidity),
        moisture: parseFloat(formData.moisture),
        soilType: parseInt(formData.soilType),
        cropType: parseInt(formData.cropType),
        nitrogen: parseFloat(formData.nitrogen),
        potassium: parseFloat(formData.potassium),
        phosphorous: parseFloat(formData.phosphorous)
      };
      
      await onSubmit(numericData);
    } catch (error) {
      console.error('Error submitting form:', error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className={`rounded-xl shadow-lg p-6 max-w-2xl mx-auto transition-colors duration-300 ${
      isDark 
        ? 'bg-slate-800/50 backdrop-blur-sm border border-slate-700' 
        : 'bg-white/80 backdrop-blur-sm border border-white/20'
    }`}>
      <div className="flex items-center gap-3 mb-6">
        <Zap className="w-8 h-8 text-blue-600" />
        <h2 className={`text-2xl font-bold ${
          isDark ? 'text-white' : 'text-gray-800'
        }`}>Fertilizer Recommendation</h2>
      </div>
      
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Temperature */}
          <div className="space-y-2">
            <label htmlFor="temperature" className={`block text-sm font-medium flex items-center gap-2 ${
              isDark ? 'text-gray-300' : 'text-gray-700'
            }`}>
              <Thermometer className="w-4 h-4" />
              Temperature (°C)
            </label>
            <input
              type="number"
              id="temperature"
              name="temperature"
              value={formData.temperature}
              onChange={handleInputChange}
              placeholder="e.g., 26"
              className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors ${
                isDark 
                  ? 'bg-slate-700 border-gray-600 text-white' 
                  : 'bg-white border-gray-300 text-gray-900'
              }`}
              required
            />
          </div>

          {/* Humidity */}
          <div className="space-y-2">
            <label htmlFor="humidity" className={`block text-sm font-medium flex items-center gap-2 ${
              isDark ? 'text-gray-300' : 'text-gray-700'
            }`}>
              <Droplets className="w-4 h-4" />
              Humidity
            </label>
            <input
              type="number"
              id="humidity"
              name="humidity"
              value={formData.humidity}
              onChange={handleInputChange}
              placeholder="e.g., 0.5"
              step="0.1"
              min="0"
              max="1"
              className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors ${
                isDark 
                  ? 'bg-slate-700 border-gray-600 text-white' 
                  : 'bg-white border-gray-300 text-gray-900'
              }`}
              required
            />
          </div>

          {/* Moisture */}
          <div className="space-y-2">
            <label htmlFor="moisture" className={`block text-sm font-medium flex items-center gap-2 ${
              isDark ? 'text-gray-300' : 'text-gray-700'
            }`}>
              <Sun className="w-4 h-4" />
              Moisture
            </label>
            <input
              type="number"
              id="moisture"
              name="moisture"
              value={formData.moisture}
              onChange={handleInputChange}
              placeholder="e.g., 0.6"
              step="0.1"
              min="0"
              max="1"
              className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors ${
                isDark 
                  ? 'bg-slate-700 border-gray-600 text-white' 
                  : 'bg-white border-gray-300 text-gray-900'
              }`}
              required
            />
          </div>

          {/* Soil Type */}
          <div className="space-y-2">
            <label htmlFor="soilType" className={`block text-sm font-medium ${
              isDark ? 'text-gray-300' : 'text-gray-700'
            }`}>
              Soil Type
            </label>
            <select
              id="soilType"
              name="soilType"
              value={formData.soilType}
              onChange={handleInputChange}
              className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors ${
                isDark 
                  ? 'bg-slate-700 border-gray-600 text-white' 
                  : 'bg-white border-gray-300 text-gray-900'
              }`}
              required
            >
              <option value="">Select Soil Type</option>
              {soilTypes.map((type) => (
                <option key={type.value} value={type.value}>
                  {type.label}
                </option>
              ))}
            </select>
          </div>

          {/* Crop Type */}
          <div className="space-y-2">
            <label htmlFor="cropType" className={`block text-sm font-medium flex items-center gap-2 ${
              isDark ? 'text-gray-300' : 'text-gray-700'
            }`}>
              <Wheat className="w-4 h-4" />
              Crop Type
            </label>
            <select
              id="cropType"
              name="cropType"
              value={formData.cropType}
              onChange={handleInputChange}
              className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors ${
                isDark 
                  ? 'bg-slate-700 border-gray-600 text-white' 
                  : 'bg-white border-gray-300 text-gray-900'
              }`}
              required
            >
              <option value="">Select Crop Type</option>
              {cropTypes.map((crop) => (
                <option key={crop.value} value={crop.value}>
                  {crop.label}
                </option>
              ))}
            </select>
          </div>

          {/* Nitrogen */}
          <div className="space-y-2">
            <label htmlFor="nitrogen" className={`block text-sm font-medium ${
              isDark ? 'text-gray-300' : 'text-gray-700'
            }`}>
              Nitrogen Level
            </label>
            <input
              type="number"
              id="nitrogen"
              name="nitrogen"
              value={formData.nitrogen}
              onChange={handleInputChange}
              placeholder="e.g., 10"
              className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors ${
                isDark 
                  ? 'bg-slate-700 border-gray-600 text-white' 
                  : 'bg-white border-gray-300 text-gray-900'
              }`}
              required
            />
          </div>

          {/* Potassium */}
          <div className="space-y-2">
            <label htmlFor="potassium" className={`block text-sm font-medium ${
              isDark ? 'text-gray-300' : 'text-gray-700'
            }`}>
              Potassium Level
            </label>
            <input
              type="number"
              id="potassium"
              name="potassium"
              value={formData.potassium}
              onChange={handleInputChange}
              placeholder="e.g., 15"
              className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors ${
                isDark 
                  ? 'bg-slate-700 border-gray-600 text-white' 
                  : 'bg-white border-gray-300 text-gray-900'
              }`}
              required
            />
          </div>

          {/* Phosphorous */}
          <div className="space-y-2">
            <label htmlFor="phosphorous" className={`block text-sm font-medium ${
              isDark ? 'text-gray-300' : 'text-gray-700'
            }`}>
              Phosphorous Level
            </label>
            <input
              type="number"
              id="phosphorous"
              name="phosphorous"
              value={formData.phosphorous}
              onChange={handleInputChange}
              placeholder="e.g., 6"
              className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors ${
                isDark 
                  ? 'bg-slate-700 border-gray-600 text-white' 
                  : 'bg-white border-gray-300 text-gray-900'
              }`}
              required
            />
          </div>
        </div>

        <button
          type="submit"
          disabled={isLoading}
          className="w-full bg-blue-600 text-white py-3 px-4 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition-colors duration-200 flex items-center justify-center gap-2"
        >
          {isLoading ? (
            <>
              <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
              Analyzing...
            </>
          ) : (
            <>
              <Zap className="w-4 h-4" />
              Get Fertilizer Recommendation
            </>
          )}
        </button>
      </form>
    </div>
  );
};

export default FertilizerRecommendationForm;
