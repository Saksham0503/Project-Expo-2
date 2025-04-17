from fastapi import FastAPI, HTTPException, File, UploadFile, Form, Request
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse, HTMLResponse
from fastapi.staticfiles import StaticFiles
from fastapi.templating import Jinja2Templates
from pydantic import BaseModel
import numpy as np
import pandas as pd
import joblib
import os
import uvicorn
import shutil
from pathlib import Path

# Define base directory
BASE_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
MODEL_PATH = os.path.join(BASE_DIR, 'model.pkl')
SCALER_PATH = os.path.join(BASE_DIR, 'scaler.pkl')
FEATURE_NAMES_PATH = os.path.join(BASE_DIR, 'feature_names.pkl')

# Initialize FastAPI app
app = FastAPI(
    title="Parkinson's Disease Prediction System",
    description="API for predicting Parkinson's disease from voice measurements",
    version="1.0.0"
)

# Setup for static files and frontend serving
STATIC_FOLDER = os.path.join(BASE_DIR, "backend", "static")
# Create the static directory if it doesn't exist
os.makedirs(STATIC_FOLDER, exist_ok=True)

# Setup HTML templates
templates = Jinja2Templates(directory=STATIC_FOLDER)

# Add CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # Allow all origins
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Mount static files directory
app.mount("/static", StaticFiles(directory=STATIC_FOLDER), name="static")

# Load model and scaler
try:
    model = joblib.load(MODEL_PATH)
    scaler = joblib.load(SCALER_PATH)
    feature_names = joblib.load(FEATURE_NAMES_PATH)
    print("Model, scaler, and feature names loaded successfully")
except Exception as e:
    model = None
    scaler = None
    feature_names = None
    print(f"Error loading model, scaler, or feature names: {e}")
    print("Please run Parkinson's_prediction.py first to train and save the model")

# Define the input data model
class ParkinsonInput(BaseModel):
    MDVP_Fo_Hz: float
    MDVP_Fhi_Hz: float
    MDVP_Flo_Hz: float
    MDVP_Jitter_percent: float
    MDVP_Jitter_Abs: float
    MDVP_RAP: float
    MDVP_PPQ: float
    Jitter_DDP: float
    MDVP_Shimmer: float
    MDVP_Shimmer_dB: float
    Shimmer_APQ3: float
    Shimmer_APQ5: float
    MDVP_APQ: float
    Shimmer_DDA: float
    NHR: float
    HNR: float
    RPDE: float
    DFA: float
    spread1: float
    spread2: float
    D2: float
    PPE: float

# Mapping between API field names and actual feature names
feature_mapping = {
    'MDVP_Fo_Hz': 'MDVP:Fo(Hz)',
    'MDVP_Fhi_Hz': 'MDVP:Fhi(Hz)',
    'MDVP_Flo_Hz': 'MDVP:Flo(Hz)',
    'MDVP_Jitter_percent': 'MDVP:Jitter(%)',
    'MDVP_Jitter_Abs': 'MDVP:Jitter(Abs)',
    'MDVP_RAP': 'MDVP:RAP',
    'MDVP_PPQ': 'MDVP:PPQ',
    'Jitter_DDP': 'Jitter:DDP',
    'MDVP_Shimmer': 'MDVP:Shimmer',
    'MDVP_Shimmer_dB': 'MDVP:Shimmer(dB)',
    'Shimmer_APQ3': 'Shimmer:APQ3',
    'Shimmer_APQ5': 'Shimmer:APQ5',
    'MDVP_APQ': 'MDVP:APQ',
    'Shimmer_DDA': 'Shimmer:DDA',
    'NHR': 'NHR',
    'HNR': 'HNR',
    'RPDE': 'RPDE',
    'DFA': 'DFA',
    'spread1': 'spread1',
    'spread2': 'spread2',
    'D2': 'D2',
    'PPE': 'PPE'
}

# Main route - serve the frontend
@app.get("/", response_class=HTMLResponse)
async def read_root(request: Request):
    # If the frontend build is available, serve index.html
    index_path = Path(STATIC_FOLDER) / "index.html"
    if index_path.exists():
        with open(index_path, "r") as f:
            html_content = f.read()
        return HTMLResponse(content=html_content)
    else:
        # If frontend is not built yet, show a message with instructions
        return HTMLResponse("""
        <html>
        <head>
            <title>Parkinson's Disease Prediction System</title>
            <style>
                body {
                    font-family: Arial, sans-serif;
                    margin: 0;
                    padding: 40px;
                    line-height: 1.6;
                }
                .container {
                    max-width: 800px;
                    margin: 0 auto;
                    padding: 20px;
                    background: #f8f9fa;
                    border-radius: 8px;
                    box-shadow: 0 2px 10px rgba(0,0,0,0.1);
                }
                h1 {
                    color: #1976d2;
                }
                code {
                    background: #e9ecef;
                    padding: 2px 5px;
                    border-radius: 4px;
                }
                .warning {
                    background: #fff3cd;
                    border-left: 4px solid #ffc107;
                    padding: 15px;
                    margin: 20px 0;
                }
                .success {
                    background: #d4edda;
                    border-left: 4px solid #28a745;
                    padding: 15px;
                    margin: 20px 0;
                }
                .endpoint {
                    margin: 20px 0;
                    background: #e7f5ff;
                    padding: 15px;
                    border-radius: 4px;
                }
            </style>
        </head>
        <body>
            <div class="container">
                <h1>Parkinson's Disease Prediction System</h1>
                <p>The API server is running successfully! However, the frontend static files have not been built yet.</p>
                
                <div class="warning">
                    <h3>Frontend Not Found</h3>
                    <p>To build and serve the frontend from this server:</p>
                    <ol>
                        <li>Build the React frontend: <code>cd Frontend && npm run build</code></li>
                        <li>Copy the build folder to the backend static directory: <code>cp -r build/* Backend/static/</code></li>
                        <li>Restart this server</li>
                    </ol>
                </div>
                
                <div class="success">
                    <h3>API Endpoints Available</h3>
                    <p>The following API endpoints are available:</p>
                </div>
                
                <div class="endpoint">
                    <h4>GET /api</h4>
                    <p>Welcome message and API information</p>
                </div>
                
                <div class="endpoint">
                    <h4>GET /api/health</h4>
                    <p>Check if the model and scaler are loaded</p>
                </div>
                
                <div class="endpoint">
                    <h4>GET /api/features</h4>
                    <p>Get information about the voice measurement features</p>
                </div>
                
                <div class="endpoint">
                    <h4>POST /api/predict</h4>
                    <p>Make a prediction with voice measurement data</p>
                </div>
                
                <div class="endpoint">
                    <h4>POST /api/predict/csv</h4>
                    <p>Upload a CSV file with multiple records for batch prediction</p>
                </div>
                
                <p>For more details, visit <a href="/docs">/docs</a> for the interactive API documentation.</p>
            </div>
        </body>
        </html>
        """)

# API welcome message
@app.get("/api")
def api_root():
    return {"message": "Welcome to Parkinson's Disease Prediction API"}

# Health check
@app.get("/api/health")
def health_check():
    return {
        "status": "healthy" if model is not None and scaler is not None else "unhealthy",
        "model_loaded": model is not None,
        "scaler_loaded": scaler is not None,
        "feature_names_loaded": feature_names is not None
    }

# Get feature information
@app.get("/api/features")
def get_features():
    feature_explanations = {
        'MDVP_Fo_Hz': 'Average vocal fundamental frequency',
        'MDVP_Fhi_Hz': 'Maximum vocal fundamental frequency',
        'MDVP_Flo_Hz': 'Minimum vocal fundamental frequency',
        'MDVP_Jitter_percent': 'Variation in fundamental frequency',
        'MDVP_Jitter_Abs': 'Absolute jitter measurement',
        'MDVP_RAP': 'Relative amplitude perturbation',
        'MDVP_PPQ': 'Five-point period perturbation quotient',
        'Jitter_DDP': 'Average absolute difference of differences',
        'MDVP_Shimmer': 'Local shimmer measurement',
        'MDVP_Shimmer_dB': 'Local shimmer in decibels',
        'Shimmer_APQ3': 'Three-point amplitude perturbation quotient',
        'Shimmer_APQ5': 'Five-point amplitude perturbation quotient',
        'MDVP_APQ': 'Amplitude perturbation quotient',
        'Shimmer_DDA': 'Average absolute differences between consecutive differences',
        'NHR': 'Noise-to-harmonics ratio',
        'HNR': 'Harmonics-to-noise ratio',
        'RPDE': 'Recurrence period density entropy',
        'DFA': 'Signal fractal scaling exponent',
        'spread1': 'First nonlinear measure of fundamental frequency variation',
        'spread2': 'Second nonlinear measure of fundamental frequency variation',
        'D2': 'Correlation dimension',
        'PPE': 'Pitch period entropy'
    }
    
    return {
        "features": list(feature_explanations.keys()),
        "explanations": feature_explanations
    }

# Make prediction
@app.post("/api/predict")
def predict(input_data: ParkinsonInput):
    if model is None or scaler is None:
        raise HTTPException(status_code=503, 
                          detail="Model not loaded. Please train the model first.")
    
    # Create input array with proper feature order
    input_array = []
    ordered_features = list(feature_names)
    
    # Map input fields to dataset feature names
    input_dict = {}
    for api_field, actual_field in feature_mapping.items():
        input_dict[actual_field] = getattr(input_data, api_field)
    
    # Create properly ordered input array
    for feature in ordered_features:
        input_array.append(input_dict.get(feature, 0.0))
    
    # Convert to numpy array and reshape for prediction
    input_array = np.array(input_array).reshape(1, -1)
    
    # Scale input
    scaled_input = scaler.transform(input_array)
    
    # Make prediction
    prediction = int(model.predict(scaled_input)[0])
    probability = float(model.predict_proba(scaled_input)[0][1])
    
    # Prepare response
    result = {
        "prediction": prediction,
        "probability": probability,
        "status": "Parkinson's Disease Detected" if prediction == 1 else "No Parkinson's Disease Detected",
        "confidence": f"{probability:.2%}" if prediction == 1 else f"{1-probability:.2%}"
    }
    
    return JSONResponse(content=result)

# Batch prediction from CSV
@app.post("/api/predict/csv")
async def predict_from_csv(file: UploadFile = File(...)):
    if model is None or scaler is None:
        raise HTTPException(status_code=503, 
                          detail="Model not loaded. Please train the model first.")
    
    try:
        # Read CSV file
        content = await file.read()
        df = pd.read_csv(pd.io.common.BytesIO(content))
        
        # Check if dataset has the required columns
        missing_columns = [col for col in feature_names if col not in df.columns]
        if missing_columns:
            return JSONResponse(
                status_code=400,
                content={"error": f"Missing columns in CSV: {missing_columns}"}
            )
        
        # Select only relevant features and ensure correct order
        input_data = df[feature_names].values
        
        # Scale input data
        scaled_input = scaler.transform(input_data)
        
        # Make predictions
        predictions = model.predict(scaled_input)
        probabilities = model.predict_proba(scaled_input)[:, 1]
        
        # Prepare results
        results = []
        for i in range(len(predictions)):
            results.append({
                "id": i + 1,
                "prediction": int(predictions[i]),
                "probability": float(probabilities[i]),
                "status": "Parkinson's Disease Detected" if predictions[i] == 1 else "No Parkinson's Disease Detected"
            })
        
        return JSONResponse(content={"results": results})
    
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

# Function to build and copy React frontend to static folder
def build_frontend():
    """Build the React frontend and copy to static folder."""
    frontend_dir = os.path.join(BASE_DIR, "Frontend")
    build_dir = os.path.join(frontend_dir, "build")
    
    # Check if Frontend directory exists
    if not os.path.exists(frontend_dir):
        print("Frontend directory not found. Cannot build frontend.")
        return False
    
    try:
        # Build the React app
        os.chdir(frontend_dir)
        os.system("npm run build")
        
        # Check if build directory was created
        if not os.path.exists(build_dir):
            print("Frontend build failed or build directory not found.")
            return False
        
        # Copy build files to static folder
        for item in os.listdir(build_dir):
            source = os.path.join(build_dir, item)
            dest = os.path.join(STATIC_FOLDER, item)
            if os.path.isdir(source):
                if os.path.exists(dest):
                    shutil.rmtree(dest)
                shutil.copytree(source, dest)
            else:
                shutil.copy2(source, dest)
        
        print("Frontend built and copied successfully to static folder!")
        return True
    
    except Exception as e:
        print(f"Error building frontend: {e}")
        return False
    finally:
        # Return to original directory
        os.chdir(BASE_DIR)

if __name__ == "__main__":
    print("Starting Parkinson's Disease Prediction System on http://localhost:8000")
    # Uncomment the following line to build the frontend before starting the server
    # build_frontend()
    uvicorn.run("app:app", host="localhost", port=8000, reload=True) 