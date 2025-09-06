import { Property } from '../types';

export const properties: Property[] = [
  {
    id: '1',
    title: 'Luxury 4-Bedroom Villa in Karen',
    description: 'Stunning modern villa with panoramic views, premium finishes, and extensive gardens. Perfect for executive living with top-tier security and amenities.',
    price: 85000000,
    location: 'Karen, Nairobi',
    bedrooms: 4,
    bathrooms: 5,
    size: 450,
    type: 'sale',
    category: 'villa',
    images: [
      '/images/properties/karen-villa-1.jpg',
      '/images/properties/karen-villa-2.jpg',
      '/images/properties/karen-villa-3.jpg',
      '/images/properties/karen-villa-4.jpg'
    ],
    amenities: ['Swimming Pool', 'Garden', 'Security', 'Parking', 'Gym'],
    features: ['Modern Kitchen', 'Walk-in Closets', 'Fireplace', 'Balcony'],
    dateAdded: '2024-01-15',
    status: 'available'
  },
  {
    id: '2',
    title: 'Modern 3-Bedroom Apartment in Westlands',
    description: 'Contemporary apartment in prime Westlands location with city views, modern amenities, and excellent connectivity to business districts.',
    price: 12000000,
    location: 'Westlands, Nairobi',
    bedrooms: 3,
    bathrooms: 2,
    size: 180,
    type: 'sale',
    category: 'apartment',
    images: [
      '/images/properties/westlands-apartment-1.jpg',
      '/images/properties/westlands-apartment-2.jpg',
      '/images/properties/westlands-apartment-3.jpg'
    ],
    amenities: ['Elevator', 'Security', 'Parking', 'Backup Generator'],
    features: ['City Views', 'Modern Kitchen', 'Master En-suite'],
    dateAdded: '2024-01-20',
    status: 'available'
  },
  {
    id: '3',
    title: 'Executive 2-Bedroom Rental in Kilimani',
    description: 'Fully furnished executive apartment perfect for professionals. Modern amenities, excellent location, and premium finishes throughout.',
    price: 120000,
    location: 'Kilimani, Nairobi',
    bedrooms: 2,
    bathrooms: 2,
    size: 120,
    type: 'rental',
    category: 'apartment',
    images: [
      '/images/properties/kilimani-executive-1.jpg',
      '/images/properties/kilimani-executive-2.jpg',
      '/images/properties/kilimani-executive-3.jpg'
    ],
    amenities: ['Furnished', 'Security', 'Parking', 'Internet'],
    features: ['Modern Kitchen', 'Balcony', 'Master En-suite'],
    dateAdded: '2024-01-25',
    status: 'available'
  },
  {
    id: '4',
    title: 'Spacious 5-Bedroom House in Runda',
    description: 'Beautiful family home in prestigious Runda estate. Mature gardens, excellent security, and premium location for growing families.',
    price: 65000000,
    location: 'Runda, Nairobi',
    bedrooms: 5,
    bathrooms: 4,
    size: 380,
    type: 'sale',
    category: 'house',
    images: [
      '/images/properties/runda-house-1.jpg',
      '/images/properties/runda-house-2.jpg',
      '/images/properties/runda-house-3.jpg'
    ],
    amenities: ['Garden', 'Security', 'Parking', 'Study Room'],
    features: ['Large Kitchen', 'Family Room', 'Master Suite', 'Servant Quarter'],
    dateAdded: '2024-02-01',
    status: 'available'
  },
  {
    id: '5',
    title: 'Elegant 3-Bedroom Townhouse in Lavington',
    description: 'Sophisticated townhouse with modern design, private garden, and premium finishes. Perfect blend of luxury and comfort.',
    price: 28000000,
    location: 'Lavington, Nairobi',
    bedrooms: 3,
    bathrooms: 3,
    size: 220,
    type: 'sale',
    category: 'townhouse',
    images: [
      '/images/properties/lavington-townhouse-1.jpg',
      '/images/properties/lavington-townhouse-2.jpg',
      '/images/properties/lavington-townhouse-3.jpg'
    ],
    amenities: ['Private Garden', 'Security', 'Parking', 'Modern Kitchen'],
    features: ['Open Plan Living', 'Master En-suite', 'Guest Toilet', 'Storage'],
    dateAdded: '2024-02-05',
    status: 'available'
  },
  {
    id: '6',
    title: 'Luxury 1-Bedroom Apartment in Upperhill',
    description: 'Premium studio apartment with stunning city views, modern amenities, and prime location in Nairobi\'s financial district.',
    price: 85000,
    location: 'Upperhill, Nairobi',
    bedrooms: 1,
    bathrooms: 1,
    size: 65,
    type: 'rental',
    category: 'apartment',
    images: [
      '/images/properties/upperhill-apartment-1.jpg',
      '/images/properties/upperhill-apartment-2.jpg'
    ],
    amenities: ['City Views', 'Gym', 'Security', 'Parking'],
    features: ['Modern Kitchen', 'Balcony', 'Built-in Wardrobes'],
    dateAdded: '2024-02-08',
    status: 'available'
  }
];