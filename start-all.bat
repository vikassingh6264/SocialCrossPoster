@echo off
echo ========================================
echo  Social Media Cross-Poster
echo  Starting All Services
echo ========================================
echo.

echo [1/3] Checking if MySQL is running...
sc query MySQL80 | find "RUNNING" >nul
if errorlevel 1 (
    echo MySQL is not running. Please start MySQL first.
    echo Run: net start MySQL80
    pause
    exit /b 1
)
echo MySQL is running!
echo.

echo [2/3] Starting Backend (Spring Boot)...
echo Backend will run on http://localhost:8080
start "Backend Server" cmd /k "cd backend && mvn spring-boot:run"
echo Waiting for backend to start...
timeout /t 15 /nobreak >nul
echo.

echo [3/3] Starting Frontend (React + Vite)...
echo Frontend will run on http://localhost:5173
start "Frontend Server" cmd /k "cd frontend && npm run dev"
echo.

echo ========================================
echo  All Services Started!
echo ========================================
echo.
echo Backend:  http://localhost:8080
echo Frontend: http://localhost:5173
echo.
echo Press any key to open the application in your browser...
pause >nul

start http://localhost:5173

echo.
echo To stop the services, close the terminal windows.
echo.
pause
