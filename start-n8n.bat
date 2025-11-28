@echo off
echo ========================================
echo Starting n8n for Carbon Fraud Detection
echo ========================================
echo.
echo n8n will start on http://localhost:5678
echo.
echo After n8n starts:
echo 1. Import the workflow from .vscode/new.json
echo 2. Add your Groq API key
echo 3. Activate the workflow
echo.
echo Press Ctrl+C to stop n8n
echo ========================================
echo.

npx n8n
