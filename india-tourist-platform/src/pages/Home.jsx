import React from 'react';
import { Link } from 'react-router-dom';
import { FaArrowRight } from 'react-icons/fa';
import DestinationCard from '../components/DestinationCard';
import { useTourism } from '../context/TourismContext';

const Home = () => {
  const { destinations } = useTourism();
  const featuredDestinations = destinations.slice(0, 30);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-secondary via-primary to-accent text-white py-20 px-4">
        <div className="max-w-6xl mx-auto text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-4">Explore India</h1>
          <p className="text-xl md:text-2xl mb-8">
            Discover the incredible beauty, culture, and heritage of India
          </p>
          <Link
            to="/destinations"
            className="inline-flex items-center space-x-2 bg-white text-primary px-8 py-3 rounded-lg font-semibold hover:bg-opacity-90 transition"
          >
            <span>Explore Destinations</span>
            <FaArrowRight />
          </Link>
        </div>
      </section>

      {/* Featured Destinations */}
      <section className="max-w-7xl mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-dark mb-4">Featured Destinations</h2>
          <p className="text-gray-600 text-lg">
            Handpicked destinations showcasing the best of India
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {featuredDestinations.map((destination) => (
            <DestinationCard key={destination.id} destination={destination} />
          ))}
        </div>

        <div className="text-center mt-12">
          <Link
            to="/destinations"
            className="inline-flex items-center space-x-2 bg-primary text-white px-8 py-3 rounded-lg font-semibold hover:bg-opacity-90 transition"
          >
            <span>View All Destinations</span>
            <FaArrowRight />
          </Link>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="bg-white py-16 px-4 border-t">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-center text-dark mb-12">Why Choose India Tour?</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: 'Expert Guides',
                description: 'Professional and knowledgeable guides for authentic experiences',
              },
              {
                title: 'Best Prices',
                description: 'Competitive pricing with quality assurance on all packages',
              },
              {
                title: 'Easy Bookings',
                description: 'Simple and secure online booking system for convenience',
              },
            ].map((feature, idx) => (
              <div key={idx} className="text-center p-6 rounded-lg hover:shadow-lg transition">
                <h3 className="text-2xl font-bold text-primary mb-3">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="bg-gradient-to-r from-primary to-accent text-white py-16 px-4">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-4">Ready for Your Indian Adventure?</h2>
          <p className="text-xl mb-8">Book your next journey with us today</p>
          <Link
            to="/destinations"
            className="inline-block bg-white text-primary px-8 py-3 rounded-lg font-semibold hover:bg-opacity-90 transition"
          >
            Start Exploring
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Home;
