import React, { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { Search, Grid, List } from 'lucide-react';
import LandCard from '../components/LandCard';
import { lands } from '../data/lands';
import { FilterOptions } from '../types';

const Lands: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [filters, setFilters] = useState<FilterOptions>({
    location: 'All Locations',
    minPrice: 0,
    maxPrice: 0,
    type: '',
    category: '',
    minSize: 0,
    maxSize: 0
  });

  const filteredLands = useMemo(() => {
    return lands.filter(land => {
      const matchesSearch = land.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           land.location.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           land.description.toLowerCase().includes(searchTerm.toLowerCase());
      
      const matchesLocation = filters.location === 'All Locations' || 
                             land.location.toLowerCase().includes(filters.location.toLowerCase());
      
      const matchesPrice = (!filters.minPrice || land.price >= filters.minPrice) &&
                          (!filters.maxPrice || land.price <= filters.maxPrice);
      
      const matchesType = !filters.type || land.type === filters.type;
      
      const matchesCategory = !filters.category || land.category === filters.category;
      
      const matchesSize = (!filters.minSize || land.size >= filters.minSize) &&
                         (!filters.maxSize || land.size <= filters.maxSize);

      return matchesSearch && matchesLocation && matchesPrice && matchesType && matchesCategory && matchesSize;
    });
  }, [lands, searchTerm, filters]);

  return (
    <div className="min-h-screen bg-gray-50 pt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-8"
        >
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Prime <span className="text-amber-600">Land</span> Opportunities
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Invest in Kenya's growing economy with carefully curated land listings for development and investment
          </p>
        </motion.div>

        {/* Single Unified Filter Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="bg-white rounded-3xl shadow-2xl p-6 mb-8 border border-amber-100"
        >
          {/* Search Bar */}
          <div className="mb-6">
            <div className="relative">
              <Search className="absolute left-4 top-4 w-6 h-6 text-gray-400" />
              <input
                type="text"
                placeholder="Search land by location, type, or keywords..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-12 pr-4 py-4 text-lg border-2 border-gray-200 rounded-2xl focus:ring-4 focus:ring-amber-500/20 focus:border-amber-500 transition-all duration-300 bg-gray-50 hover:bg-white"
              />
            </div>
          </div>

          {/* Filter Controls Row */}
          <div className="flex flex-col lg:flex-row gap-4 items-center justify-between mb-6">
            {/* Left side - Quick Filters */}
            <div className="flex flex-wrap gap-3 items-center">
              <select
                value={filters.location}
                onChange={(e) => setFilters({...filters, location: e.target.value})}
                className="px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-amber-500 focus:border-amber-500 bg-white min-w-[140px]"
              >
                <option value="All Locations">All Locations</option>
                <option value="Nairobi">Nairobi</option>
                <option value="Kiambu">Kiambu</option>
                <option value="Machakos">Machakos</option>
                <option value="Kajiado">Kajiado</option>
                <option value="Nakuru">Nakuru</option>
              </select>

              <select
                value={filters.type}
                onChange={(e) => setFilters({...filters, type: e.target.value})}
                className="px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-amber-500 focus:border-amber-500 bg-white min-w-[120px]"
              >
                <option value="">All Types</option>
                <option value="sale">For Sale</option>
                <option value="lease">For Lease</option>
              </select>

              <select
                value={filters.category}
                onChange={(e) => setFilters({...filters, category: e.target.value})}
                className="px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-amber-500 focus:border-amber-500 bg-white min-w-[140px]"
              >
                <option value="">All Categories</option>
                <option value="residential">Residential</option>
                <option value="commercial">Commercial</option>
                <option value="agricultural">Agricultural</option>
                <option value="industrial">Industrial</option>
              </select>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => {
                  setSearchTerm('');
                  setFilters({
                    location: 'All Locations',
                    minPrice: 0,
                    maxPrice: 0,
                    type: '',
                    category: '',
                    minSize: 0,
                    maxSize: 0
                  });
                }}
                className="px-4 py-2 bg-gray-100 text-gray-600 rounded-lg hover:bg-gray-200 transition-all duration-300 whitespace-nowrap"
              >
                Clear All
              </motion.button>
            </div>

            {/* Right side - Results count and view toggle */}
            <div className="flex items-center gap-4">
              <span className="text-gray-600 font-medium whitespace-nowrap">
                {filteredLands.length} land listings found
              </span>
              <div className="flex bg-gray-100 rounded-xl p-1">
                <button
                  onClick={() => setViewMode('grid')}
                  className={`p-3 rounded-lg transition-all duration-300 ${
                    viewMode === 'grid' 
                      ? 'bg-amber-500 text-white shadow-lg' 
                      : 'text-gray-600 hover:text-amber-600 hover:bg-white'
                  }`}
                >
                  <Grid className="w-5 h-5" />
                </button>
                <button
                  onClick={() => setViewMode('list')}
                  className={`p-3 rounded-lg transition-all duration-300 ${
                    viewMode === 'list' 
                      ? 'bg-amber-500 text-white shadow-lg' 
                      : 'text-gray-600 hover:text-amber-600 hover:bg-white'
                  }`}
                >
                  <List className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>

          {/* Price Range Filters */}
          <div className="flex flex-wrap gap-4 items-center">
            <div className="flex items-center gap-2">
              <label className="text-gray-600 font-medium whitespace-nowrap">Price Range:</label>
              <input
                type="number"
                placeholder="Min Price"
                value={filters.minPrice || ''}
                onChange={(e) => setFilters({...filters, minPrice: Number(e.target.value)})}
                className="px-3 py-2 border-2 border-gray-200 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-amber-500 w-32"
              />
              <span className="text-gray-400">to</span>
              <input
                type="number"
                placeholder="Max Price"
                value={filters.maxPrice || ''}
                onChange={(e) => setFilters({...filters, maxPrice: Number(e.target.value)})}
                className="px-3 py-2 border-2 border-gray-200 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-amber-500 w-32"
              />
            </div>

            <div className="flex items-center gap-2">
              <label className="text-gray-600 font-medium whitespace-nowrap">Size (Acres):</label>
              <input
                type="number"
                placeholder="Min Size"
                value={filters.minSize || ''}
                onChange={(e) => setFilters({...filters, minSize: Number(e.target.value)})}
                className="px-3 py-2 border-2 border-gray-200 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-amber-500 w-28"
              />
              <span className="text-gray-400">to</span>
              <input
                type="number"
                placeholder="Max Size"
                value={filters.maxSize || ''}
                onChange={(e) => setFilters({...filters, maxSize: Number(e.target.value)})}
                className="px-3 py-2 border-2 border-gray-200 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-amber-500 w-28"
              />
            </div>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => {
                setSearchTerm('');
                setFilters({
                  location: 'All Locations',
                  minPrice: 0,
                  maxPrice: 0,
                  type: '',
                  category: '',
                  minSize: 0,
                  maxSize: 0
                });
              }}
              className="px-4 py-2 bg-gray-100 text-gray-600 rounded-lg hover:bg-gray-200 transition-all duration-300 whitespace-nowrap"
            >
              Clear All
            </motion.button>
          </div>
        </motion.div>

        {/* Lands Grid - Full Width */}
        <div className="w-full">
          {filteredLands.length === 0 ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-16"
            >
              <div className="w-32 h-32 bg-gradient-to-br from-amber-100 to-amber-200 rounded-full flex items-center justify-center mx-auto mb-6">
                <Search className="w-16 h-16 text-amber-600" />
              </div>
              <h3 className="text-2xl font-semibold text-gray-900 mb-4">
                No land found
              </h3>
              <p className="text-gray-600 text-lg max-w-md mx-auto">
                Try adjusting your search criteria or filters to discover more land opportunities.
              </p>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => {
                  setSearchTerm('');
                  setFilters({
                    location: 'All Locations',
                    minPrice: 0,
                    maxPrice: 0,
                    type: '',
                    category: '',
                    minSize: 0,
                    maxSize: 0
                  });
                }}
                className="mt-6 bg-gradient-to-r from-amber-500 to-amber-600 text-white px-8 py-3 rounded-xl font-semibold hover:from-amber-600 hover:to-amber-700 transition-all duration-300"
              >
                Clear All Filters
              </motion.button>
            </motion.div>
          ) : (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6 }}
              className={`grid gap-6 ${
                viewMode === 'grid' 
                  ? 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3' 
                  : 'grid-cols-1'
              }`}
            >
              {filteredLands.map((land, index) => (
                <LandCard 
                  key={land.id} 
                  land={land} 
                  index={index} 
                />
              ))}
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Lands;