@echo off
echo ========================================
echo Starting Mastersolis Infotech Website
echo ========================================
echo.

echo Checking if backend is already running...
tasklist /FI "IMAGENAME eq python.exe" 2>NUL | find /I /N "python.exe">NUL
if "%ERRORLEVEL%"=="0" (
    echo Backend might already be running
) else (
    echo Starting Backend Server...
    start "Backend Server" cmd /k "cd backend && python app.py"
    timeout /t 3 /nobreak >nul
)

echo.
echo Checking if frontend is already running...
tasklist /FI "IMAGENAME eq node.exe" 2>NUL | find /I /N "node.exe">NUL
if "%ERRORLEVEL%"=="0" (
    echo Frontend might already be running
) else (
    echo Starting Frontend Server...
    start "Frontend Server" cmd /k "cd frontend && npm start"
)

echo.
echo ========================================
echo Servers are starting...
echo Backend: http://localhost:5000
echo Frontend: http://localhost:3000
echo ========================================
echo.
echo Press any key to exit this window...
pause >nul
