import React from 'react';
import { useTourism } from '../context/TourismContext';
import { Link } from 'react-router-dom';
import { FaUser, FaEnvelope, FaPhone } from 'react-icons/fa';

const Profile = () => {
  const { user, bookings } = useTourism();

  if (!user) {
    return (
      <div className="min-h-screen bg-gray-50 py-12">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <h1 className="text-3xl font-bold text-dark mb-4">Please Login First</h1>
          <Link
            to="/login"
            className="inline-block bg-primary text-white px-8 py-3 rounded-lg font-semibold hover:bg-secondary transition"
          >
            Go to Login
          </Link>
        </div>
      </div>
    );
  }

  const userBookings = Array.isArray(bookings) ? bookings : [];
  const upcomingBookings = userBookings.filter((b) => b.status === 'Confirmed');
  const reviewCount = Array.isArray(user.reviews) ? user.reviews.length : 0;

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-6xl mx-auto px-4">
        <h1 className="text-4xl font-bold text-dark mb-8">My Profile</h1>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Profile Info */}
          <div className="md:col-span-1">
            <div className="bg-white rounded-lg shadow-md p-8">
              <div className="text-center mb-6">
                <div className="w-24 h-24 bg-gradient-to-br from-primary to-accent rounded-full mx-auto flex items-center justify-center mb-4">
                  <FaUser className="text-white text-4xl" />
                </div>
                <h2 className="text-2xl font-bold text-dark">{user.name}</h2>
              </div>

              <div className="space-y-4">
                <div className="flex items-center space-x-3 pb-4 border-b">
                  <FaEnvelope className="text-primary" />
                  <div>
                    <p className="text-gray-600 text-sm">Email</p>
                    <p className="text-dark font-semibold">{user.email}</p>
                  </div>
                </div>

                <div className="flex items-center space-x-3 pb-4 border-b">
                  <FaPhone className="text-primary" />
                  <div>
                    <p className="text-gray-600 text-sm">Phone</p>
                    <p className="text-dark font-semibold">{user.phone}</p>
                  </div>
                </div>

                <div className="bg-primary bg-opacity-10 p-4 rounded-lg">
                  <p className="text-sm text-gray-600">Member Since</p>
                  <p className="text-dark font-semibold">{new Date().toLocaleDateString()}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Booking Summary & Stats */}
          <div className="md:col-span-2">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
              <div className="bg-white rounded-lg shadow-md p-6 text-center">
                <p className="text-gray-600 text-sm mb-2">Total Bookings</p>
                <p className="text-4xl font-bold text-primary">{userBookings.length}</p>
              </div>
              <div className="bg-white rounded-lg shadow-md p-6 text-center">
                <p className="text-gray-600 text-sm mb-2">Upcoming</p>
                <p className="text-4xl font-bold text-accent">{upcomingBookings.length}</p>
              </div>
              <div className="bg-white rounded-lg shadow-md p-6 text-center">
                <p className="text-gray-600 text-sm mb-2">Reviews Given</p>
                <p className="text-4xl font-bold text-secondary">{reviewCount}</p>
              </div>
            </div>

            {/* Recent Bookings */}
            <div className="bg-white rounded-lg shadow-md p-6">
              <h3 className="text-2xl font-bold text-dark mb-6">Your Bookings</h3>

              {userBookings.length === 0 ? (
                <div className="text-center py-8">
                  <p className="text-gray-600 mb-4">No bookings yet</p>
                  <Link
                    to="/destinations"
                    className="inline-block bg-primary text-white px-6 py-2 rounded-lg font-semibold hover:bg-secondary transition"
                  >
                    Book a Destination
                  </Link>
                </div>
              ) : (
                <div className="space-y-4">
                  {userBookings.slice(0, 3).map((booking) => (
                    <div
                      key={booking.id}
                      className="flex justify-between items-center p-4 border rounded-lg hover:bg-gray-50 transition"
                    >
                      <div>
                        <p className="font-semibold text-dark">{booking.destinationName}</p>
                        <p className="text-sm text-gray-600">{booking.checkIn} to {booking.checkOut}</p>
                      </div>
                      <span className="text-primary font-bold">₹{booking.totalPrice}</span>
                    </div>
                  ))}
                  {userBookings.length > 3 && (
                    <Link
                      to="/bookings"
                      className="inline-block text-primary hover:text-secondary font-semibold mt-4"
                    >
                      View All Bookings →
                    </Link>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
