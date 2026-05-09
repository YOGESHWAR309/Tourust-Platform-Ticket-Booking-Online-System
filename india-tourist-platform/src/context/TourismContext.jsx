import React, { createContext, useContext, useState, useCallback } from 'react';

const TourismContext = createContext();

export const TourismProvider = ({ children, destinations }) => {
  const [bookings, setBookings] = useState([]);
  const [reviews, setReviews] = useState([]);
  const [user, setUser] = useState(null);

  const addBooking = useCallback((booking) => {
    setBookings((prev) => [...prev, booking]);
  }, []);

  const removeBooking = useCallback((bookingId) => {
    setBookings((prev) => prev.filter((b) => b.id !== bookingId));
  }, []);

  const addReview = useCallback((review) => {
    setReviews((prev) => [...prev, review]);
  }, []);

  const filterDestinations = useCallback(
    (category) => {
      if (category === 'All') return destinations;
      return destinations.filter((d) => d.category === category);
    },
    [destinations]
  );

  const searchDestinations = useCallback(
    (query) => {
      const lowerQuery = query.toLowerCase();
      return destinations.filter(
        (d) =>
          d.name.toLowerCase().includes(lowerQuery) ||
          d.state.toLowerCase().includes(lowerQuery) ||
          d.description.toLowerCase().includes(lowerQuery)
      );
    },
    [destinations]
  );

  const value = {
    destinations,
    bookings,
    reviews,
    user,
    addBooking,
    removeBooking,
    addReview,
    setUser,
    filterDestinations,
    searchDestinations,
  };

  return <TourismContext.Provider value={value}>{children}</TourismContext.Provider>;
};

export const useTourism = () => {
  const context = useContext(TourismContext);
  if (!context) {
    throw new Error('useTourism must be used within TourismProvider');
  }
  return context;
};
