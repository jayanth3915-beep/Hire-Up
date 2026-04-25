@echo off
REM HireUp - One Click Launcher
REM This batch file starts both the frontend (Vite) and backend (Express) servers

REM Check if npm is installed
where npm >nul 2>nul
if %errorlevel% neq 0 (
    echo Error: npm is not installed or not in PATH
    pause
    exit /b 1
)

REM Check if dependencies are installed
if not exist "node_modules" (
    echo Installing dependencies...
    call npm install
    if %errorlevel% neq 0 (
        echo Error: Failed to install dependencies
        pause
        exit /b 1
    )
)

REM Check if server dependencies are installed
if not exist "server\node_modules" (
    echo Installing server dependencies...
    call npm --prefix server install
    if %errorlevel% neq 0 (
        echo Error: Failed to install server dependencies
        pause
        exit /b 1
    )
)

echo.
echo ====================================
echo   HireUp - Starting Application
echo ====================================
echo.
echo Frontend: http://localhost:8080
echo Backend:  http://localhost:5000
echo.
echo Press Ctrl+C to stop the application
echo.

REM Start both servers
call npm start

pause
