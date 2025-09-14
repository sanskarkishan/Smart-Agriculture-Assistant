# Smart Agriculture Assistant

A modern React frontend application for crop and fertilizer recommendations using machine learning models.

## Features

- **Crop Recommendation**: Get the best crop recommendation based on soil nutrients (N, P, K) and environmental conditions
- **Fertilizer Recommendation**: Get optimized fertilizer suggestions based on soil type, crop type, and nutrient levels
- **Modern UI**: Beautiful, responsive interface built with React and Tailwind CSS
- **Real-time Predictions**: Fast ML model predictions via Flask API backend

## Project Structure

```
crop-fertilizer-frontend/
├── src/
│   ├── components/
│   │   ├── CropRecommendationForm.jsx
│   │   ├── FertilizerRecommendationForm.jsx
│   │   └── ResultDisplay.jsx
│   ├── services/
│   │   └── api.js
│   ├── App.jsx
│   └── main.jsx
├── backend/
│   ├── app.py
│   └── requirements.txt
└── README.md
```

## Prerequisites

- Node.js (v16 or higher)
- Python (v3.8 or higher)
- npm or yarn

## Installation & Setup

### 1. Frontend Setup

```bash
# Navigate to the frontend directory
cd crop-fertilizer-frontend

# Install dependencies
npm install

# Start the development server
npm run dev
```

The frontend will be available at `http://localhost:5173`

### 2. Backend Setup

```bash
# Navigate to the backend directory
cd crop-fertilizer-frontend/backend

# Install Python dependencies
pip install -r requirements.txt

# Make sure your dataset files are in the correct location
# Dataset/Crop_recommendation.csv
# Dataset/Fertilizer Prediction.csv

# Start the Flask API server
python app.py
```

The backend API will be available at `http://localhost:5000`

## Usage

### Crop Recommendation

1. Switch to the "Crop Recommendation" tab
2. Fill in the form with:
   - **Nitrogen (N) Level**: Soil nitrogen content
   - **Phosphorus (P) Level**: Soil phosphorus content
   - **Potassium (K) Level**: Soil potassium content
   - **Temperature**: Environmental temperature in °C
   - **Humidity**: Environmental humidity percentage
   - **Soil pH Level**: Soil pH value (0-14)
   - **Rainfall**: Rainfall amount in mm
3. Click "Get Crop Recommendation"
4. View the recommended crop for your conditions

### Fertilizer Recommendation

1. Switch to the "Fertilizer Recommendation" tab
2. Fill in the form with:
   - **Temperature**: Environmental temperature in °C
   - **Humidity**: Humidity level (0-1)
   - **Moisture**: Soil moisture level (0-1)
   - **Soil Type**: Select from Sandy, Loamy, Black, Red, Clayey
   - **Crop Type**: Select from various crop options
   - **Nitrogen Level**: Current nitrogen content
   - **Potassium Level**: Current potassium content
   - **Phosphorous Level**: Current phosphorous content
3. Click "Get Fertilizer Recommendation"
4. View the recommended fertilizer for your conditions

## Example Data

### Crop Recommendation Example
- N: 45, P: 55, K: 55
- Temperature: 36°C, Humidity: 60%
- pH: 8.2, Rainfall: 187mm
- **Result**: `['pigeonpeas'] is a best crop to grow in the farm`

### Fertilizer Recommendation Example
- Temperature: 26°C, Humidity: 0.5, Moisture: 0.6
- Soil Type: Black (2), Crop Type: Tobacco (3)
- Nitrogen: 10, Potassium: 15, Phosphorous: 6
- **Result**: `['DAP'] is a best fertilizer for the given conditions`

## API Endpoints

- `GET /api/health` - Health check
- `POST /api/predict-crop` - Get crop recommendation
- `POST /api/predict-fertilizer` - Get fertilizer recommendation

## Technologies Used

### Frontend
- React 18
- Vite
- Tailwind CSS
- Lucide React (Icons)
- Axios (HTTP client)

### Backend
- Flask
- scikit-learn
- pandas
- numpy
- Flask-CORS

## Development

### Running in Development Mode

1. Start the backend API:
   ```bash
   cd backend
   python app.py
   ```

2. Start the frontend development server:
   ```bash
   npm run dev
   ```

### Building for Production

```bash
# Build the frontend
npm run build

# Preview the production build
npm run preview
```

## Troubleshooting

### Common Issues

1. **API Connection Error**: Make sure the Flask backend is running on port 5000
2. **Dataset Not Found**: Ensure the CSV files are in the correct `Dataset/` directory
3. **CORS Issues**: The Flask app includes CORS headers, but ensure both servers are running

### Fallback Mode

If the backend API is not available, the frontend will automatically fall back to mock predictions based on simple rules.

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is open source and available under the MIT License.