# Payment Gateway Integration - India Tourist Platform

## Overview
This document provides detailed information about the Razorpay payment gateway integration for the India Tourist Platform. The system supports multiple payment methods including Credit/Debit Cards, UPI, PhonePe, Paytm, Google Pay, and Apple Pay.

## Features Implemented

### 1. **Payment Methods Supported**
- 💳 Credit/Debit Cards (Visa, Mastercard, RuPay)
- 📱 UPI (Google Pay, PhonePe, Paytm)
- 🔵 PhonePe
- 🟡 Paytm
- 🔴 Google Pay
- 🍎 Apple Pay
- 💰 Net Banking

### 2. **Database Tables**

#### `payments` table
Stores all payment records:
- `id` - Unique payment ID
- `userId` - User making the payment
- `bookingId` - Associated booking ID
- `destinationName` - Destination being booked
- `amount` - Payment amount in INR
- `paymentMethod` - Selected payment method
- `razorpayOrderId` - Order ID from Razorpay
- `razorpayPaymentId` - Payment ID from Razorpay
- `razorpaySignature` - Payment signature for verification
- `status` - Payment status (pending/completed/failed)
- `paymentDate` - Date of payment
- `createdAt` - Record creation timestamp

#### `transactions` table
Audit trail for all transactions:
- `id` - Unique transaction ID
- `paymentId` - Reference to payments table
- `userId` - User ID
- `transactionType` - Type of transaction (payment/refund)
- `amount` - Transaction amount
- `status` - Transaction status
- `description` - Transaction description
- `transactionDate` - Transaction date
- `createdAt` - Record creation timestamp

### 3. **API Endpoints**

#### Create Payment Order
```
POST /api/payments/create-order
Request Body:
{
  "amount": 1500,
  "bookingId": "booking-123",
  "destinationName": "Taj Mahal",
  "userId": "user-456"
}

Response:
{
  "orderId": "order_xyz",
  "amount": 150000,
  "currency": "INR",
  "bookingId": "booking-123",
  "keyId": "rzp_test_xxx"
}
```

#### Verify Payment
```
POST /api/payments/verify
Request Body:
{
  "razorpayPaymentId": "pay_123",
  "razorpayOrderId": "order_xyz",
  "razorpaySignature": "signature_abc",
  "bookingId": "booking-123",
  "userId": "user-456",
  "amount": 1500,
  "paymentMethod": "card"
}

Response:
{
  "message": "Payment verified successfully",
  "paymentId": "pay_123",
  "bookingId": "booking-123",
  "status": "completed"
}
```

#### Get User Payments
```
GET /api/payments/user/:userId

Response: Array of payment objects
```

#### Get Payment Status
```
GET /api/payments/status/:orderId

Response:
{
  "id": "payment-123",
  "status": "completed",
  "amount": 1500,
  "paymentMethod": "card",
  ...
}
```

#### Get User Transactions
```
GET /api/transactions/user/:userId

Response: Array of transaction objects
```

#### Get Admin Payments (Admin Only)
```
GET /api/admin/payments

Response: Array of all payments with booking details
```

### 4. **Frontend Components**

#### Payment Page (`src/pages/Payment.jsx`)
- Displays booking summary with all details
- Shows payment method selection grid
- Integrates Razorpay checkout
- Handles payment success/failure
- Provides secure payment processing

#### Updated Bookings Page
- Shows "Pay Now" button for unpaid bookings
- Indicates payment status for each booking
- Allows navigation to payment page

### 5. **Security Features**
- ✅ Signature verification with Razorpay secret key
- ✅ Secure HTTPS communication (in production)
- ✅ PCI DSS compliance via Razorpay
- ✅ No sensitive data stored locally
- ✅ Server-side payment verification

## Setup Instructions

### 1. Install Dependencies
```bash
cd india-tourist-platform
npm install razorpay
```

### 2. Configure Razorpay Credentials

#### Get Your Razorpay Keys:
1. Go to https://dashboard.razorpay.com
2. Sign up or log in to your account
3. Navigate to Settings → API Keys
4. Copy your Test Mode keys (for development)

#### Update `.env` file:
```env
RAZORPAY_KEY_ID=rzp_test_YOUR_TEST_KEY_ID
RAZORPAY_KEY_SECRET=YOUR_TEST_KEY_SECRET
```

### 3. Database Setup
The payment tables will be automatically created when the server starts:

```bash
npm run server
```

### 4. Start the Application

Terminal 1 (Backend):
```bash
cd india-tourist-platform
npm run server
```

Terminal 2 (Frontend):
```bash
cd india-tourist-platform
npm start
```

## Usage Flow

### User Payment Flow:
1. **Browse & Book Destination**
   - User selects destination and dates
   - Creates booking

2. **Navigate to Bookings**
   - View all bookings
   - Click "Pay Now" on unpaid bookings

3. **Payment Page**
   - See booking details
   - Choose payment method
   - Click "Pay" button

4. **Razorpay Checkout**
   - Razorpay modal opens
   - User completes payment
   - Payment is verified server-side

5. **Confirmation**
   - Payment marked as "Paid"
   - Booking status updated
   - User redirected to bookings

## Payment Methods Implementation

### UPI Methods (PhonePe, Google Pay, Paytm)
- Handled by Razorpay's unified UPI interface
- User selects preferred app during checkout
- Instant payment notification

### Card Payments
- Visa, Mastercard, RuPay supported
- 3D Secure (OTP) verification
- EMI options available

### Wallet Payments
- Razorpay, Paytm, Airtel Money wallets
- Quick checkout experience

## Error Handling

### Payment Failures
- User is notified of failure with error message
- Option to retry payment
- No booking status change on failure

### Verification Failures
- Signature verification protects against tampering
- Failed verifications are logged
- User must retry payment

### Network Issues
- Graceful error messages
- Retry mechanism
- Payment status can be checked later

## Testing

### Test Card Numbers (Razorpay Test Mode)

**Success Cases:**
- Card: 4111 1111 1111 1111
- Expiry: Any future date
- CVV: Any 3 digits

**Failure Cases:**
- Card: 4222 2222 2222 2222 (Always declines)

### Test UPI:
- UPI ID: success@razorpay (for payment success)
- UPI ID: failure@razorpay (for payment failure)

## Production Deployment

### Switch to Live Keys:
1. Go to Razorpay Dashboard
2. Generate Live Mode keys
3. Update `.env`:
```env
RAZORPAY_KEY_ID=rzp_live_YOUR_LIVE_KEY_ID
RAZORPAY_KEY_SECRET=YOUR_LIVE_KEY_SECRET
NODE_ENV=production
```

### Security Checklist:
- [ ] Use HTTPS everywhere
- [ ] Never commit `.env` with real keys
- [ ] Enable rate limiting on API endpoints
- [ ] Implement payment gateway webhooks for reliability
- [ ] Set up monitoring and alerts
- [ ] Enable 2FA on Razorpay account
- [ ] Regular security audits

## Database Backup & Recovery

### Backup Payment Data:
```bash
# Backup MySQL database
mysqldump -u root -p india_tour > backup_$(date +%Y%m%d_%H%M%S).sql
```

### Restore from Backup:
```bash
mysql -u root -p india_tour < backup_file.sql
```

## Troubleshooting

### Issue: Payment gateway not loading
**Solution:**
- Check if Razorpay script is loaded: `window.Razorpay` should exist
- Verify API keys in .env
- Check browser console for errors

### Issue: Signature verification failing
**Solution:**
- Verify RAZORPAY_KEY_SECRET is correct
- Check if order ID and payment ID match
- Look for timestamp mismatches

### Issue: Payment marked pending
**Solution:**
- Verify payment in Razorpay dashboard
- Check server logs for verification errors
- Manually mark as completed if verified in Razorpay

### Issue: Database connection errors
**Solution:**
- Check MySQL is running: `mysql -u root -p`
- Verify database exists: `SHOW DATABASES;`
- Check .env database configuration
- Review server error logs

## Monitoring & Analytics

### Track Payments:
```javascript
// View all payments for a user
GET /api/payments/user/{userId}

// View all transactions for a user
GET /api/transactions/user/{userId}

// Admin dashboard
GET /api/admin/payments
```

## Support & Resources

- **Razorpay Documentation:** https://razorpay.com/docs/
- **Razorpay Support:** support@razorpay.com
- **Payment API Reference:** See inline code comments in `server/index.js`

## Changelog

### Version 1.0.0 (Initial Release)
- ✅ Razorpay integration
- ✅ Multiple payment methods support
- ✅ Payment verification
- ✅ Database tables for payments and transactions
- ✅ Payment page UI
- ✅ Integration with booking flow
- ✅ Admin payment dashboard endpoints

## Notes

- All amounts are in INR (Indian Rupees)
- Razorpay handles PCI compliance
- Payments are atomic - either fully processed or not at all
- Transaction history is maintained for audit purposes
- Refunds can be processed through Razorpay dashboard
