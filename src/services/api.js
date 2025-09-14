// API service for ML predictions
// This connects to the Flask backend API that runs the Python ML models

const API_BASE_URL = 'http://localhost:5000';

export const predictCrop = async (data) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/predict-crop`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(data),
    });
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    const result = await response.json();
    return result.prediction;
  } catch (error) {
    console.error('Error calling crop prediction API:', error);
    // Fallback to mock prediction if API is not available
    return getMockCropPrediction(data);
  }
};

export const predictFertilizer = async (data) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/predict-fertilizer`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(data),
    });
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    const result = await response.json();
    return result.prediction;
  } catch (error) {
    console.error('Error calling fertilizer prediction API:', error);
    // Fallback to mock prediction if API is not available
    return getMockFertilizerPrediction(data);
  }
};

// Mock predictions as fallback when API is not available
const getMockCropPrediction = (data) => {
  const { N, P, K, temperature, humidity, ph, rainfall } = data;
  
  // Simple mock logic based on your data patterns
  let crop = 'rice'; // default
  
  if (temperature > 30 && humidity > 50) {
    crop = 'pigeonpeas';
  } else if (temperature < 25 && rainfall > 200) {
    crop = 'rice';
  } else if (ph > 7 && N > 40) {
    crop = 'maize';
  } else if (temperature > 25 && temperature < 35) {
    crop = 'cotton';
  } else if (rainfall < 100) {
    crop = 'wheat';
  }
  
  return `['${crop}'] is a best crop to grow in the farm`;
};

const getMockFertilizerPrediction = (data) => {
  const { nitrogen, potassium, phosphorous } = data;
  
  // Simple mock logic based on nutrient levels
  let fertilizer = 'Urea'; // default
  
  if (nitrogen < 10) {
    fertilizer = 'Urea';
  } else if (phosphorous < 10) {
    fertilizer = 'DAP';
  } else if (potassium < 15) {
    fertilizer = '20-20';
  } else if (nitrogen > 15 && phosphorous > 15 && potassium > 20) {
    fertilizer = '17-17-17';
  } else {
    fertilizer = '14-35-14';
  }
  
  return `['${fertilizer}'] is a best fertilizer for the given conditions`;
};
