# Payment Gateway - Quick Reference Guide

## 🚀 Quick Start (5 Minutes)

### 1. Get Razorpay Keys
- Visit: https://dashboard.razorpay.com
- Login → Settings → API Keys
- Copy Test Mode keys

### 2. Update `.env`
```env
RAZORPAY_KEY_ID=rzp_test_YOUR_KEY
RAZORPAY_KEY_SECRET=YOUR_SECRET
```

### 3. Install & Run
```bash
npm install razorpay
npm run server  # Terminal 1
npm start       # Terminal 2
```

### 4. Test Payment
- Create a booking
- Click "Pay Now"
- Use test card: 4111 1111 1111 1111
- Any expiry date & CVV

---

## 📂 File Structure

```
india-tourist-platform/
├── server/
│   └── index.js                    (Payment endpoints)
├── src/
│   ├── pages/
│   │   ├── Payment.jsx             (Payment UI)
│   │   └── Bookings.jsx            (Updated with Pay button)
│   ├── context/
│   │   └── TourismContext.jsx      (Payment state)
│   └── App.jsx                     (Payment route added)
├── .env                            (Razorpay keys)
├── .env.example                    (Template)
├── PAYMENT_SETUP.md                (Full documentation)
├── API_DOCUMENTATION.md            (API reference)
├── IMPLEMENTATION_SUMMARY.md       (Changes overview)
└── INSTALL_PAYMENT.sh/.bat         (Setup scripts)
```

---

## 🔌 Key API Endpoints

### Create Order
```bash
POST /api/payments/create-order
Body: { amount, bookingId, destinationName, userId }
Returns: { orderId, amount, currency, keyId }
```

### Verify Payment
```bash
POST /api/payments/verify
Body: { razorpayPaymentId, razorpayOrderId, razorpaySignature, ... }
Returns: { message, paymentId, status }
```

### Get Payments
```bash
GET /api/payments/user/:userId
Returns: [ { id, amount, status, ... } ]
```

---

## 💾 Database Tables

### payments
- Stores all payment records
- Links booking to payment
- Razorpay transaction IDs
- Payment status & method

### transactions
- Audit trail for payments
- Transaction type, amount, status
- Date and description
- User & payment reference

---

## 🎯 Payment Flow

```
1. User creates booking
2. Visits /bookings page
3. Clicks "Pay Now"
4. Navigates to /payment/:bookingId
5. Selects payment method
6. Clicks "Pay ₹XXXX"
7. Razorpay modal opens
8. User completes payment
9. Frontend calls /verify endpoint
10. Server verifies signature
11. Booking status → "Paid"
12. Success message shown
13. User redirected to bookings
```

---

## 🛡️ Security

### Signature Verification
```javascript
const body = orderId + '|' + paymentId;
const expected = hmac('sha256', secret).update(body).hex();
if (expected === signature) {
  // Payment is legitimate
}
```

### No Sensitive Data
- Card details handled by Razorpay only
- Keys stored in .env (not in code)
- Server-side verification required
- Database stores only references

---

## 🧪 Test Data

### Success
```
Card: 4111 1111 1111 1111
Exp: Any future date
CVV: Any 3 digits
OTP: Any 6 digits
```

### Failure
```
Card: 4222 2222 2222 2222
(Always declines)
```

### UPI
```
success@razorpay (always succeeds)
failure@razorpay (always fails)
```

---

## 📊 Admin Features

### View All Payments
```bash
GET /api/admin/payments
```

Returns all payments with booking details, useful for:
- Dashboard analytics
- Revenue tracking
- Payment reconciliation
- Transaction audits

---

## 🔍 Troubleshooting

| Issue | Solution |
|-------|----------|
| "Razorpay not defined" | Script not loaded, check network tab |
| "Signature verification failed" | Check keys in .env, order/payment IDs |
| "Payment pending" | Verify in Razorpay dashboard manually |
| "Database error" | Ensure MySQL is running, check connection |
| "Missing fields" | Check all required params are sent |

---

## 📱 Payment Methods

```
Cards       → Visa, Mastercard, RuPay
UPI         → Google Pay, PhonePe, Paytm, BHIM
Wallets     → Razorpay, Paytm, Airtel Money
NetBanking  → All major Indian banks
```

---

## 🚀 Production Checklist

- [ ] Switch to Razorpay Live keys
- [ ] Enable HTTPS
- [ ] Set up webhooks
- [ ] Configure backups
- [ ] Add rate limiting
- [ ] Implement JWT auth
- [ ] Set up logging
- [ ] Add email notifications
- [ ] Configure monitoring
- [ ] Security audit

---

## 📖 Documentation

| File | Purpose |
|------|---------|
| PAYMENT_SETUP.md | Complete guide, troubleshooting |
| API_DOCUMENTATION.md | API reference, examples, schemas |
| IMPLEMENTATION_SUMMARY.md | All changes made, file list |
| This file | Quick reference & cheatsheet |

---

## 💡 Code Examples

### Frontend - Create Booking
```javascript
const booking = {
  id: 'booking-123',
  destinationName: 'Taj Mahal',
  checkIn: '2024-02-01',
  checkOut: '2024-02-05',
  guests: 2,
  totalPrice: 1500
};

navigate('/payment/booking-123', { state: { bookingDetails: booking } });
```

### Frontend - Call API
```javascript
const response = await axios.post(
  'http://localhost:5000/api/payments/verify',
  {
    razorpayPaymentId: pay_id,
    razorpayOrderId: order_id,
    razorpaySignature: signature,
    bookingId: booking.id,
    userId: user.id,
    amount: booking.totalPrice,
    paymentMethod: 'card'
  }
);
```

### Backend - Create Order
```javascript
const order = await razorpay.orders.create({
  amount: 150000, // in paise
  currency: 'INR',
  receipt: 'booking_123'
});
```

---

## 🎓 Learning Resources

- Razorpay Docs: https://razorpay.com/docs/
- Integration Guide: PAYMENT_SETUP.md
- API Reference: API_DOCUMENTATION.md
- Code: server/index.js, src/pages/Payment.jsx

---

## ⚡ Performance Tips

1. **Lazy load Razorpay script** - Only when navigating to payment
2. **Cache payment methods** - Don't refetch on each page load
3. **Debounce payment button** - Prevent double submissions
4. **Optimize images** - Payment page should load fast
5. **Use async/await** - Don't block UI during verification

---

## 🔗 Related Files

### Backend
- `server/index.js` - Payment endpoints (lines: see comments)

### Frontend
- `src/pages/Payment.jsx` - Payment page component
- `src/pages/Bookings.jsx` - Booking list with pay button
- `src/context/TourismContext.jsx` - Payment state

### Configuration
- `.env` - Razorpay keys
- `package.json` - Razorpay dependency

---

## 📞 Help

- Check PAYMENT_SETUP.md for detailed troubleshooting
- Review API_DOCUMENTATION.md for endpoint details
- Check inline code comments for implementation details
- Contact Razorpay support: support@razorpay.com

---

## ✅ Verification Checklist

After setup, verify:
- [ ] Server starts without errors
- [ ] Payment tables created in MySQL
- [ ] "Pay Now" button appears in Bookings
- [ ] Payment page loads with booking details
- [ ] All payment methods displayed
- [ ] Test payment completes successfully
- [ ] Booking status changes to "Paid"
- [ ] Admin endpoint returns payments

---

**Last Updated:** January 2024
**Status:** Production Ready
**Version:** 1.0.0
