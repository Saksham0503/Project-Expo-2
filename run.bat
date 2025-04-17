@echo off
echo Starting Parkinson's Disease Prediction System (Quick Start)...
echo.

echo This script assumes you have already installed all dependencies and trained the model.
echo If you haven't, please run start.bat instead.
echo.

echo Step 1: Starting the backend server...
start cmd /k "cd Backend && python app.py"

echo Step 2: Starting the frontend server...
start cmd /k "cd Frontend && npm start"

echo.
echo The system is starting up. Please wait...
echo - Backend will be available at http://localhost:8000
echo - Frontend will be available at http://localhost:3000
echo.
echo Note: A browser window should open automatically for the frontend when ready.
echo. 