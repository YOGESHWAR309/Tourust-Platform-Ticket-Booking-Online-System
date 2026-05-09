import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FaMapMarkerAlt, FaUser, FaShoppingCart, FaSignOutAlt } from 'react-icons/fa';
import { useTourism } from '../context/TourismContext';

const Header = () => {
  const { user, setUser } = useTourism();
  const navigate = useNavigate();

  const handleLogout = () => {
    setUser(null);
    navigate('/');
  };

  return (
    <header className="bg-gradient-to-r from-secondary to-primary shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 py-4">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2">
            <FaMapMarkerAlt className="text-white text-2xl" />
            <span className="text-white text-2xl font-bold">India Tour</span>
          </Link>

          {/* Navigation Menu */}
          <nav className="hidden md:flex space-x-8">
            <Link to="/" className="text-white hover:text-accent transition">
              Home
            </Link>
            <Link to="/destinations" className="text-white hover:text-accent transition">
              Destinations
            </Link>
            <Link to="/about" className="text-white hover:text-accent transition">
              About
            </Link>
            <Link to="/contact" className="text-white hover:text-accent transition">
              Contact
            </Link>
          </nav>

          {/* Right Side Icons */}
          <div className="flex items-center space-x-4">
            <Link
              to="/bookings"
              className="text-white hover:text-accent transition flex items-center"
            >
              <FaShoppingCart size={20} />
            </Link>

            {user ? (
              <>
                <Link
                  to="/profile"
                  className="text-white hover:text-accent transition flex items-center"
                >
                  <FaUser size={20} />
                </Link>
                <button
                  onClick={handleLogout}
                  className="bg-accent hover:bg-opacity-90 text-white px-4 py-2 rounded-lg flex items-center space-x-2 transition"
                >
                  <FaSignOutAlt size={16} />
                  <span>Logout</span>
                </button>
              </>
            ) : (
              <Link
                to="/login"
                className="bg-accent hover:bg-opacity-90 text-white px-4 py-2 rounded-lg transition"
              >
                Login
              </Link>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
