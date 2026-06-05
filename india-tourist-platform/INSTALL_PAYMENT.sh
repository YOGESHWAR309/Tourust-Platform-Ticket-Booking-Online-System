#!/bin/bash

# Payment Gateway Installation Script
# This script installs and configures the Razorpay payment gateway

echo "========================================="
echo "India Tourist Platform - Payment Gateway Setup"
echo "========================================="
echo ""

# Check if npm is installed
if ! command -v npm &> /dev/null; then
    echo "❌ npm is not installed. Please install Node.js and npm first."
    exit 1
fi

# Check if MySQL is running
echo "✓ Checking MySQL connection..."
mysql -u root -e "SELECT 1" &>/dev/null
if [ $? -ne 0 ]; then
    echo "⚠️  Warning: MySQL is not running. Please start MySQL before running the server."
    echo "   MySQL is required for payment database tables."
fi

echo ""
echo "========================================="
echo "Step 1: Installing Dependencies"
echo "========================================="

cd india-tourist-platform

echo "Installing npm packages..."
npm install

echo "Installing Razorpay SDK..."
npm install razorpay

echo ""
echo "========================================="
echo "Step 2: Environment Configuration"
echo "========================================="

if [ ! -f ".env" ]; then
    echo "Creating .env file..."
    cp .env.example .env
    echo "✓ .env file created"
else
    echo "✓ .env file already exists"
fi

echo ""
echo "========================================="
echo "Step 3: Razorpay Configuration"
echo "========================================="
echo ""
echo "To complete the setup, you need Razorpay API keys:"
echo ""
echo "1. Go to https://dashboard.razorpay.com"
echo "2. Sign up or log in"
echo "3. Navigate to Settings → API Keys"
echo "4. Copy your Test Mode keys"
echo "5. Update the .env file with your keys:"
echo ""
echo "   RAZORPAY_KEY_ID=rzp_test_YOUR_KEY"
echo "   RAZORPAY_KEY_SECRET=YOUR_SECRET"
echo ""
echo "For production, use Live Mode keys instead."
echo ""

echo "========================================="
echo "Step 4: Database Setup"
echo "========================================="
echo ""
echo "The payment database tables will be automatically created"
echo "when the server starts for the first time."
echo ""
echo "Tables that will be created:"
echo "  - payments (payment records)"
echo "  - transactions (transaction history)"
echo ""

echo "========================================="
echo "✅ Installation Complete!"
echo "========================================="
echo ""
echo "Next Steps:"
echo ""
echo "1. Update your Razorpay keys in .env file"
echo ""
echo "2. Start the backend server:"
echo "   npm run server"
echo ""
echo "3. In a new terminal, start the React app:"
echo "   npm start"
echo ""
echo "4. Navigate to http://localhost:3000"
echo ""
echo "For detailed documentation, see: PAYMENT_SETUP.md"
echo ""
echo "========================================="
