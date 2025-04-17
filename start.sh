#!/bin/bash

echo "Starting Parkinson's Disease Prediction System..."
echo

echo "Step 1: Setting up and starting the backend server..."
cd Backend
gnome-terminal -- bash -c "pip install -r requirements.txt && python Parkinson/Parkinson\'s_prediction.py && python app.py; exec bash" &

echo "Step 2: Setting up and starting the frontend server..."
cd ../Frontend
gnome-terminal -- bash -c "npm install && npm start; exec bash" &

echo
echo "The system is starting up. Please wait..."
echo "- Backend will be available at http://localhost:8000"
echo "- Frontend will be available at http://localhost:3000"
echo
echo "Note: A browser window should open automatically for the frontend when ready."
echo 