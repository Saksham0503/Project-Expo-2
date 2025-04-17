# Parkinson's Disease Prediction System

A full-stack application for predicting Parkinson's disease based on voice measurements using machine learning.

## Overview

This project provides a professional system for predicting Parkinson's disease using voice measurement data. It includes:

- A machine learning model using Random Forest algorithm
- A backend API using FastAPI
- A React frontend with a form component and results page

## Project Structure

```
Project-Expo-2/
├── Backend/
│   ├── Parkinson/
│   │   └── Parkinson's_prediction.py  # ML model training script
│   ├── app.py                        # FastAPI backend
│   ├── static/                       # Static files for serving frontend
│   └── requirements.txt              # Python dependencies
├── Frontend/
│   ├── public/                       # Public assets
│   ├── src/
│   │   ├── assets/                   # Image assets
│   │   ├── components/               # React components
│   │   │   ├── Header.jsx
│   │   │   └── Footer.jsx
│   │   ├── pages/                    # React pages
│   │   │   ├── HomePage.jsx          # Landing page
│   │   │   ├── PredictionForm.jsx    # Form for data input
│   │   │   ├── ResultsPage.jsx       # Display prediction results
│   │   │   └── AboutPage.jsx         # Information about the tool
│   │   ├── App.js                    # Main React app
│   │   ├── index.js                  # Entry point
│   │   └── index.css                 # Global styles
│   └── package.json                  # npm dependencies
├── model.pkl                         # Trained ML model (created after training)
├── scaler.pkl                        # Feature scaler (created after training)
├── feature_names.pkl                 # Feature names (created after training)
├── start.bat                         # Windows startup script (separate servers)
├── start.sh                          # Unix/Linux startup script (separate servers)
├── run.bat                           # Windows quick-start script (separate servers)
├── run.sh                            # Unix/Linux quick-start script (separate servers)
├── unified-server.bat                # Windows script for unified server
└── unified-server.sh                 # Unix/Linux script for unified server
```

## Features

- **Machine Learning Model**: Random Forest classifier trained on the UCI Parkinson's Dataset
- **Professional UI**: Clean, responsive interface with Material UI components
- **Comprehensive Form**: Input all required voice measurements with explanations
- **Detailed Results**: Prediction outcome with probability score, confidence level, and visualization
- **Educational Content**: Information about Parkinson's disease and the prediction approach

## Quick Start Options

You have two options for running the application:

### Option 1: Unified Server (Recommended)

This option serves both frontend and backend from a single server on port 8000.

#### Windows
```
unified-server.bat
```

#### Linux/Mac
```
chmod +x unified-server.sh
./unified-server.sh
```

Then access the application at: http://localhost:8000

### Option 2: Separate Servers

This option runs the frontend on port 3000 and the backend on port 8000.

#### First-time Setup (with installation)

##### Windows
```
start.bat
```

##### Linux/Mac
```
chmod +x start.sh
./start.sh
```

#### Subsequent Runs (quick start)

##### Windows
```
run.bat
```

##### Linux/Mac
```
chmod +x run.sh
./run.sh
```

Then access the frontend at: http://localhost:3000 and the backend at: http://localhost:8000

## Manual Setup Instructions

If you prefer to start the servers manually:

### Backend

1. Navigate to the Backend directory:
   ```
   cd Backend
   ```

2. Install dependencies:
   ```
   pip install -r requirements.txt
   ```

3. Train the model:
   ```
   python Parkinson/Parkinson's_prediction.py
   ```

4. Start the API server:
   ```
   python app.py
   ```
   The API will be available at http://localhost:8000

### Frontend

1. Navigate to the Frontend directory:
   ```
   cd Frontend
   ```

2. Install dependencies:
   ```
   npm install
   ```

3. Start the development server:
   ```
   npm start
   ```
   The application will be available at http://localhost:3000

## API Endpoints

When using the unified server approach:
- `GET /api` - Welcome message
- `GET /api/health` - Check API health
- `GET /api/features` - Get information about voice measurement features
- `POST /api/predict` - Predict Parkinson's disease from voice measurements
- `POST /api/predict/csv` - Predict from CSV file with multiple records

When using separate servers:
- `GET /health` - Check API health
- `GET /features` - Get information about voice measurement features
- `POST /predict` - Predict Parkinson's disease from voice measurements
- `POST /predict/csv` - Predict from CSV file with multiple records

## Technology Stack

- **Backend**: Python, FastAPI, scikit-learn, pandas, numpy
- **Frontend**: React, Material UI, Chart.js
- **Machine Learning**: Random Forest, StandardScaler

## Dataset

The model is trained on the [UCI Parkinson's Disease Dataset](https://archive.ics.uci.edu/ml/datasets/parkinsons), which contains 22 voice measurements from 195 voice recordings, from 31 people (23 with Parkinson's disease).

## License

This project is licensed under the MIT License.

## Disclaimer

This tool is for educational and informational purposes only and is not intended to be a substitute for professional medical advice, diagnosis, or treatment. Always seek the advice of your physician or other qualified health provider with any questions you may have regarding a medical condition. 