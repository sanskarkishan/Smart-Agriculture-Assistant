# Smart Agriculture Assistant

A full-stack application for crop and fertilizer recommendations using machine learning, with a React frontend and Flask backend.

## Features

- **Crop Recommendation**: Suggests the best crop based on soil nutrients (N, P, K) and environmental conditions.
- **Fertilizer Recommendation**: Provides optimized fertilizer suggestions based on soil type, crop type, and nutrient levels.
- **Modern UI**: Responsive interface built with React and Tailwind CSS.
- **Real-time Predictions**: Fast ML model predictions via Flask API backend.
- **Fallback Mode**: Frontend uses mock predictions if backend is unavailable.
- **Reusable Components**: Modular React components for forms and result display.

## Project Structure

```
crop-fertilizer/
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
├── Dataset/
│   ├── Crop_recommendation.csv
│   └── Fertilizer Prediction.csv
└── README.md
```

## Prerequisites

- Node.js (v16+)
- Python (v3.8+)
- npm or yarn

## Installation & Setup

### Frontend

```bash
cd crop-fertilizer
npm install
npm run dev
```
Frontend runs at [http://localhost:5173](http://localhost:5173)

### Backend

```bash
cd crop-fertilizer/backend
pip install -r requirements.txt
python app.py
```
Backend API runs at [http://localhost:5000](http://localhost:5000)

> **Note:** Ensure `Crop_recommendation.csv` and `Fertilizer Prediction.csv` are present in the `Dataset/` folder.

## Usage

### Crop Recommendation

1. Go to the "Crop Recommendation" tab.
2. Enter:
   - Nitrogen (N), Phosphorus (P), Potassium (K)
   - Temperature (°C), Humidity (%)
   - Soil pH (0-14), Rainfall (mm)
3. Click "Get Crop Recommendation".
4. View the recommended crop.

### Fertilizer Recommendation

1. Go to the "Fertilizer Recommendation" tab.
2. Enter:
   - Temperature (°C), Humidity (0-1), Moisture (0-1)
   - Soil Type (Sandy, Loamy, Black, Red, Clayey)
   - Crop Type, Nitrogen, Potassium, Phosphorous
3. Click "Get Fertilizer Recommendation".
4. View the recommended fertilizer.

## Example Data

**Crop Recommendation**
- N: 45, P: 55, K: 55
- Temperature: 36°C, Humidity: 60%
- pH: 8.2, Rainfall: 187mm
- Result: `['pigeonpeas'] is a best crop to grow in the farm`

**Fertilizer Recommendation**
- Temperature: 26°C, Humidity: 0.5, Moisture: 0.6
- Soil Type: Black (2), Crop Type: Tobacco (3)
- Nitrogen: 10, Potassium: 15, Phosphorous: 6
- Result: `['DAP'] is a best fertilizer for the given conditions`

## API Endpoints

- `GET /api/health` — Health check
- `POST /api/predict-crop` — Crop recommendation
- `POST /api/predict-fertilizer` — Fertilizer recommendation

## Technologies

**Frontend:** React 18, Vite, Tailwind CSS, Lucide React, Axios  
**Backend:** Flask, scikit-learn, pandas, numpy, Flask-CORS

## Development

### Run in Development

1. Start backend:
   ```bash
   cd backend
   python app.py
   ```
2. Start frontend:
   ```bash
   npm run dev
   ```

### Build for Production

```bash
npm run build
npm run preview
```

## Troubleshooting

- **API Connection Error:** Ensure Flask backend runs on port 5000.
- **Dataset Not Found:** Place CSV files in `Dataset/`.
- **CORS Issues:** Flask app includes CORS headers; run both servers.

## Contributing

1. Fork the repo
2. Create a feature branch
3. Make changes & test
4. Submit a pull request

## License

MIT License