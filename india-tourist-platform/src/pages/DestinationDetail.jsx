import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  FaMapMarkerAlt,
  FaStar,
  FaRupeeSign,
  FaCalendarAlt,
  FaArrowLeft,
  FaCheckCircle,
} from 'react-icons/fa';
import { useTourism } from '../context/TourismContext';

const DestinationDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { destinations, addBooking, user } = useTourism();
  const [guests, setGuests] = useState(1);
  const [checkIn, setCheckIn] = useState('');
  const [checkOut, setCheckOut] = useState('');
  const [bookingConfirmed, setBookingConfirmed] = useState(false);

  const destination = destinations.find((d) => d.id === id);

  if (!destination) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <h1 className="text-3xl font-bold text-dark mb-4">Destination not found</h1>
          <button
            onClick={() => navigate('/destinations')}
            className="text-primary hover:underline"
          >
            Go back to destinations
          </button>
        </div>
      </div>
    );
  }

  const handleBooking = () => {
    if (!user) {
      navigate('/login');
      return;
    }

    if (!checkIn || !checkOut || guests < 1) {
      alert('Please fill in all booking details');
      return;
    }

    const booking = {
      id: `booking-${Date.now()}`,
      destinationId: destination.id,
      destinationName: destination.name,
      checkIn,
      checkOut,
      guests,
      totalPrice: destination.price * guests,
      status: 'Confirmed',
      bookingDate: new Date().toISOString().split('T')[0],
    };

    addBooking(booking);
    setBookingConfirmed(true);

    setTimeout(() => {
      navigate('/bookings');
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-6xl mx-auto px-4">
        {/* Back Button */}
        <button
          onClick={() => navigate(-1)}
          className="flex items-center space-x-2 text-primary hover:text-secondary mb-6 font-semibold"
        >
          <FaArrowLeft />
          <span>Go Back</span>
        </button>

        {bookingConfirmed && (
          <div className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded-lg mb-6 flex items-center space-x-2">
            <FaCheckCircle />
            <span>Booking confirmed! Redirecting to your bookings...</span>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2">
            {/* Hero Image */}
            <div className="rounded-lg overflow-hidden shadow-lg mb-6 h-96">
              <img
                src={destination.image}
                alt={destination.name}
                className="w-full h-full object-cover"
              />
            </div>

            {/* Basic Info */}
            <div className="bg-white rounded-lg shadow-md p-6 mb-6">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h1 className="text-4xl font-bold text-dark mb-2">{destination.name}</h1>
                  <div className="flex items-center text-secondary mb-4">
                    <FaMapMarkerAlt className="mr-2" size={16} />
                    <span className="text-lg">{destination.state}</span>
                  </div>
                </div>
                <div className="text-right">
                  <div className="flex items-center justify-end mb-2">
                    <FaStar className="text-yellow-400 mr-1" size={20} />
                    <span className="text-2xl font-bold text-dark">{destination.rating}</span>
                    <span className="text-gray-600 ml-2">({destination.reviews} reviews)</span>
                  </div>
                </div>
              </div>

              <p className="text-gray-600 text-lg mb-4">{destination.longDescription}</p>
            </div>

            {/* Key Details */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
              <div className="bg-white rounded-lg shadow-md p-4">
                <p className="text-gray-600 text-sm mb-2">Best Time</p>
                <p className="text-dark font-semibold">{destination.bestTime}</p>
              </div>
              <div className="bg-white rounded-lg shadow-md p-4">
                <p className="text-gray-600 text-sm mb-2">Distance</p>
                <p className="text-dark font-semibold">{destination.distance}</p>
              </div>
              <div className="bg-white rounded-lg shadow-md p-4">
                <p className="text-gray-600 text-sm mb-2">Category</p>
                <p className="text-dark font-semibold">{destination.category}</p>
              </div>
              <div className="bg-white rounded-lg shadow-md p-4">
                <p className="text-gray-600 text-sm mb-2">Price</p>
                <p className="text-primary font-bold flex items-center">
                  <FaRupeeSign size={14} />
                  <span>{destination.price}</span>
                </p>
              </div>
            </div>

            {/* Attractions */}
            <div className="bg-white rounded-lg shadow-md p-6 mb-6">
              <h3 className="text-2xl font-bold text-dark mb-4">Attractions</h3>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {destination.attractions.map((attraction, idx) => (
                  <div key={idx} className="bg-light p-3 rounded-lg">
                    <p className="text-dark font-semibold">{attraction}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Activities */}
            <div className="bg-white rounded-lg shadow-md p-6">
              <h3 className="text-2xl font-bold text-dark mb-4">Activities</h3>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {destination.activities.map((activity, idx) => (
                  <div key={idx} className="bg-primary bg-opacity-10 border border-primary p-3 rounded-lg">
                    <p className="text-dark font-semibold">{activity}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Booking Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow-lg p-6 sticky top-20">
              <h3 className="text-2xl font-bold text-dark mb-6">Book Your Trip</h3>

              {/* Price Display */}
              <div className="bg-primary bg-opacity-10 p-4 rounded-lg mb-6">
                <p className="text-gray-600 text-sm mb-2">Total Price</p>
                <p className="text-3xl font-bold text-primary flex items-center">
                  <FaRupeeSign />
                  {destination.price * guests}
                </p>
                <p className="text-gray-600 text-xs mt-1">
                  ₹{destination.price} × {guests} guest{guests !== 1 ? 's' : ''}
                </p>
              </div>

              {/* Booking Form */}
              <div className="space-y-4">
                {/* Number of Guests */}
                <div>
                  <label className="block text-gray-700 font-semibold mb-2">Number of Guests</label>
                  <input
                    type="number"
                    min="1"
                    max="10"
                    value={guests}
                    onChange={(e) => setGuests(Math.max(1, parseInt(e.target.value) || 1))}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>

                {/* Check-in Date */}
                <div>
                  <label className="block text-gray-700 font-semibold mb-2">Check-in Date</label>
                  <input
                    type="date"
                    value={checkIn}
                    onChange={(e) => setCheckIn(e.target.value)}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>

                {/* Check-out Date */}
                <div>
                  <label className="block text-gray-700 font-semibold mb-2">Check-out Date</label>
                  <input
                    type="date"
                    value={checkOut}
                    onChange={(e) => setCheckOut(e.target.value)}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>

                {/* Booking Button */}
                <button
                  onClick={handleBooking}
                  disabled={bookingConfirmed}
                  className="w-full bg-primary hover:bg-secondary text-white font-bold py-3 rounded-lg transition disabled:opacity-50 flex items-center justify-center space-x-2"
                >
                  <FaCalendarAlt />
                  <span>{bookingConfirmed ? 'Booking Confirmed!' : 'Book Now'}</span>
                </button>
              </div>

              {/* Info Text */}
              <p className="text-gray-600 text-sm text-center mt-4">
                {user ? 'Complete your booking with secure payment' : 'Please login to book this destination'}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DestinationDetail;
