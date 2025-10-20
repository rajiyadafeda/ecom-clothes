@echo off
REM Ecom Clothes - Development Startup Script (Windows)
REM This script starts both the Flask backend and React frontend

echo 🚀 Starting Ecom Clothes Development Environment...

REM Check if Python is installed
python --version >nul 2>&1
if errorlevel 1 (
    echo ❌ Python is not installed. Please install Python 3.8+ first.
    pause
    exit /b 1
)

REM Check if Node.js is installed
node --version >nul 2>&1
if errorlevel 1 (
    echo ❌ Node.js is not installed. Please install Node.js 16+ first.
    pause
    exit /b 1
)

REM Check if npm is installed
npm --version >nul 2>&1
if errorlevel 1 (
    echo ❌ npm is not installed. Please install npm first.
    pause
    exit /b 1
)

echo ✅ Prerequisites check passed

REM Install Python dependencies if requirements.txt exists
if exist requirements.txt (
    echo 📦 Installing Python dependencies...
    pip install -r requirements.txt
    if errorlevel 1 (
        echo ❌ Failed to install Python dependencies
        pause
        exit /b 1
    )
    echo ✅ Python dependencies installed
) else (
    echo ⚠️  requirements.txt not found, skipping Python dependency installation
)

REM Install Node.js dependencies if package.json exists
if exist package.json (
    echo 📦 Installing Node.js dependencies...
    npm install
    if errorlevel 1 (
        echo ❌ Failed to install Node.js dependencies
        pause
        exit /b 1
    )
    echo ✅ Node.js dependencies installed
) else (
    echo ⚠️  package.json not found, skipping Node.js dependency installation
)

REM Initialize database if init_db.py exists
if exist init_db.py (
    echo 🗄️  Initializing database...
    python init_db.py
    if errorlevel 1 (
        echo ❌ Failed to initialize database
        pause
        exit /b 1
    )
    echo ✅ Database initialized
) else (
    echo ⚠️  init_db.py not found, skipping database initialization
)

echo.
echo 🎉 Setup complete! Starting servers...
echo.
echo 📱 React Frontend: http://localhost:3000
echo 🔧 Flask Backend: http://localhost:5000
echo.
echo Press Ctrl+C to stop both servers
echo.

REM Start Flask backend
echo 🔧 Starting Flask backend...
start "Flask Backend" cmd /k "python run.py"

REM Wait a moment for backend to start
timeout /t 3 /nobreak >nul

REM Start React frontend
echo 📱 Starting React frontend...
start "React Frontend" cmd /k "npm run dev"

echo.
echo ✅ Both servers started! Check the opened terminal windows.
echo.
pause
