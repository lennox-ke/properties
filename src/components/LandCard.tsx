import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Square, MapPin, Calendar, TreePine, Heart, Eye } from 'lucide-react';
import { Land } from '../types';

interface LandCardProps {
  land: Land;
  index: number;
}

const LandCard: React.FC<LandCardProps> = ({ land, index }) => {
  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-KE', {
      style: 'currency',
      currency: 'KES',
      minimumFractionDigits: 0,
    }).format(price);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      whileHover={{ y: -12, scale: 1.02 }}
      className="bg-white rounded-3xl shadow-xl hover:shadow-2xl transition-all duration-500 overflow-hidden group border border-gray-100"
    >
      {/* Image Container */}
      <div className="relative h-72 overflow-hidden">
        <img
          src={land.images[0] || `https://images.pexels.com/photos/1029757/pexels-photo-1029757.jpeg?auto=compress&cs=tinysrgb&w=1200`}
          alt={land.title}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
        />
        
        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
        
        {/* Top Badges */}
        <div className="absolute top-4 left-4 flex space-x-2">
          <motion.span 
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: index * 0.1 + 0.3 }}
            className={`px-4 py-2 rounded-full text-sm font-bold backdrop-blur-md ${
              land.type === 'sale' 
                ? 'bg-emerald-500/90 text-white' 
                : 'bg-amber-500/90 text-white'
            }`}
          >
            For {land.type === 'sale' ? 'Sale' : 'Lease'}
          </motion.span>
          <motion.span 
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: index * 0.1 + 0.4 }}
            className="px-4 py-2 bg-white/90 backdrop-blur-md text-gray-800 rounded-full text-sm font-bold capitalize"
          >
            {land.category}
          </motion.span>
        </div>
        
        {/* Action Buttons */}
        <div className="absolute top-4 right-4 flex space-x-2">
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            className="w-10 h-10 bg-white/90 backdrop-blur-md rounded-full flex items-center justify-center hover:bg-white transition-colors duration-300"
          >
            <Heart className="w-5 h-5 text-gray-600 hover:text-red-500" />
          </motion.button>
        </div>

        {/* Price Badge */}
        <div className="absolute bottom-4 left-4">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.1 + 0.5 }}
            className="bg-white/95 backdrop-blur-md rounded-2xl px-4 py-2"
          >
            <p className="text-2xl font-bold text-amber-600">
              {formatPrice(land.price)}
            </p>
            {land.type === 'lease' && (
              <p className="text-sm text-gray-600">lease amount</p>
            )}
          </motion.div>
        </div>
      </div>

      {/* Content */}
      <div className="p-6">
        <div className="flex items-center text-sm text-gray-500 mb-3">
          <MapPin className="w-4 h-4 mr-2 text-amber-600" />
          <span className="font-medium">{land.location}</span>
        </div>
        
        <h3 className="text-xl font-bold text-gray-900 mb-3 line-clamp-2 group-hover:text-amber-600 transition-colors duration-300">
          {land.title}
        </h3>
        
        <p className="text-gray-600 text-sm mb-4 line-clamp-2 leading-relaxed">
          {land.description}
        </p>

        {/* Land Features */}
        <div className="flex items-center justify-center mb-6 p-3 bg-gray-50 rounded-xl">
          <div className="flex items-center text-gray-600">
            <Square className="w-5 h-5 mr-2 text-amber-600" />
            <span className="font-semibold">{land.size} acres</span>
          </div>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between">
          <div className="flex items-center text-xs text-gray-400">
            <Calendar className="w-3 h-3 mr-1" />
            <span>Added {new Date(land.dateAdded).toLocaleDateString()}</span>
          </div>
          
          <Link to={`/land/${land.id}`}>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-gradient-to-r from-amber-500 to-amber-600 text-white px-6 py-3 rounded-xl font-semibold hover:from-amber-600 hover:to-amber-700 transition-all duration-300 flex items-center shadow-lg hover:shadow-xl"
            >
              <Eye className="w-4 h-4 mr-2" />
              View Details
            </motion.button>
          </Link>
        </div>
      </div>
    </motion.div>
  );
};

export default LandCard;