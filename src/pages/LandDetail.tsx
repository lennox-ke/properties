import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  MapPin, 
  Square, 
  Calendar, 
  ArrowLeft, 
  Share2, 
  Heart, 
  Phone,
  Mail,
  MessageSquare,
  TreePine,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';
import { lands } from '../data/lands';
import EnquiryForm from '../components/EnquiryForm';

const LandDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [showEnquiry, setShowEnquiry] = useState(false);
  const [selectedImage, setSelectedImage] = useState(0);
  
  const land = lands.find(l => l.id === id);

  if (!land) {
    return (
      <div className="min-h-screen pt-20 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Land Not Found</h2>
          <Link to="/lands" className="text-amber-600 hover:text-amber-700">
            Back to Lands
          </Link>
        </div>
      </div>
    );
  }

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-KE', {
      style: 'currency',
      currency: 'KES',
      minimumFractionDigits: 0,
    }).format(price);
  };

  const nextImage = () => {
    setSelectedImage((prev) => (prev + 1) % land.images.length);
  };

  const prevImage = () => {
    setSelectedImage((prev) => (prev - 1 + land.images.length) % land.images.length);
  };

  return (
    <div className="min-h-screen bg-gray-50 pt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Back Button */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-6"
        >
          <Link
            to="/lands"
            className="inline-flex items-center text-amber-600 hover:text-amber-700 transition-colors duration-300 font-medium"
          >
            <ArrowLeft className="w-5 h-5 mr-2" />
            Back to Lands
          </Link>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2">
            {/* Image Gallery */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="mb-8"
            >
              <div className="relative h-96 mb-4 rounded-3xl overflow-hidden">
                <img
                  src={land.images[selectedImage]}
                  alt={land.title}
                  className="w-full h-full object-cover"
                />
                
                {/* Navigation Arrows */}
                {land.images.length > 1 && (
                  <>
                    <button
                      onClick={prevImage}
                      className="absolute left-4 top-1/2 transform -translate-y-1/2 w-12 h-12 bg-white/90 backdrop-blur-md rounded-full flex items-center justify-center hover:bg-white transition-colors duration-300"
                    >
                      <ChevronLeft className="w-6 h-6 text-gray-800" />
                    </button>
                    <button
                      onClick={nextImage}
                      className="absolute right-4 top-1/2 transform -translate-y-1/2 w-12 h-12 bg-white/90 backdrop-blur-md rounded-full flex items-center justify-center hover:bg-white transition-colors duration-300"
                    >
                      <ChevronRight className="w-6 h-6 text-gray-800" />
                    </button>
                  </>
                )}

                {/* Image Counter */}
                {land.images.length > 1 && (
                  <div className="absolute bottom-4 right-4 bg-black/70 text-white px-3 py-1 rounded-full text-sm">
                    {selectedImage + 1} / {land.images.length}
                  </div>
                )}

                <div className="absolute top-4 left-4 flex space-x-2">
                  <span className={`px-3 py-1 rounded-full text-sm font-semibold ${
                    land.type === 'sale' 
                      ? 'bg-emerald-500 text-white' 
                      : 'bg-amber-500 text-white'
                  }`}>
                    For {land.type === 'sale' ? 'Sale' : 'Lease'}
                  </span>
                  <span className="px-3 py-1 bg-white/90 text-gray-800 rounded-full text-sm font-semibold capitalize">
                    {land.category}
                  </span>
                </div>
                <div className="absolute top-4 right-4 flex space-x-2">
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    className="w-10 h-10 bg-white/90 rounded-full flex items-center justify-center"
                  >
                    <Heart className="w-5 h-5 text-gray-600" />
                  </motion.button>
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    className="w-10 h-10 bg-white/90 rounded-full flex items-center justify-center"
                  >
                    <Share2 className="w-5 h-5 text-gray-600" />
                  </motion.button>
                </div>
              </div>

              {/* Thumbnail Gallery */}
              {land.images.length > 1 && (
                <div className="flex space-x-2 overflow-x-auto pb-2">
                  {land.images.map((image, index) => (
                    <button
                      key={index}
                      onClick={() => setSelectedImage(index)}
                      className={`flex-shrink-0 w-20 h-20 rounded-xl overflow-hidden border-2 transition-all duration-300 ${
                        selectedImage === index 
                          ? 'border-amber-500 ring-2 ring-amber-200' 
                          : 'border-gray-200 hover:border-amber-300'
                      }`}
                    >
                      <img
                        src={image}
                        alt={`${land.title} ${index + 1}`}
                        className="w-full h-full object-cover"
                      />
                    </button>
                  ))}
                </div>
              )}
            </motion.div>

            {/* Land Info */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="bg-white rounded-3xl p-8 shadow-xl mb-8 border border-gray-100"
            >
              <div className="flex items-center text-sm text-gray-500 mb-2">
                <MapPin className="w-4 h-4 mr-1" />
                <span>{land.location}</span>
              </div>
              
              <h1 className="text-3xl font-bold text-gray-900 mb-4">
                {land.title}
              </h1>

              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center text-gray-600">
                  <Square className="w-5 h-5 mr-2" />
                  <span>{land.size} acres</span>
                </div>
              </div>

              <div className="mb-6">
                <p className="text-3xl font-bold text-amber-600 mb-1">
                  {formatPrice(land.price)}
                </p>
                {land.type === 'lease' && (
                  <p className="text-gray-500">lease amount</p>
                )}
              </div>

              <div className="flex items-center text-sm text-gray-400 mb-6">
                <Calendar className="w-4 h-4 mr-1" />
                <span>Listed on {new Date(land.dateAdded).toLocaleDateString()}</span>
              </div>

              <div className="border-t pt-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Description</h3>
                <p className="text-gray-600 leading-relaxed">
                  {land.description}
                </p>
              </div>
            </motion.div>

            {/* Features */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="bg-white rounded-3xl p-8 shadow-xl border border-gray-100"
            >
              <h3 className="text-xl font-semibold text-gray-900 mb-6">Land Features</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {land.features.map((feature, index) => (
                  <div key={index} className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-amber-600 rounded-full" />
                    <span className="text-gray-700">{feature}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            {/* Contact Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="bg-white rounded-3xl p-8 shadow-xl sticky top-24 border border-gray-100"
            >
              <h3 className="text-xl font-semibold text-gray-900 mb-6">
                Interested in this land?
              </h3>
              
              <div className="space-y-4 mb-6">
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setShowEnquiry(true)}
                  className="w-full bg-gradient-to-r from-amber-500 to-amber-600 text-white py-3 px-4 rounded-xl font-semibold hover:from-amber-600 hover:to-amber-700 transition-all duration-300 flex items-center justify-center shadow-lg hover:shadow-xl"
                >
                  <MessageSquare className="w-5 h-5 mr-2" />
                  Send Enquiry
                </motion.button>
                
                <motion.a
                  href="tel:+254-123-456-789"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full bg-emerald-500 text-white py-3 px-4 rounded-xl font-semibold hover:bg-emerald-600 transition-all duration-300 flex items-center justify-center shadow-lg hover:shadow-xl"
                >
                  <Phone className="w-5 h-5 mr-2" />
                  Call Now
                </motion.a>
                
                <motion.a
                  href="mailto:info@afribay.co.ke"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full border-2 border-gray-300 text-gray-700 py-3 px-4 rounded-xl font-semibold hover:bg-gray-50 transition-all duration-300 flex items-center justify-center"
                >
                  <Mail className="w-5 h-5 mr-2" />
                  Email Us
                </motion.a>
              </div>

              <div className="border-t pt-6">
                <div className="text-center">
                  <div className="w-16 h-16 bg-gradient-to-r from-amber-500 to-amber-600 rounded-full flex items-center justify-center mx-auto mb-4">
                    <TreePine className="w-8 h-8 text-white" />
                  </div>
                  <h4 className="font-semibold text-gray-900 mb-2">Afribay Enterprise</h4>
                  <p className="text-sm text-gray-600 mb-3">Licensed Real Estate Agent</p>
                  <div className="space-y-2 text-sm text-gray-600">
                    <div className="flex items-center justify-center">
                      <Phone className="w-4 h-4 mr-2" />
                      <span>+254 123 456 789</span>
                    </div>
                    <div className="flex items-center justify-center">
                      <Mail className="w-4 h-4 mr-2" />
                      <span>info@afribay.co.ke</span>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Enquiry Form Modal */}
      <EnquiryForm
        listingTitle={land.title}
        listingType="land"
        isOpen={showEnquiry}
        onClose={() => setShowEnquiry(false)}
      />
    </div>
  );
};

export default LandDetail;