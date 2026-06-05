import React, { useEffect, useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

import Header from './components/Header.jsx';
import Footer from './components/Footer.jsx';
import { TourismProvider } from './context/TourismContext.jsx';
import { destinations as defaultDestinations } from './data/destinations.js';

// Pages
import Home from './pages/Home.jsx';
import Destinations from './pages/Destinations.jsx';
import DestinationDetail from './pages/DestinationDetail.jsx';
import Bookings from './pages/Bookings.jsx';
import Payment from './pages/Payment.jsx';
import Profile from './pages/Profile.jsx';
import About from './pages/About.jsx';
import Contact from './pages/Contact.jsx';
import Login from './pages/Login.jsx';

import './App.css';

function App() {
  const [destinations, setDestinations] = useState(defaultDestinations);

  useEffect(() => {
    fetch('http://localhost:5000/api/destinations')
      .then((res) => res.json())
      .then((data) => {
        if (data && Array.isArray(data) && data.length > 0) {
          console.log('Loaded destinations from API:', data.length);
          setDestinations(data);
        } else {
          console.log('Using default destinations');
          setDestinations(defaultDestinations);
        }
      })
      .catch((error) => {
        console.log('Error fetching destinations from API, using default:', error);
        setDestinations(defaultDestinations);
      });
  }, []);

  return (
    <Router>
      <TourismProvider destinations={destinations}>
        <div className="flex flex-col min-h-screen">
          <Header />

          <main className="flex-grow">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/destinations" element={<Destinations />} />
              <Route path="/destination/:id" element={<DestinationDetail />} />
              <Route path="/bookings" element={<Bookings />} />
              <Route path="/payment/:bookingId" element={<Payment />} />
              <Route path="/profile" element={<Profile />} />
              <Route path="/about" element={<About />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/login" element={<Login />} />
            </Routes>
          </main>

          <Footer />
        </div>
      </TourismProvider>
    </Router>
  );
}

export default App;