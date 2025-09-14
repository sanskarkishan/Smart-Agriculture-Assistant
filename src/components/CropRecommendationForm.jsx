import React, { useState, useEffect } from 'react';
import { Leaf, Thermometer, Droplets, Sun, CloudRain } from 'lucide-react';
import { useTheme } from '../contexts/ThemeContext';

const CropRecommendationForm = ({ onSubmit, resetKey }) => {
  const { isDark } = useTheme();
  const [formData, setFormData] = useState({
    N: '',
    P: '',
    K: '',
    temperature: '',
    humidity: '',
    ph: '',
    rainfall: ''
  });

  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    setFormData({
      N: '',
      P: '',
      K: '',
      temperature: '',
      humidity: '',
      ph: '',
      rainfall: ''
    });
  }, [resetKey]);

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
        N: parseFloat(formData.N),
        P: parseFloat(formData.P),
        K: parseFloat(formData.K),
        temperature: parseFloat(formData.temperature),
        humidity: parseFloat(formData.humidity),
        ph: parseFloat(formData.ph),
        rainfall: parseFloat(formData.rainfall)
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
        <Leaf className="w-8 h-8 text-green-600" />
        <h2 className={`text-2xl font-bold ${
          isDark ? 'text-white' : 'text-gray-800'
        }`}>Crop Recommendation</h2>
      </div>
      
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Nitrogen */}
          <div className="space-y-2">
            <label htmlFor="N" className={`block text-sm font-medium ${
              isDark ? 'text-gray-300' : 'text-gray-700'
            }`}>
              Nitrogen (N) Level
            </label>
            <input
              type="number"
              id="N"
              name="N"
              value={formData.N}
              onChange={handleInputChange}
              placeholder="e.g., 45"
              className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-colors ${
                isDark 
                  ? 'bg-slate-700 border-gray-600 text-white placeholder-gray-400 hover:placeholder-gray-300' 
                  : 'bg-white border-gray-300 text-gray-900 placeholder-gray-500 hover:placeholder-gray-700'
              }`}
              required
            />
          </div>

          {/* Phosphorus */}
          <div className="space-y-2">
            <label htmlFor="P" className={`block text-sm font-medium ${
              isDark ? 'text-gray-300' : 'text-gray-700'
            }`}>
              Phosphorus (P) Level
            </label>
            <input
              type="number"
              id="P"
              name="P"
              value={formData.P}
              onChange={handleInputChange}
              placeholder="e.g., 55"
              className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-colors ${
                isDark 
                  ? 'bg-slate-700 border-gray-600 text-white placeholder-gray-400 hover:placeholder-gray-300' 
                  : 'bg-white border-gray-300 text-gray-900 placeholder-gray-500 hover:placeholder-gray-700'
              }`}
              required
            />
          </div>

          {/* Potassium */}
          <div className="space-y-2">
            <label htmlFor="K" className={`block text-sm font-medium ${
              isDark ? 'text-gray-300' : 'text-gray-700'
            }`}>
              Potassium (K) Level
            </label>
            <input
              type="number"
              id="K"
              name="K"
              value={formData.K}
              onChange={handleInputChange}
              placeholder="e.g., 55"
              className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-colors ${
                isDark 
                  ? 'bg-slate-700 border-gray-600 text-white placeholder-gray-400 hover:placeholder-gray-300' 
                  : 'bg-white border-gray-300 text-gray-900 placeholder-gray-500 hover:placeholder-gray-700'
              }`}
              required
            />
          </div>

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
              placeholder="e.g., 36"
              step="0.1"
              className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-colors ${
                isDark 
                  ? 'bg-slate-700 border-gray-600 text-white placeholder-gray-400 hover:placeholder-gray-300' 
                  : 'bg-white border-gray-300 text-gray-900 placeholder-gray-500 hover:placeholder-gray-700'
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
              Humidity (%)
            </label>
            <input
              type="number"
              id="humidity"
              name="humidity"
              value={formData.humidity}
              onChange={handleInputChange}
              placeholder="e.g., 60"
              step="0.1"
              className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-colors ${
                isDark 
                  ? 'bg-slate-700 border-gray-600 text-white placeholder-gray-400 hover:placeholder-gray-300' 
                  : 'bg-white border-gray-300 text-gray-900 placeholder-gray-500 hover:placeholder-gray-700'
              }`}
              required
            />
          </div>

          {/* pH */}
          <div className="space-y-2">
            <label htmlFor="ph" className={`block text-sm font-medium ${
              isDark ? 'text-gray-300' : 'text-gray-700'
            }`}>
              Soil pH Level
            </label>
            <input
              type="number"
              id="ph"
              name="ph"
              value={formData.ph}
              onChange={handleInputChange}
              placeholder="e.g., 8.2"
              step="0.1"
              min="0"
              max="14"
              className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-colors ${
                isDark 
                  ? 'bg-slate-700 border-gray-600 text-white placeholder-gray-400 hover:placeholder-gray-300' 
                  : 'bg-white border-gray-300 text-gray-900 placeholder-gray-500 hover:placeholder-gray-700'
              }`}
              required
            />
          </div>

          {/* Rainfall */}
          <div className="space-y-2 md:col-span-2">
            <label htmlFor="rainfall" className={`block text-sm font-medium flex items-center gap-2 ${
              isDark ? 'text-gray-300' : 'text-gray-700'
            }`}>
              <CloudRain className="w-4 h-4" />
              Rainfall (mm)
            </label>
            <input
              type="number"
              id="rainfall"
              name="rainfall"
              value={formData.rainfall}
              onChange={handleInputChange}
              placeholder="e.g., 187"
              step="0.1"
              className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-colors ${
                isDark 
                  ? 'bg-slate-700 border-gray-600 text-white placeholder-gray-400 hover:placeholder-gray-300' 
                  : 'bg-white border-gray-300 text-gray-900 placeholder-gray-500 hover:placeholder-gray-700'
              }`}
              required
            />
          </div>
        </div>

        <button
          type="submit"
          disabled={isLoading}
          className="w-full bg-green-600 text-white py-3 px-4 rounded-md hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition-colors duration-200 flex items-center justify-center gap-2"
        >
          {isLoading ? (
            <>
              <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
              Analyzing...
            </>
          ) : (
            <>
              <Leaf className="w-4 h-4" />
              Get Crop Recommendation
            </>
          )}
        </button>
      </form>
    </div>
  );
};

export default CropRecommendationForm;
