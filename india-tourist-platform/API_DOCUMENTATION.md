# Payment Gateway API Documentation

## Base URL
```
http://localhost:5000
```

## Authentication
Currently, authentication is based on `userId` in request body/params. In production, implement JWT authentication.

---

## Payment Endpoints

### 1. Create Payment Order

**Endpoint:** `POST /api/payments/create-order`

**Description:** Creates a Razorpay order and stores payment record in database

**Request Body:**
```json
{
  "amount": 1500,
  "bookingId": "booking-1234567890-5678",
  "destinationName": "Taj Mahal",
  "userId": "user-1234567890-5678"
}
```

**Request Parameters:**
| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| amount | number | Yes | Amount in INR (will be converted to paise) |
| bookingId | string | Yes | ID of the booking |
| destinationName | string | Yes | Name of the destination being booked |
| userId | string | Yes | ID of the user making payment |

**Success Response (200):**
```json
{
  "orderId": "order_KK0000000001",
  "amount": 150000,
  "currency": "INR",
  "bookingId": "booking-1234567890-5678",
  "keyId": "rzp_test_WPJjd06k8kxrPJ"
}
```

**Error Response (400):**
```json
{
  "message": "Missing required fields"
}
```

**Error Response (500):**
```json
{
  "message": "Failed to create payment order",
  "error": "error details"
}
```

**Example cURL:**
```bash
curl -X POST http://localhost:5000/api/payments/create-order \
  -H "Content-Type: application/json" \
  -d '{
    "amount": 1500,
    "bookingId": "booking-123",
    "destinationName": "Taj Mahal",
    "userId": "user-456"
  }'
```

---

### 2. Verify Payment

**Endpoint:** `POST /api/payments/verify`

**Description:** Verifies Razorpay payment signature and marks booking as paid

**Request Body:**
```json
{
  "razorpayPaymentId": "pay_KK0000000001",
  "razorpayOrderId": "order_KK0000000001",
  "razorpaySignature": "9ef4dffbfd84f1318f6739a3ce19f9d85851857ae648f114332d8401e0949a3d",
  "bookingId": "booking-1234567890-5678",
  "userId": "user-1234567890-5678",
  "amount": 1500,
  "paymentMethod": "card"
}
```

**Request Parameters:**
| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| razorpayPaymentId | string | Yes | Payment ID from Razorpay |
| razorpayOrderId | string | Yes | Order ID from Razorpay |
| razorpaySignature | string | Yes | Signature for verification |
| bookingId | string | Yes | Associated booking ID |
| userId | string | Yes | User ID |
| amount | number | Yes | Payment amount in INR |
| paymentMethod | string | Yes | Payment method used |

**Success Response (200):**
```json
{
  "message": "Payment verified successfully",
  "paymentId": "pay_KK0000000001",
  "bookingId": "booking-1234567890-5678",
  "status": "completed"
}
```

**Error Response (400):**
```json
{
  "message": "Payment verification failed"
}
```

**Error Response (500):**
```json
{
  "message": "Payment verification failed",
  "error": "error details"
}
```

**Example cURL:**
```bash
curl -X POST http://localhost:5000/api/payments/verify \
  -H "Content-Type: application/json" \
  -d '{
    "razorpayPaymentId": "pay_123",
    "razorpayOrderId": "order_xyz",
    "razorpaySignature": "signature_abc",
    "bookingId": "booking-123",
    "userId": "user-456",
    "amount": 1500,
    "paymentMethod": "card"
  }'
```

---

### 3. Get User Payments

**Endpoint:** `GET /api/payments/user/:userId`

**Description:** Retrieves all payments for a specific user

**URL Parameters:**
| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| userId | string | Yes | ID of the user |

**Query Parameters:**
None

**Success Response (200):**
```json
[
  {
    "id": "payment-1234567890-5678",
    "userId": "user-1234567890-5678",
    "bookingId": "booking-1234567890-5678",
    "destinationName": "Taj Mahal",
    "amount": "1500.00",
    "paymentMethod": "card",
    "razorpayOrderId": "order_KK0000000001",
    "razorpayPaymentId": "pay_KK0000000001",
    "razorpaySignature": "9ef4dffbfd84f1318f6739a3ce19f9d85851857ae648f114332d8401e0949a3d",
    "status": "completed",
    "paymentDate": "2024-01-15 10:30:45",
    "createdAt": "2024-01-15 10:30:45"
  }
]
```

**Error Response (400):**
```json
{
  "message": "userId is required"
}
```

**Error Response (500):**
```json
{
  "message": "Failed to fetch payments"
}
```

**Example cURL:**
```bash
curl -X GET "http://localhost:5000/api/payments/user/user-456"
```

---

### 4. Get Payment Status

**Endpoint:** `GET /api/payments/status/:orderId`

**Description:** Retrieves status of a specific payment by order ID

**URL Parameters:**
| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| orderId | string | Yes | Razorpay Order ID |

**Success Response (200):**
```json
{
  "id": "payment-1234567890-5678",
  "userId": "user-1234567890-5678",
  "bookingId": "booking-1234567890-5678",
  "destinationName": "Taj Mahal",
  "amount": "1500.00",
  "paymentMethod": "card",
  "razorpayOrderId": "order_KK0000000001",
  "razorpayPaymentId": "pay_KK0000000001",
  "razorpaySignature": "9ef4dffbfd84f1318f6739a3ce19f9d85851857ae648f114332d8401e0949a3d",
  "status": "completed",
  "paymentDate": "2024-01-15 10:30:45",
  "createdAt": "2024-01-15 10:30:45"
}
```

**Error Response (404):**
```json
{
  "message": "Payment not found"
}
```

**Example cURL:**
```bash
curl -X GET "http://localhost:5000/api/payments/status/order_xyz"
```

---

### 5. Get User Transactions

**Endpoint:** `GET /api/transactions/user/:userId`

**Description:** Retrieves transaction history for a user

**URL Parameters:**
| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| userId | string | Yes | ID of the user |

**Success Response (200):**
```json
[
  {
    "id": "transaction-1234567890-5678",
    "paymentId": "payment-1234567890-5678",
    "userId": "user-1234567890-5678",
    "transactionType": "payment",
    "amount": "1500.00",
    "status": "completed",
    "description": "Payment for booking booking-1234567890-5678",
    "transactionDate": "2024-01-15 10:30:45",
    "createdAt": "2024-01-15 10:30:45"
  }
]
```

**Error Response (400):**
```json
{
  "message": "userId is required"
}
```

**Error Response (500):**
```json
{
  "message": "Failed to fetch transactions"
}
```

**Example cURL:**
```bash
curl -X GET "http://localhost:5000/api/transactions/user/user-456"
```

---

### 6. Get All Payments (Admin)

**Endpoint:** `GET /api/admin/payments`

**Description:** Retrieves all payments in the system (Admin endpoint)

**Query Parameters:**
None

**Success Response (200):**
```json
[
  {
    "id": "payment-1234567890-5678",
    "userId": "user-1234567890-5678",
    "bookingId": "booking-1234567890-5678",
    "destinationName": "Taj Mahal",
    "amount": "1500.00",
    "paymentMethod": "card",
    "razorpayOrderId": "order_KK0000000001",
    "razorpayPaymentId": "pay_KK0000000001",
    "status": "completed",
    "paymentDate": "2024-01-15 10:30:45",
    "createdAt": "2024-01-15 10:30:45",
    "checkIn": "2024-02-01",
    "checkOut": "2024-02-05",
    "guests": 2
  }
]
```

**Error Response (500):**
```json
{
  "message": "Failed to fetch payments"
}
```

**Example cURL:**
```bash
curl -X GET "http://localhost:5000/api/admin/payments"
```

---

## Database Schema

### payments table
```sql
CREATE TABLE payments (
  id VARCHAR(50) PRIMARY KEY,
  userId VARCHAR(50) NOT NULL,
  bookingId VARCHAR(50) NOT NULL,
  destinationName VARCHAR(255) NOT NULL,
  amount DECIMAL(10, 2) NOT NULL,
  paymentMethod VARCHAR(50) NOT NULL,
  razorpayOrderId VARCHAR(100),
  razorpayPaymentId VARCHAR(100),
  razorpaySignature VARCHAR(100),
  status VARCHAR(50) NOT NULL,
  paymentDate DATETIME,
  createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (userId) REFERENCES users(id),
  FOREIGN KEY (bookingId) REFERENCES bookings(id)
);
```

### transactions table
```sql
CREATE TABLE transactions (
  id VARCHAR(50) PRIMARY KEY,
  paymentId VARCHAR(50) NOT NULL,
  userId VARCHAR(50) NOT NULL,
  transactionType VARCHAR(50) NOT NULL,
  amount DECIMAL(10, 2) NOT NULL,
  status VARCHAR(50) NOT NULL,
  description TEXT,
  transactionDate DATETIME NOT NULL,
  createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (paymentId) REFERENCES payments(id),
  FOREIGN KEY (userId) REFERENCES users(id)
);
```

---

## Payment Methods

### Supported Methods:
1. **Card** - Visa, Mastercard, RuPay
2. **UPI** - Google Pay, PhonePe, Paytm, BHIM, WhatsApp Pay
3. **Wallet** - Razorpay, Paytm, Airtel Money, FreeCharge, MobiKwik
4. **NetBanking** - All major Indian banks
5. **PhonePe** - Dedicated support
6. **Paytm** - Wallet and QR code
7. **Google Pay** - Mobile wallet
8. **Apple Pay** - For iOS users

---

## Error Codes & Messages

| Status | Code | Message | Solution |
|--------|------|---------|----------|
| 400 | BAD_REQUEST | Missing required fields | Check all required parameters are provided |
| 400 | INVALID_AMOUNT | Invalid amount | Amount should be > 0 |
| 400 | PAYMENT_FAILED | Payment verification failed | Verify signature and retry |
| 404 | NOT_FOUND | Payment not found | Check order ID or user ID |
| 500 | SERVER_ERROR | Failed to create payment order | Retry or contact support |

---

## Testing

### Test Credentials (Razorpay Test Mode)

**Successful Payment:**
- Card: 4111 1111 1111 1111
- Expiry: Any future date
- CVV: Any 3 digits
- OTP: Any 6 digits

**Failed Payment:**
- Card: 4222 2222 2222 2222
- Expiry: Any future date
- CVV: Any 3 digits

**UPI Testing:**
- UPI: success@razorpay (always succeeds)
- UPI: failure@razorpay (always fails)

---

## Rate Limiting

Currently no rate limiting is implemented. For production:
- Implement rate limiting (100 requests/minute per user)
- Add API key validation
- Implement JWT authentication

---

## Best Practices

1. **Always verify signature server-side**
2. **Store payment records in database**
3. **Never log sensitive information**
4. **Use HTTPS in production**
5. **Implement idempotency keys for retries**
6. **Set up webhooks for async notifications**
7. **Regular security audits**
8. **Keep Razorpay SDK updated**

---

## Support

For more details, refer to:
- Razorpay API: https://razorpay.com/docs/api/
- Payment Setup Guide: PAYMENT_SETUP.md
- Server Implementation: server/index.js
- Frontend Implementation: src/pages/Payment.jsx
