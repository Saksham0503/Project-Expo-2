#!/bin/bash

echo "Starting Parkinson's Disease Prediction System (Quick Start)..."
echo

echo "This script assumes you have already installed all dependencies and trained the model."
echo "If you haven't, please run start.sh instead."
echo

echo "Step 1: Starting the backend server..."
cd Backend && python app.py &
BACKEND_PID=$!

echo "Step 2: Starting the frontend server..."
cd ../Frontend && npm start &
FRONTEND_PID=$!

echo
echo "The system is starting up. Please wait..."
echo "- Backend will be available at http://localhost:8000"
echo "- Frontend will be available at http://localhost:3000"
echo
echo "Note: A browser window should open automatically for the frontend when ready."
echo
echo "Press Ctrl+C to stop both servers."

# Wait for user to press Ctrl+C
trap "kill $BACKEND_PID $FRONTEND_PID; exit" INT
wait 