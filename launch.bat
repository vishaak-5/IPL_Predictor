@echo off
echo Booting up IPL Predictor Systems...

:: 1. Start the Python AI Engine in its own window
start "IPL AI Engine" cmd /k "cd backend && python app.py"

:: 2. Start the Vite React UI in its own window
start "IPL User Interface" cmd /k "cd frontend && npm run dev"

:: 3. Wait 3 seconds for the servers to warm up...
timeout /t 3 /nobreak > NUL

:: 4. Automatically open your default web browser to the app!
start http://localhost:5173