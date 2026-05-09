import React from 'react';
import { FaTrash, FaCheckCircle, FaCalendarAlt, FaUsers, FaRupeeSign } from 'react-icons/fa';
import { useTourism } from '../context/TourismContext';
import { Link } from 'react-router-dom';

const Bookings = () => {
  const { bookings, removeBooking } = useTourism();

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
                  <button
                    onClick={() => removeBooking(booking.id)}
                    className="flex items-center space-x-2 text-red-500 hover:text-red-700 font-semibold transition"
                  >
                    <FaTrash />
                    <span>Cancel Booking</span>
                  </button>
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
