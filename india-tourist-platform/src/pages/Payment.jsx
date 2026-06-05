import React, { useEffect, useState } from 'react';
import { useParams, useNavigate, useLocation } from 'react-router-dom';
import {
  FaRupeeSign,
  FaMapMarkerAlt,
  FaCalendarAlt,
  FaUsers,
  FaMobile,
  FaCreditCard,
  FaApple,
  FaGoogle,
  FaArrowLeft,
  FaCheckCircle,
  FaSpinner,
} from 'react-icons/fa';
import { SiPhonepe, SiPaytm } from 'react-icons/si';
import axios from 'axios';

const Payment = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { bookingId } = useParams();
  const [bookingDetails, setBookingDetails] = useState(null);
  const [selectedPaymentMethod, setSelectedPaymentMethod] = useState('card');
  const [loading, setLoading] = useState(false);
  const [paymentStatus, setPaymentStatus] = useState(null);
  const [error, setError] = useState(null);
  const [user, setUser] = useState(null);

  // Check authentication and get booking details
  useEffect(() => {
    // Check if user is logged in
    const storedUser = localStorage.getItem('user');
    
    if (!storedUser) {
      // Redirect to login if not authenticated
      navigate('/login', {
        state: {
          message: 'Please login to continue with payment',
          redirectAfterLogin: `/payment/${bookingId}`,
          bookingDetails: location.state?.bookingDetails,
        },
      });
      return;
    }

    try {
      const parsedUser = JSON.parse(storedUser);
      setUser(parsedUser);
    } catch (e) {
      navigate('/login');
      return;
    }

    // Get booking details from location state
    if (location.state?.bookingDetails) {
      setBookingDetails(location.state.bookingDetails);
    } else {
      // Redirect to bookings if no booking details
      navigate('/bookings');
    }
  }, [location, navigate, bookingId]);

  // Load Razorpay script
  useEffect(() => {
    const script = document.createElement('script');
    script.src = 'https://checkout.razorpay.com/v1/checkout.js';
    document.body.appendChild(script);
    return () => {
      document.body.removeChild(script);
    };
  }, []);

  const handlePayment = async () => {
    if (!bookingDetails || !user) return;

    setLoading(true);
    setError(null);

    try {
      // Create payment order
      const orderResponse = await axios.post(
        'http://localhost:5000/api/payments/create-order',
        {
          amount: bookingDetails.totalPrice,
          bookingId: bookingDetails.id,
          destinationName: bookingDetails.destinationName,
          userId: user.id,
        }
      );

      const { orderId, amount, currency, keyId } = orderResponse.data;

      // Razorpay payment options
      const options = {
        key: keyId,
        amount: amount,
        currency: currency,
        order_id: orderId,
        name: 'India Tour Platform',
        description: `Payment for ${bookingDetails.destinationName}`,
        image: 'https://images.unsplash.com/photo-1564507592333-c60657eea523?auto=format&fit=crop&w=100&q=80',
        handler: async (response) => {
          try {
            // Verify payment
            await axios.post(
              'http://localhost:5000/api/payments/verify',
              {
                razorpayPaymentId: response.razorpay_payment_id,
                razorpayOrderId: response.razorpay_order_id,
                razorpaySignature: response.razorpay_signature,
                bookingId: bookingDetails.id,
                userId: user.id,
                amount: bookingDetails.totalPrice,
                paymentMethod: selectedPaymentMethod,
              }
            );

            setPaymentStatus('success');
            setLoading(false);

            // Redirect to booking confirmation
            setTimeout(() => {
              navigate('/bookings', {
                state: {
                  message: 'Payment successful! Your booking has been confirmed.',
                  type: 'success',
                },
              });
            }, 2000);
          } catch (err) {
            setError('Payment verification failed. Please contact support.');
            setPaymentStatus('failed');
            setLoading(false);
            console.error('Payment verification error:', err);
          }
        },
        prefill: {
          name: user.name,
          email: user.email,
          contact: user.phone,
        },
        theme: {
          color: '#3b82f6',
        },
        method: {
          upi: true,
          netbanking: true,
          card: true,
          wallet: true,
        },
      };

      // Open Razorpay checkout
      if (window.Razorpay) {
        const rzp = new window.Razorpay(options);
        rzp.open();
      } else {
        setError('Payment gateway not available. Please refresh and try again.');
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to initiate payment. Please try again.');
      console.error('Payment error:', err);
    } finally {
      setLoading(false);
    }
  };

  if (!bookingDetails) {
    return (
      <div className="min-h-screen bg-gray-50 py-12">
        <div className="max-w-2xl mx-auto px-4">
          <div className="text-center">
            <FaSpinner className="inline-block text-4xl text-blue-500 animate-spin mb-4" />
            <p className="text-gray-600">Loading payment details...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-2xl mx-auto px-4">
        {/* Back Button */}
        <button
          onClick={() => navigate('/bookings')}
          className="flex items-center space-x-2 text-blue-600 hover:text-blue-700 mb-6 font-semibold"
        >
          <FaArrowLeft />
          <span>Back to Bookings</span>
        </button>

        {/* Payment Success */}
        {paymentStatus === 'success' && (
          <div className="bg-green-50 border-2 border-green-500 rounded-lg p-8 text-center mb-6">
            <FaCheckCircle className="inline-block text-5xl text-green-500 mb-4" />
            <h2 className="text-2xl font-bold text-green-700 mb-2">Payment Successful!</h2>
            <p className="text-green-600">Your booking has been confirmed. Redirecting...</p>
          </div>
        )}

        {/* Error Message */}
        {error && (
          <div className="bg-red-50 border-2 border-red-500 rounded-lg p-4 mb-6">
            <p className="text-red-700 font-semibold">{error}</p>
          </div>
        )}

        {/* Main Payment Card */}
        <div className="bg-white rounded-lg shadow-lg overflow-hidden">
          {/* Booking Summary */}
          <div className="bg-gradient-to-r from-blue-600 to-blue-800 text-white p-8">
            <h1 className="text-3xl font-bold mb-6">Complete Your Payment</h1>

            {/* Destination Details */}
            <div className="space-y-4">
              <div className="flex items-center space-x-3">
                <FaMapMarkerAlt className="text-xl" />
                <span className="text-lg">{bookingDetails.destinationName}</span>
              </div>

              <div className="flex items-center space-x-3">
                <FaCalendarAlt className="text-xl" />
                <span className="text-lg">
                  {bookingDetails.checkIn} to {bookingDetails.checkOut}
                </span>
              </div>

              <div className="flex items-center space-x-3">
                <FaUsers className="text-xl" />
                <span className="text-lg">{bookingDetails.guests} Guest(s)</span>
              </div>

              <div className="flex items-center space-x-3 pt-4 border-t border-blue-400">
                <FaRupeeSign className="text-2xl font-bold" />
                <span className="text-3xl font-bold">{bookingDetails.totalPrice.toLocaleString()}</span>
              </div>
            </div>
          </div>

          {/* Payment Methods Selection */}
          <div className="p-8">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">Choose Payment Method</h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
              {/* Card Payment */}
              <div
                onClick={() => setSelectedPaymentMethod('card')}
                className={`p-4 rounded-lg border-2 cursor-pointer transition ${
                  selectedPaymentMethod === 'card'
                    ? 'border-blue-500 bg-blue-50'
                    : 'border-gray-200 bg-white hover:border-gray-300'
                }`}
              >
                <div className="flex items-center space-x-3">
                  <FaCreditCard
                    className={`text-2xl ${
                      selectedPaymentMethod === 'card' ? 'text-blue-600' : 'text-gray-400'
                    }`}
                  />
                  <div>
                    <h3 className="font-semibold text-gray-800">Credit/Debit Card</h3>
                    <p className="text-sm text-gray-500">Visa, Mastercard, RuPay</p>
                  </div>
                </div>
              </div>

              {/* UPI Payment */}
              <div
                onClick={() => setSelectedPaymentMethod('upi')}
                className={`p-4 rounded-lg border-2 cursor-pointer transition ${
                  selectedPaymentMethod === 'upi'
                    ? 'border-blue-500 bg-blue-50'
                    : 'border-gray-200 bg-white hover:border-gray-300'
                }`}
              >
                <div className="flex items-center space-x-3">
                  <FaMobile
                    className={`text-2xl ${
                      selectedPaymentMethod === 'upi' ? 'text-blue-600' : 'text-gray-400'
                    }`}
                  />
                  <div>
                    <h3 className="font-semibold text-gray-800">UPI</h3>
                    <p className="text-sm text-gray-500">GPay, PhonePe, Paytm</p>
                  </div>
                </div>
              </div>

              {/* PhonePe */}
              <div
                onClick={() => setSelectedPaymentMethod('phonepe')}
                className={`p-4 rounded-lg border-2 cursor-pointer transition ${
                  selectedPaymentMethod === 'phonepe'
                    ? 'border-blue-500 bg-blue-50'
                    : 'border-gray-200 bg-white hover:border-gray-300'
                }`}
              >
                <div className="flex items-center space-x-3">
                  <SiPhonepe
                    className={`text-2xl ${
                      selectedPaymentMethod === 'phonepe' ? 'text-blue-600' : 'text-gray-400'
                    }`}
                  />
                  <div>
                    <h3 className="font-semibold text-gray-800">PhonePe</h3>
                    <p className="text-sm text-gray-500">Fast & Secure</p>
                  </div>
                </div>
              </div>

              {/* Paytm */}
              <div
                onClick={() => setSelectedPaymentMethod('paytm')}
                className={`p-4 rounded-lg border-2 cursor-pointer transition ${
                  selectedPaymentMethod === 'paytm'
                    ? 'border-blue-500 bg-blue-50'
                    : 'border-gray-200 bg-white hover:border-gray-300'
                }`}
              >
                <div className="flex items-center space-x-3">
                  <SiPaytm
                    className={`text-2xl ${
                      selectedPaymentMethod === 'paytm' ? 'text-blue-600' : 'text-gray-400'
                    }`}
                  />
                  <div>
                    <h3 className="font-semibold text-gray-800">Paytm</h3>
                    <p className="text-sm text-gray-500">Wallet & UPI</p>
                  </div>
                </div>
              </div>

              {/* Google Pay */}
              <div
                onClick={() => setSelectedPaymentMethod('gpay')}
                className={`p-4 rounded-lg border-2 cursor-pointer transition ${
                  selectedPaymentMethod === 'gpay'
                    ? 'border-blue-500 bg-blue-50'
                    : 'border-gray-200 bg-white hover:border-gray-300'
                }`}
              >
                <div className="flex items-center space-x-3">
                  <FaGoogle
                    className={`text-2xl ${
                      selectedPaymentMethod === 'gpay' ? 'text-blue-600' : 'text-gray-400'
                    }`}
                  />
                  <div>
                    <h3 className="font-semibold text-gray-800">Google Pay</h3>
                    <p className="text-sm text-gray-500">Instant & Easy</p>
                  </div>
                </div>
              </div>

              {/* Apple Pay */}
              <div
                onClick={() => setSelectedPaymentMethod('applepay')}
                className={`p-4 rounded-lg border-2 cursor-pointer transition ${
                  selectedPaymentMethod === 'applepay'
                    ? 'border-blue-500 bg-blue-50'
                    : 'border-gray-200 bg-white hover:border-gray-300'
                }`}
              >
                <div className="flex items-center space-x-3">
                  <FaApple
                    className={`text-2xl ${
                      selectedPaymentMethod === 'applepay' ? 'text-blue-600' : 'text-gray-400'
                    }`}
                  />
                  <div>
                    <h3 className="font-semibold text-gray-800">Apple Pay</h3>
                    <p className="text-sm text-gray-500">Secure & Quick</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Payment Info Box */}
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-8">
              <p className="text-blue-800">
                <span className="font-semibold">✓ Secure Payment:</span> All transactions are encrypted and secured by Razorpay.
                Your payment information is never stored on our servers.
              </p>
            </div>

            {/* Payment Button */}
            <button
              onClick={handlePayment}
              disabled={loading || paymentStatus === 'success'}
              className={`w-full py-3 px-6 rounded-lg font-bold text-white text-lg transition ${
                loading || paymentStatus === 'success'
                  ? 'bg-gray-400 cursor-not-allowed'
                  : 'bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800'
              }`}
            >
              {loading ? (
                <span className="flex items-center justify-center space-x-2">
                  <FaSpinner className="animate-spin" />
                  <span>Processing...</span>
                </span>
              ) : (
                <span className="flex items-center justify-center space-x-2">
                  <FaRupeeSign />
                  <span>Pay ₹{bookingDetails.totalPrice.toLocaleString()}</span>
                </span>
              )}
            </button>

            {/* Secure Badge */}
            <div className="mt-6 text-center text-gray-600 text-sm">
              <p>🔒 Powered by Razorpay | Your most trusted payment gateway in India</p>
            </div>
          </div>
        </div>

        {/* Payment Details Table */}
        <div className="bg-white rounded-lg shadow-lg p-8 mt-8">
          <h2 className="text-xl font-bold text-gray-800 mb-6">Booking Details</h2>

          <div className="space-y-4">
            <div className="flex justify-between items-center pb-4 border-b">
              <span className="text-gray-600">Destination</span>
              <span className="font-semibold text-gray-800">{bookingDetails.destinationName}</span>
            </div>

            <div className="flex justify-between items-center pb-4 border-b">
              <span className="text-gray-600">Check-in Date</span>
              <span className="font-semibold text-gray-800">{bookingDetails.checkIn}</span>
            </div>

            <div className="flex justify-between items-center pb-4 border-b">
              <span className="text-gray-600">Check-out Date</span>
              <span className="font-semibold text-gray-800">{bookingDetails.checkOut}</span>
            </div>

            <div className="flex justify-between items-center pb-4 border-b">
              <span className="text-gray-600">Number of Guests</span>
              <span className="font-semibold text-gray-800">{bookingDetails.guests}</span>
            </div>

            <div className="flex justify-between items-center pt-4">
              <span className="text-lg font-bold text-gray-800">Total Amount</span>
              <span className="text-2xl font-bold text-blue-600">
                ₹{bookingDetails.totalPrice.toLocaleString()}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Payment;
