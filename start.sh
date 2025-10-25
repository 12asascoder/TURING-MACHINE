#!/bin/bash

# TuringMind Startup Script
echo "🚀 Starting TuringMind Platform..."

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install Node.js 18+ first."
    exit 1
fi

# Check if Java is installed
if ! command -v java &> /dev/null; then
    echo "❌ Java is not installed. Please install Java 17+ first."
    exit 1
fi

# Check if Maven is installed
if ! command -v mvn &> /dev/null; then
    echo "❌ Maven is not installed. Please install Maven first."
    exit 1
fi

echo "✅ Prerequisites check passed"

# Install dependencies for all services
echo "📦 Installing dependencies..."

echo "Installing AI Service dependencies..."
cd ai-service
npm install
if [ $? -ne 0 ]; then
    echo "❌ Failed to install AI Service dependencies"
    exit 1
fi
cd ..

echo "Installing Server dependencies..."
cd server
npm install
if [ $? -ne 0 ]; then
    echo "❌ Failed to install Server dependencies"
    exit 1
fi
cd ..

echo "Installing Frontend dependencies..."
cd frontend
npm install
if [ $? -ne 0 ]; then
    echo "❌ Failed to install Frontend dependencies"
    exit 1
fi
cd ..

echo "Building Java Backend..."
cd backend-java
mvn clean install
if [ $? -ne 0 ]; then
    echo "❌ Failed to build Java Backend"
    exit 1
fi
cd ..

echo "✅ All dependencies installed successfully"

# Start services
echo "🎯 Starting services..."

# Start Java Backend
echo "Starting Java Backend on port 8080..."
cd backend-java
mvn exec:java -Dexec.mainClass=com.turingmind.Main &
JAVA_PID=$!
cd ..

# Wait a bit for Java to start
sleep 5

# Start AI Service
echo "Starting AI Service on port 3001..."
cd ai-service
npm run dev &
AI_PID=$!
cd ..

# Wait a bit for AI Service to start
sleep 3

# Start Middleware
echo "Starting Middleware on port 5001..."
cd server
npm run dev &
SERVER_PID=$!
cd ..

# Wait a bit for Middleware to start
sleep 3

# Start Frontend
echo "Starting Frontend on port 3000..."
cd frontend
npm run dev &
FRONTEND_PID=$!
cd ..

echo "🎉 All services started!"
echo ""
echo "📱 Access the application:"
echo "   Frontend: http://localhost:3000"
echo "   API: http://localhost:5001"
echo "   Java Backend: http://localhost:8080"
echo "   AI Service: http://localhost:3001"
echo ""
echo "🛑 To stop all services, press Ctrl+C"

# Function to cleanup on exit
cleanup() {
    echo ""
    echo "🛑 Stopping all services..."
    kill $JAVA_PID 2>/dev/null
    kill $AI_PID 2>/dev/null
    kill $SERVER_PID 2>/dev/null
    kill $FRONTEND_PID 2>/dev/null
    echo "✅ All services stopped"
    exit 0
}

# Set trap to cleanup on script exit
trap cleanup SIGINT SIGTERM

# Wait for user to stop
wait
