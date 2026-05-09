import React from 'react';
import { FaMapMarkerAlt, FaStar, FaRupeeSign } from 'react-icons/fa';
import { Link } from 'react-router-dom';

const DestinationCard = ({ destination }) => {
  return (
    <Link to={`/destination/${destination.id}`}>
      <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300 cursor-pointer transform hover:scale-105">
        <div className="relative h-48 overflow-hidden">
          <img
            src={destination.image}
            alt={destination.name}
            className="w-full h-full object-cover"
          />
          <div className="absolute top-3 right-3 bg-primary text-white px-3 py-1 rounded-full text-sm font-semibold">
            {destination.category}
          </div>
        </div>
        <div className="p-4">
          <h3 className="text-xl font-bold text-dark mb-2">{destination.name}</h3>
          <div className="flex items-center text-secondary mb-2">
            <FaMapMarkerAlt className="mr-2" size={16} />
            <span className="text-sm">{destination.state}</span>
          </div>
          <p className="text-gray-600 text-sm mb-3 line-clamp-2">{destination.description}</p>
          <div className="flex justify-between items-center mb-3">
            <div className="flex items-center">
              <FaStar className="text-yellow-400 mr-1" size={16} />
              <span className="font-semibold text-dark">{destination.rating}</span>
              <span className="text-gray-500 text-sm ml-1">({destination.reviews})</span>
            </div>
          </div>
          <div className="flex justify-between items-center">
            <div className="flex items-center text-accent font-bold text-lg">
              <FaRupeeSign size={16} />
              <span>{destination.price}</span>
              <span className="text-sm text-gray-600 ml-1 font-normal">/person</span>
            </div>
            <button className="bg-primary text-white px-3 py-2 rounded text-sm font-semibold hover:bg-opacity-90">
              Explore
            </button>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default DestinationCard;
