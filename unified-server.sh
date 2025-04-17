#!/bin/bash

echo "Starting Parkinson's Disease Prediction System (Unified Server)..."
echo

echo "Step 1: Installing backend dependencies..."
cd Backend
pip install -r requirements.txt

echo "Step 2: Training the model (if needed)..."
python Parkinson/Parkinson\'s_prediction.py

echo "Step 3: Installing frontend dependencies..."
cd ../Frontend
npm install

echo "Step 4: Building the frontend..."
npm run build

echo "Step 5: Creating static directory for backend..."
cd ../Backend
mkdir -p static
rm -rf static/*

echo "Step 6: Copying frontend build to backend static folder..."
cp -r ../Frontend/build/* static/

echo "Step 7: Starting the unified server..."
echo
echo "The server will be available at: http://localhost:8000"
echo
python app.py 