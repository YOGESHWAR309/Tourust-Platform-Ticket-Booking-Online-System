import React from 'react';
import { FaFacebook, FaTwitter, FaInstagram, FaLinkedin, FaMapMarkerAlt } from 'react-icons/fa';
import { Link } from 'react-router-dom';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-dark text-white py-12">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* About Section */}
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <FaMapMarkerAlt size={24} className="text-primary" />
              <h3 className="text-2xl font-bold">India Tour</h3>
            </div>
            <p className="text-gray-400">
              Discover the beauty and culture of India with our comprehensive tourism platform.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4 text-primary">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <Link to="/" className="text-gray-400 hover:text-accent transition">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/destinations" className="text-gray-400 hover:text-accent transition">
                  Destinations
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-gray-400 hover:text-accent transition">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-gray-400 hover:text-accent transition">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Destinations */}
          <div>
            <h4 className="text-lg font-semibold mb-4 text-primary">Popular Destinations</h4>
            <ul className="space-y-2">
              <li>
                <a href="#" className="text-gray-400 hover:text-accent transition">
                  Taj Mahal
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-accent transition">
                  Kerala Backwaters
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-accent transition">
                  Jaipur City
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-accent transition">
                  Goa Beaches
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-accent transition">
                  Varanasi Ghats
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-accent transition">
                  Rishikesh
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-accent transition">
                  Ladakh
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-accent transition">
                  Mysore Palace
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-accent transition">
                  Sundarbans
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-accent transition">
                  Hampi Ruins
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-accent transition">
                  Udaipur Lakes
                </a>
              </li>
            </ul>
          </div>

          {/* Contact & Social */}
          <div>
            <h4 className="text-lg font-semibold mb-4 text-primary">Connect With Us</h4>
            <p className="text-gray-400 mb-4">Follow us on social media</p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-primary transition">
                <FaFacebook size={24} />
              </a>
              <a href="#" className="text-gray-400 hover:text-primary transition">
                <FaTwitter size={24} />
              </a>
              <a href="#" className="text-gray-400 hover:text-primary transition">
                <FaInstagram size={24} />
              </a>
              <a href="#" className="text-gray-400 hover:text-primary transition">
                <FaLinkedin size={24} />
              </a>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-gray-700 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400">
              &copy; {currentYear} India Tour Platform. All rights reserved.
            </p>
            <div className="flex space-x-6 mt-4 md:mt-0">
              <a href="#" className="text-gray-400 hover:text-accent transition">
                Privacy Policy
              </a>
              <a href="#" className="text-gray-400 hover:text-accent transition">
                Terms of Service
              </a>
              <a href="#" className="text-gray-400 hover:text-accent transition">
                Sitemap
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
