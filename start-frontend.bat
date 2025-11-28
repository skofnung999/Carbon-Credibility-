@echo off
echo ========================================
echo Starting Carbon Fraud Detection Frontend
echo ========================================
echo.
echo Installing dependencies...
call npm install
echo.
echo Starting development server...
echo Frontend will be available at http://localhost:3000
echo.
echo Press Ctrl+C to stop the server
echo ========================================
echo.

npm run dev
