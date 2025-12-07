#!/bin/bash

echo "========================================"
echo " Social Media Cross-Poster"
echo " Starting All Services"
echo "========================================"
echo ""

echo "[1/3] Checking if MySQL is running..."
if ! pgrep -x "mysqld" > /dev/null; then
    echo "MySQL is not running. Please start MySQL first."
    echo "Run: sudo service mysql start"
    exit 1
fi
echo "MySQL is running!"
echo ""

echo "[2/3] Starting Backend (Spring Boot)..."
echo "Backend will run on http://localhost:8080"
cd backend
mvn spring-boot:run &
BACKEND_PID=$!
echo "Backend PID: $BACKEND_PID"
cd ..
echo "Waiting for backend to start..."
sleep 15
echo ""

echo "[3/3] Starting Frontend (React + Vite)..."
echo "Frontend will run on http://localhost:5173"
cd frontend
npm run dev &
FRONTEND_PID=$!
echo "Frontend PID: $FRONTEND_PID"
cd ..
echo ""

echo "========================================"
echo " All Services Started!"
echo "========================================"
echo ""
echo "Backend:  http://localhost:8080"
echo "Frontend: http://localhost:5173"
echo ""
echo "Backend PID:  $BACKEND_PID"
echo "Frontend PID: $FRONTEND_PID"
echo ""
echo "To stop the services, run:"
echo "kill $BACKEND_PID $FRONTEND_PID"
echo ""
echo "Opening application in browser..."
sleep 3

# Try to open browser (works on most Linux systems)
if command -v xdg-open > /dev/null; then
    xdg-open http://localhost:5173
elif command -v open > /dev/null; then
    open http://localhost:5173
fi

wait
