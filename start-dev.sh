#!/bin/bash

# Ecom Clothes - Development Startup Script
# This script starts both the Flask backend and React frontend

echo "🚀 Starting Ecom Clothes Development Environment..."

# Check if Python is installed
if ! command -v python &> /dev/null; then
    echo "❌ Python is not installed. Please install Python 3.8+ first."
    exit 1
fi

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install Node.js 16+ first."
    exit 1
fi

# Check if npm is installed
if ! command -v npm &> /dev/null; then
    echo "❌ npm is not installed. Please install npm first."
    exit 1
fi

echo "✅ Prerequisites check passed"

# Install Python dependencies if requirements.txt exists
if [ -f "requirements.txt" ]; then
    echo "📦 Installing Python dependencies..."
    pip install -r requirements.txt
    if [ $? -ne 0 ]; then
        echo "❌ Failed to install Python dependencies"
        exit 1
    fi
    echo "✅ Python dependencies installed"
else
    echo "⚠️  requirements.txt not found, skipping Python dependency installation"
fi

# Install Node.js dependencies if package.json exists
if [ -f "package.json" ]; then
    echo "📦 Installing Node.js dependencies..."
    npm install
    if [ $? -ne 0 ]; then
        echo "❌ Failed to install Node.js dependencies"
        exit 1
    fi
    echo "✅ Node.js dependencies installed"
else
    echo "⚠️  package.json not found, skipping Node.js dependency installation"
fi

# Initialize database if init_db.py exists
if [ -f "init_db.py" ]; then
    echo "🗄️  Initializing database..."
    python init_db.py
    if [ $? -ne 0 ]; then
        echo "❌ Failed to initialize database"
        exit 1
    fi
    echo "✅ Database initialized"
else
    echo "⚠️  init_db.py not found, skipping database initialization"
fi

echo ""
echo "🎉 Setup complete! Starting servers..."
echo ""
echo "📱 React Frontend: http://localhost:3000"
echo "🔧 Flask Backend: http://localhost:5000"
echo ""
echo "Press Ctrl+C to stop both servers"
echo ""

# Function to cleanup background processes
cleanup() {
    echo ""
    echo "🛑 Stopping servers..."
    kill $BACKEND_PID $FRONTEND_PID 2>/dev/null
    exit 0
}

# Set up signal handlers
trap cleanup SIGINT SIGTERM

# Start Flask backend in background
echo "🔧 Starting Flask backend..."
python run.py &
BACKEND_PID=$!

# Wait a moment for backend to start
sleep 2

# Start React frontend in background
echo "📱 Starting React frontend..."
npm run dev &
FRONTEND_PID=$!

# Wait for both processes
wait $BACKEND_PID $FRONTEND_PID
