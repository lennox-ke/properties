import { Land } from '../types';

export const lands: Land[] = [
  {
    id: '1',
    title: 'Prime 5-Acre Commercial Plot in Kiambu',
    description: 'Strategically located commercial plot perfect for development. Excellent road access, utilities available, and approved for commercial use.',
    price: 45000000,
    location: 'Kiambu, Kiambu County',
    size: 5,
    type: 'sale',
    category: 'commercial',
    images: [
      '/images/lands/land1.jpg',
      '/images/lands/land2.jpg',
      '/images/lands/land3.jpg'
    ],
    features: ['Road Access', 'Utilities Available', 'Commercial Zone', 'Title Deed Ready'],
    dateAdded: '2024-01-10',
    status: 'available'
  },
  {
    id: '2',
    title: '50-Acre Agricultural Land in Nakuru',
    description: 'Fertile agricultural land perfect for farming or agribusiness. Rich soil, water access, and excellent climate for various crops.',
    price: 25000000,
    location: 'Nakuru, Nakuru County',
    size: 50,
    type: 'sale',
    category: 'agricultural',
    images: [
      '/images/lands/land4.jpg',
      '/images/lands/land5.jpg'
    ],
    features: ['Water Access', 'Fertile Soil', 'All Weather Road', 'Clean Title'],
    dateAdded: '2024-01-18',
    status: 'available'
  },
  {
    id: '3',
    title: '2-Acre Residential Plot in Kitengela',
    description: 'Perfect residential plot for building your dream home. Gated community, excellent security, and growing neighborhood.',
    price: 8000000,
    location: 'Kitengela, Kajiado County',
    size: 2,
    type: 'sale',
    category: 'residential',
    images: [
      '/images/lands/land6.jpg',
      '/images/lands/land7.jpg'
    ],
    features: ['Gated Community', 'Security', 'Utilities Ready', 'Ready Title'],
    dateAdded: '2024-02-05',
    status: 'available'
  },
  {
    id: '4',
    title: '10-Acre Industrial Land in Machakos',
    description: 'Strategic industrial plot with excellent transport links. Perfect for manufacturing, warehousing, or logistics operations.',
    price: 35000000,
    location: 'Machakos, Machakos County',
    size: 10,
    type: 'sale',
    category: 'industrial',
    images: [
      '/images/lands/land8.jpg',
      '/images/lands/land9.jpg'
    ],
    features: ['Highway Access', 'Power Connection', 'Industrial Zone', 'Clean Title'],
    dateAdded: '2024-02-08',
    status: 'available'
  },
  {
    id: '5',
    title: '25-Acre Mixed-Use Land in Thika',
    description: 'Versatile land suitable for residential or commercial development. Growing area with excellent infrastructure development.',
    price: 18000000,
    location: 'Thika, Kiambu County',
    size: 25,
    type: 'sale',
    category: 'commercial',
    images: [
      '/images/lands/land10.jpg'
    ],
    features: ['Mixed-Use Zoning', 'Road Frontage', 'Utilities Nearby', 'Investment Potential'],
    dateAdded: '2024-02-10',
    status: 'available'
  }
];