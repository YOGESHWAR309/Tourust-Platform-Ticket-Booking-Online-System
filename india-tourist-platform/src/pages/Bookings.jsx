import React, { useState, useEffect } from 'react';
import { FaTrash, FaCheckCircle, FaCalendarAlt, FaUsers, FaRupeeSign, FaCreditCard } from 'react-icons/fa';
import { useTourism } from '../context/TourismContext';
import { Link, useNavigate } from 'react-router-dom';

const Bookings = () => {
  const { bookings, removeBooking } = useTourism();
  const navigate = useNavigate();
  const [user, setUser] = useState(null);

  // Check if user is logged in
  useEffect(() => {
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      try {
        setUser(JSON.parse(storedUser));
      } catch (e) {
        console.error('Error parsing user:', e);
      }
    }
  }, []);

  const handlePayment = (booking) => {
    // Check if user is logged in
    if (!user) {
      navigate('/login', {
        state: {
          message: 'Please login to continue with payment',
        },
      });
      return;
    }

    navigate(`/payment/${booking.id}`, {
      state: {
        bookingDetails: booking,
      },
    });
  };

  if (bookings.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50 py-12">
        <div className="max-w-6xl mx-auto px-4">
          <h1 className="text-4xl font-bold text-dark mb-8">My Bookings</h1>
          <div className="bg-white rounded-lg shadow-md p-12 text-center">
            <p className="text-xl text-gray-600 mb-6">You have no bookings yet.</p>
            <Link
              to="/destinations"
              className="inline-block bg-primary text-white px-8 py-3 rounded-lg font-semibold hover:bg-secondary transition"
            >
              Browse Destinations
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-6xl mx-auto px-4">
        {!user && bookings.length > 0 && (
          <div className="bg-blue-50 border-2 border-blue-400 rounded-lg p-4 mb-6">
            <p className="text-blue-800 font-semibold">
              💡 Please <Link to="/login" className="text-blue-600 underline">login</Link> to make payment for your bookings.
            </p>
          </div>
        )}
        
        <h1 className="text-4xl font-bold text-dark mb-8">My Bookings</h1>

        <div className="space-y-6">
          {bookings.map((booking) => (
            <div
              key={booking.id}
              className="bg-white rounded-lg shadow-md hover:shadow-lg transition overflow-hidden"
            >
              <div className="p-6">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="text-2xl font-bold text-dark mb-2">{booking.destinationName}</h3>
                    <div className="flex items-center space-x-4 text-gray-600">
                      <span className="flex items-center space-x-1">
                        <FaCalendarAlt />
                        <span>{booking.checkIn} to {booking.checkOut}</span>
                      </span>
                      <span className="flex items-center space-x-1">
                        <FaUsers />
                        <span>{booking.guests} guest{booking.guests !== 1 ? 's' : ''}</span>
                      </span>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="flex items-center justify-end space-x-1 text-lg font-bold text-primary mb-2">
                      <FaRupeeSign />
                      <span>{booking.totalPrice}</span>
                    </div>
                    <span
                      className={`px-4 py-2 rounded-lg font-semibold flex items-center space-x-1 ${
                        booking.status === 'Confirmed'
                          ? 'bg-green-100 text-green-700'
                          : 'bg-yellow-100 text-yellow-700'
                      }`}
                    >
                      <FaCheckCircle />
                      <span>{booking.status}</span>
                    </span>
                  </div>
                </div>

                <div className="border-t pt-4 flex justify-between items-center">
                  <p className="text-gray-600">
                    Booked on: <span className="font-semibold">{booking.bookingDate}</span>
                  </p>
                  <div className="flex items-center space-x-3">
                    {booking.status !== 'Paid' && (
                      <button
                        onClick={() => handlePayment(booking)}
                        className={`flex items-center space-x-2 px-4 py-2 rounded-lg font-semibold transition ${
                          user
                            ? 'bg-blue-500 text-white hover:bg-blue-600 cursor-pointer'
                            : 'bg-gray-300 text-gray-600 cursor-not-allowed'
                        }`}
                        disabled={!user}
                        title={!user ? 'Please login to make payment' : 'Click to proceed with payment'}
                      >
                        <FaCreditCard />
                        <span>Pay Now</span>
                      </button>
                    )}
                    <button
                      onClick={() => removeBooking(booking.id)}
                      className="flex items-center space-x-2 text-red-500 hover:text-red-700 font-semibold transition"
                    >
                      <FaTrash />
                      <span>Cancel</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-8 bg-blue-50 border border-blue-200 rounded-lg p-6">
          <p className="text-blue-800">
            <span className="font-semibold">Note:</span> All bookings are subject to our cancellation
            policy. For modifications or cancellations, please contact our support team.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Bookings;
