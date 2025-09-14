import React, { useState } from 'react';
import CropRecommendationForm from './components/CropRecommendationForm';
import FertilizerRecommendationForm from './components/FertilizerRecommendationForm';
import ResultModal from './components/ResultModal';
import { predictCrop, predictFertilizer } from './services/api';
import { useTheme } from './contexts/ThemeContext';
import { Leaf, Zap, Home, Sun, Moon } from 'lucide-react';

function App() {
  const { theme, toggleTheme, isDark } = useTheme();
  const [activeTab, setActiveTab] = useState('crop');
  const [cropResult, setCropResult] = useState(null);
  const [fertilizerResult, setFertilizerResult] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [resetKey, setResetKey] = useState(0);

  const handleCropSubmit = async (data) => {
    setIsLoading(true);
    setError(null);
    setIsModalOpen(true);
    
    try {
      const result = await predictCrop(data);
      setCropResult(result);
    } catch (err) {
      setError('Failed to get crop recommendation. Please try again.');
      console.error('Crop prediction error:', err);
    } finally {
      setIsLoading(false);
    }
  };

  const handleFertilizerSubmit = async (data) => {
    setIsLoading(true);
    setError(null);
    setIsModalOpen(true);
    
    try {
      const result = await predictFertilizer(data);
      setFertilizerResult(result);
    } catch (err) {
      setError('Failed to get fertilizer recommendation. Please try again.');
      console.error('Fertilizer prediction error:', err);
    } finally {
      setIsLoading(false);
    }
  };

  const clearResults = () => {
    setCropResult(null);
    setFertilizerResult(null);
    setError(null);
    setIsModalOpen(false);
    setResetKey(prev => prev + 1); // This triggers the form reset
  };

  const closeModal = () => {
    setIsModalOpen(false);
  };

  return (
    <div className={`min-h-screen transition-colors duration-300 ${
      isDark 
        ? 'bg-gradient-to-br from-slate-900 to-slate-800' 
        : 'bg-gradient-to-br from-green-50 to-blue-50'
    }`}>
      {/* Header */}
      <header className={`shadow-lg transition-colors duration-300 ${
        isDark 
          ? 'bg-gradient-to-r from-slate-800 to-slate-700 border-b border-slate-600' 
          : 'bg-gradient-to-r from-green-600 to-blue-600'
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className={`flex items-center gap-2 backdrop-blur-sm rounded-xl p-3 ${
                isDark 
                  ? 'bg-slate-700/50 border border-slate-600' 
                  : 'bg-white/10'
              }`}>
                <Leaf className={`w-8 h-8 ${isDark ? 'text-green-400' : 'text-white'}`} />
                <Zap className={`w-6 h-6 ${isDark ? 'text-yellow-400' : 'text-yellow-300'}`} />
              </div>
              <div>
                <h1 className={`text-3xl font-bold ${
                  isDark ? 'text-white' : 'text-white'
                }`}>
                  Smart Agriculture Assistant
                </h1>
                <p className={`text-sm mt-1 ${
                  isDark ? 'text-slate-300' : 'text-green-100'
                }`}>
                  AI-Powered Crop & Fertilizer Recommendations for Optimal Yield
                </p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <button
                onClick={toggleTheme}
                className={`flex items-center gap-2 px-4 py-3 backdrop-blur-sm font-medium rounded-xl transition-all duration-200 ${
                  isDark 
                    ? 'bg-slate-700/50 text-white hover:bg-slate-600/50 border border-slate-600' 
                    : 'bg-white/20 text-white hover:bg-white/30 border border-white/20'
                }`}
                title={`Switch to ${isDark ? 'light' : 'dark'} mode`}
              >
                {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
                {isDark ? 'Light' : 'Dark'}
              </button>
              <button
                onClick={clearResults}
                className={`flex items-center gap-2 px-6 py-3 backdrop-blur-sm font-medium rounded-xl transition-all duration-200 ${
                  isDark 
                    ? 'bg-slate-700/50 text-white hover:bg-slate-600/50 border border-slate-600' 
                    : 'bg-white/20 text-white hover:bg-white/30 border border-white/20'
                }`}
              >
                <Home className="w-4 h-4" />
                Reset
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Tab Navigation */}
        <div className="flex justify-center mb-8">
          <div className={`rounded-xl p-1 shadow-lg transition-colors duration-300 ${
            isDark 
              ? 'bg-slate-800/50 backdrop-blur-sm border border-slate-700' 
              : 'bg-white/80 backdrop-blur-sm border border-white/20'
          }`}>
            <button
              onClick={() => setActiveTab('crop')}
              className={`px-6 py-3 rounded-md font-medium transition-colors ${
                activeTab === 'crop'
                  ? 'bg-green-600 text-white'
                  : isDark 
                    ? 'text-gray-300 hover:text-white' 
                    : 'text-gray-600 hover:text-gray-800'
              }`}
            >
              <div className="flex items-center gap-2">
                <Leaf className="w-4 h-4" />
                Crop Recommendation
              </div>
            </button>
            <button
              onClick={() => setActiveTab('fertilizer')}
              className={`px-6 py-3 rounded-md font-medium transition-colors ${
                activeTab === 'fertilizer'
                  ? 'bg-blue-600 text-white'
                  : isDark 
                    ? 'text-gray-300 hover:text-white' 
                    : 'text-gray-600 hover:text-gray-800'
              }`}
            >
              <div className="flex items-center gap-2">
                <Zap className="w-4 h-4" />
                Fertilizer Recommendation
              </div>
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="space-y-8">
          {activeTab === 'crop' && (
            <CropRecommendationForm onSubmit={handleCropSubmit} resetKey={resetKey} />
          )}

          {activeTab === 'fertilizer' && (
            <FertilizerRecommendationForm onSubmit={handleFertilizerSubmit} resetKey={resetKey} />
          )}
        </div>

        {/* Instructions */}
        <div className={`mt-12 rounded-xl shadow-lg p-6 max-w-4xl mx-auto transition-colors duration-300 ${
          isDark 
            ? 'bg-slate-800/50 backdrop-blur-sm border border-slate-700' 
            : 'bg-white/80 backdrop-blur-sm border border-white/20'
        }`}>
          <h3 className={`text-lg font-semibold mb-4 ${
            isDark ? 'text-white' : 'text-gray-800'
          }`}>How to Use</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h4 className="font-medium text-green-700 mb-2 flex items-center gap-2">
                <Leaf className="w-4 h-4" />
                Crop Recommendation
              </h4>
              <ul className={`text-sm space-y-1 ${
                isDark ? 'text-gray-300' : 'text-gray-600'
              }`}>
                <li>• Enter soil nutrient levels (N, P, K)</li>
                <li>• Input environmental conditions</li>
                <li>• Get the best crop recommendation</li>
                <li>• Based on your specific conditions</li>
              </ul>
            </div>
            <div>
              <h4 className="font-medium text-blue-700 mb-2 flex items-center gap-2">
                <Zap className="w-4 h-4" />
                Fertilizer Recommendation
              </h4>
              <ul className={`text-sm space-y-1 ${
                isDark ? 'text-gray-300' : 'text-gray-600'
              }`}>
                <li>• Select your soil and crop type</li>
                <li>• Enter current nutrient levels</li>
                <li>• Get optimized fertilizer advice</li>
                <li>• Maximize your crop yield</li>
              </ul>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className={`mt-16 transition-colors duration-300 ${
        isDark 
          ? 'bg-gradient-to-r from-slate-900 to-slate-800 border-t border-slate-700' 
          : 'bg-gradient-to-r from-gray-900 to-gray-800'
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Brand Section */}
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className={`flex items-center gap-2 rounded-lg p-2 ${
                  isDark 
                    ? 'bg-slate-700 border border-slate-600' 
                    : 'bg-green-600'
                }`}>
                  <Leaf className={`w-6 h-6 ${isDark ? 'text-green-400' : 'text-white'}`} />
                  <Zap className={`w-4 h-4 ${isDark ? 'text-yellow-400' : 'text-yellow-300'}`} />
                </div>
                <h3 className="text-xl font-bold text-white">Smart Agriculture</h3>
              </div>
              <p className={`text-sm leading-relaxed ${
                isDark ? 'text-slate-300' : 'text-gray-300'
              }`}>
                AI-powered recommendations for optimal crop selection and fertilizer management. 
                Maximize your agricultural yield with data-driven insights.
              </p>
            </div>

            {/* Features Section */}
            <div className="space-y-4">
              <h4 className="text-lg font-semibold text-white">Features</h4>
              <ul className={`space-y-2 text-sm ${
                isDark ? 'text-slate-300' : 'text-gray-300'
              }`}>
                <li className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                  Crop Recommendation
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                  Fertilizer Suggestion
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                  ML-Powered Predictions
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-yellow-500 rounded-full"></div>
                  Real-time Analysis
                </li>
              </ul>
            </div>

            {/* Contact Section */}
            <div className="space-y-4">
              <h4 className="text-lg font-semibold text-white">Developer</h4>
              <div className={`space-y-2 text-sm ${
                isDark ? 'text-slate-300' : 'text-gray-300'
              }`}>
                <p className="flex items-center gap-2">
                  <span className="text-green-400">👨‍💻</span>
                  Sanskar Kishan
                </p>
                <p className="flex items-center gap-2">
                  <span className="text-blue-400">🔬</span>
                  Machine Learning Engineer
                </p>
                <p className="flex items-center gap-2">
                  <span className="text-purple-400">🌱</span>
                  Agriculture Technology
                </p>
              </div>
            </div>
          </div>

          {/* Bottom Section */}
          <div className={`border-t mt-8 pt-8 ${
            isDark ? 'border-slate-700' : 'border-gray-700'
          }`}>
            <div className="flex flex-col md:flex-row justify-between items-center gap-4">
              <p className={`text-sm ${
                isDark ? 'text-slate-400' : 'text-gray-400'
              }`}>
                © {new Date().getFullYear()} Smart Agriculture Assistant. All rights reserved.
              </p>
              <p className={`text-sm ${
                isDark ? 'text-slate-400' : 'text-gray-400'
              }`}>
                Developed by <span className="text-green-400 font-medium">Sanskar Kishan</span>
              </p>
              <div className={`flex items-center gap-2 text-sm ${
                isDark ? 'text-slate-400' : 'text-gray-400'
              }`}>
                <span>Powered by</span>
                <span className="text-green-400 font-medium">Machine Learning</span>
              </div>
            </div>
          </div>
        </div>
      </footer>

      {/* Result Modal */}
      <ResultModal
        isOpen={isModalOpen}
        onClose={closeModal}
        result={activeTab === 'crop' ? cropResult : fertilizerResult}
        type={activeTab}
        isLoading={isLoading}
        error={error}
      />
    </div>
  );
}

export default App;
