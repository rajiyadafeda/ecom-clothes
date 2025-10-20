@echo off
REM Pre-flight check script for Ecom Clothes
echo.
echo ====================================
echo  Ecom Clothes - Pre-flight Check
echo ====================================
echo.

REM Check Python
echo [1/4] Checking Python...
python --version >nul 2>&1
if errorlevel 1 (
    echo   X Python is NOT installed
    echo   ! Install Python from: https://www.python.org/downloads/
    echo   ! IMPORTANT: Check "Add Python to PATH" during install
    set HAS_ERROR=1
) else (
    python --version
    echo   √ Python is installed
)
echo.

REM Check Node.js
echo [2/4] Checking Node.js...
node --version >nul 2>&1
if errorlevel 1 (
    echo   X Node.js is NOT installed
    echo   ! Install Node.js from: https://nodejs.org/
    set HAS_ERROR=1
) else (
    node --version
    echo   √ Node.js is installed
)
echo.

REM Check npm
echo [3/4] Checking npm...
npm --version >nul 2>&1
if errorlevel 1 (
    echo   X npm is NOT installed
    echo   ! npm comes with Node.js
    set HAS_ERROR=1
) else (
    npm --version
    echo   √ npm is installed
)
echo.

REM Check project files
echo [4/4] Checking project files...
if exist "requirements.txt" (
    echo   √ requirements.txt found
) else (
    echo   X requirements.txt NOT found
    set HAS_ERROR=1
)
if exist "package.json" (
    echo   √ package.json found
) else (
    echo   X package.json NOT found
    set HAS_ERROR=1
)
if exist "run.py" (
    echo   √ run.py found
) else (
    echo   X run.py NOT found
    set HAS_ERROR=1
)
echo.

REM Final status
echo ====================================
if defined HAS_ERROR (
    echo  STATUS: NOT READY
    echo ====================================
    echo.
    echo You need to install missing components.
    echo See INSTALL_FIRST.md for instructions.
    echo.
    pause
    exit /b 1
) else (
    echo  STATUS: READY TO RUN!
    echo ====================================
    echo.
    echo All checks passed! You can now run:
    echo   1. pip install -r requirements.txt
    echo   2. npm install
    echo   3. python init_db.py
    echo   4. python run.py
    echo.
    echo Or simply run: start-dev.bat
    echo.
    pause
)
