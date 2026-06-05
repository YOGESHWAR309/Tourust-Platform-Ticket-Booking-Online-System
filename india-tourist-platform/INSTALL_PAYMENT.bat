@echo off
REM Payment Gateway Installation Script for Windows
REM This script installs and configures the Razorpay payment gateway

echo =========================================
echo India Tourist Platform - Payment Gateway Setup
echo =========================================
echo.

REM Check if npm is installed
npm --version >nul 2>&1
if errorlevel 1 (
    echo [X] npm is not installed. Please install Node.js and npm first.
    exit /b 1
)

echo [OK] Node.js and npm are installed
echo.

echo =========================================
echo Step 1: Installing Dependencies
echo =========================================

cd india-tourist-platform

echo Installing npm packages...
call npm install

echo Installing Razorpay SDK...
call npm install razorpay

echo.
echo =========================================
echo Step 2: Environment Configuration
echo =========================================

if not exist ".env" (
    echo Creating .env file...
    if exist ".env.example" (
        copy .env.example .env
        echo [OK] .env file created
    ) else (
        echo [X] .env.example not found
    )
) else (
    echo [OK] .env file already exists
)

echo.
echo =========================================
echo Step 3: Razorpay Configuration
echo =========================================
echo.
echo To complete the setup, you need Razorpay API keys:
echo.
echo 1. Go to https://dashboard.razorpay.com
echo 2. Sign up or log in
echo 3. Navigate to Settings ^> API Keys
echo 4. Copy your Test Mode keys
echo 5. Update the .env file with your keys:
echo.
echo    RAZORPAY_KEY_ID=rzp_test_YOUR_KEY
echo    RAZORPAY_KEY_SECRET=YOUR_SECRET
echo.
echo For production, use Live Mode keys instead.
echo.

echo =========================================
echo Step 4: Database Setup
echo =========================================
echo.
echo The payment database tables will be automatically created
echo when the server starts for the first time.
echo.
echo Tables that will be created:
echo   - payments (payment records)
echo   - transactions (transaction history)
echo.

echo =========================================
echo [OK] Installation Complete!
echo =========================================
echo.
echo Next Steps:
echo.
echo 1. Update your Razorpay keys in .env file
echo.
echo 2. Start the backend server in PowerShell/CMD:
echo    npm run server
echo.
echo 3. In a new terminal, start the React app:
echo    npm start
echo.
echo 4. Navigate to http://localhost:3000
echo.
echo For detailed documentation, see: PAYMENT_SETUP.md
echo.
echo =========================================
echo.
pause
