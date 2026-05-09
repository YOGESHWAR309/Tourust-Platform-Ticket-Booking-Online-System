import React, { useState, useEffect } from 'react';
import DestinationCard from '../components/DestinationCard';
import SearchFilter from '../components/SearchFilter';
import { useTourism } from '../context/TourismContext';

const Destinations = () => {
  const { destinations, filterDestinations, searchDestinations } = useTourism();
  const [filteredDestinations, setFilteredDestinations] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 12;

  // Update filteredDestinations when destinations change
  useEffect(() => {
    if (destinations && destinations.length > 0) {
      setFilteredDestinations(destinations);
      setCurrentPage(1);
    }
  }, [destinations]);

  const handleSearch = (query) => {
    setSearchQuery(query);
    setCurrentPage(1);
    if (query) {
      const results = searchDestinations(query);
      setFilteredDestinations(results);
    } else if (selectedCategory === 'All') {
      setFilteredDestinations(destinations);
    } else {
      setFilteredDestinations(filterDestinations(selectedCategory));
    }
  };

  const handleCategoryFilter = (category) => {
    setSelectedCategory(category);
    setCurrentPage(1);
    if (searchQuery) {
      const searched = searchDestinations(searchQuery);
      if (category === 'All') {
        setFilteredDestinations(searched);
      } else {
        setFilteredDestinations(searched.filter((d) => d.category === category));
      }
    } else {
      if (category === 'All') {
        setFilteredDestinations(destinations);
      } else {
        const filtered = filterDestinations(category);
        setFilteredDestinations(filtered);
      }
    }
  };

  const totalPages = Math.ceil(filteredDestinations.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedDestinations = filteredDestinations.slice(startIndex, startIndex + itemsPerPage);

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4">
        {/* Page Title */}
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold text-dark mb-4">Explore All Destinations</h1>
          <p className="text-xl text-gray-600">
            Discover {filteredDestinations.length} amazing places to visit in India
          </p>
        </div>

        {/* Search and Filter */}
        <SearchFilter onSearch={handleSearch} onCategoryFilter={handleCategoryFilter} />

        {/* Results Info */}
        <div className="mb-6 text-gray-600">
          <p>
            Showing {startIndex + 1} - {Math.min(startIndex + itemsPerPage, filteredDestinations.length)} of {destinations.length} destinations
          </p>
        </div>

        {/* Destinations Grid */}
        {filteredDestinations.length > 0 ? (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {paginatedDestinations.map((destination) => (
                <DestinationCard key={destination.id} destination={destination} />
              ))}
            </div>

            {/* Pagination Controls */}
            {totalPages > 1 && (
              <div className="flex justify-center items-center gap-2 mt-12">
                <button
                  onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
                  disabled={currentPage === 1}
                  className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Previous
                </button>

                <div className="flex gap-2">
                  {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                    <button
                      key={page}
                      onClick={() => setCurrentPage(page)}
                      className={`px-3 py-2 rounded ${
                        currentPage === page
                          ? 'bg-blue-600 text-white'
                          : 'bg-white text-blue-600 border border-blue-600 hover:bg-blue-50'
                      }`}
                    >
                      {page}
                    </button>
                  ))}
                </div>

                <button
                  onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
                  disabled={currentPage === totalPages}
                  className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Next
                </button>
              </div>
            )}
          </>
        ) : (
          <div className="text-center py-12">
            <p className="text-2xl text-gray-600 font-semibold">
              No destinations found matching your criteria.
            </p>
            <p className="text-gray-500 mt-2">Try adjusting your search or filters.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Destinations;
