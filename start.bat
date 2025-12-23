@echo off
color 0A
title Account Service Starter

echo ====================================
echo   Account Service Starter
echo ====================================
echo.

:: Check if node is installed
where node >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    color 0C
    echo [ERROR] Node.js is not installed!
    echo Please install Node.js from https://nodejs.org/
    pause
    exit /b 1
)

:: Check if node_modules exists
if not exist "node_modules\" (
    echo [INFO] Installing dependencies...
    call npm install
    if %ERRORLEVEL% NEQ 0 (
        color 0C
        echo [ERROR] Failed to install dependencies!
        pause
        exit /b 1
    )
)

:: Check if .env exists
if not exist ".env" (
    if not exist "src\.env" (
        color 0E
        echo [WARNING] No .env file found!
        echo Creating .env from template...
        (
            echo DATABASE="mongodb+srv://your-username:your-password@cluster0.xxxxx.mongodb.net/account-service"
            echo JWT_SECRET="your-super-secret-jwt-key-change-this"
            echo SESSION_SECRET="your-session-secret-key-change-this"
            echo EMAIL_USERNAME="your-email@gmail.com"
            echo EMAIL_PASSWORD="your-app-password"
            echo EMAIL_SECURE="false"
            echo PORT=3000
            echo NODE_ENV="development"
        ) > .env
        echo.
        echo [INFO] Please update .env file with your configuration
        echo Press any key to open .env file...
        pause >nul
        notepad .env
    )
)

:: Check if account-client folder exists
if not exist "account-client\" (
    echo [INFO] Creating account-client folder structure...
    mkdir account-client\user
    mkdir account-client\admin
    echo [SUCCESS] Folders created!
)

:: Start the server
echo.
echo ====================================
echo   Starting Account Service...
echo ====================================
echo.
echo Server will start at: http://localhost:3000
echo.
echo Press Ctrl+C to stop the server
echo ====================================
echo.

node server.js

:: If server stops
echo.
echo ====================================
echo   Server stopped
echo ====================================
pause