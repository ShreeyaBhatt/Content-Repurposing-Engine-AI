@echo off
echo ===================================================
echo   TriNova Content Repurposing Engine AI Launcher
echo ===================================================
echo.
echo Starting FastAPI Backend...
start "TriNova Backend" cmd /k "cd backend && python main.py"

echo Starting React Frontend...
start "TriNova Frontend" cmd /k "cd frontend && npm run dev"

echo.
echo ===================================================
echo   Backend will run on http://127.0.0.1:8000
echo   Frontend will run on http://localhost:5173
echo ===================================================
echo.
pause
