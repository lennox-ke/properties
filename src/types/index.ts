export interface Property {
  id: string;
  title: string;
  description: string;
  price: number;
  location: string;
  bedrooms: number;
  bathrooms: number;
  size: number;
  type: 'sale' | 'rental';
  category: 'apartment' | 'house' | 'villa' | 'townhouse';
  images: string[];
  amenities: string[];
  features: string[];
  coordinates?: {
    lat: number;
    lng: number;
  };
  dateAdded: string;
  status: 'available' | 'sold' | 'rented';
}

export interface Land {
  id: string;
  title: string;
  description: string;
  price: number;
  location: string;
  size: number;
  type: 'sale' | 'lease';
  category: 'residential' | 'commercial' | 'agricultural' | 'industrial';
  images: string[];
  features: string[];
  coordinates?: {
    lat: number;
    lng: number;
  };
  dateAdded: string;
  status: 'available' | 'sold' | 'leased';
}

export interface FilterOptions {
  location: string;
  minPrice: number;
  maxPrice: number;
  type: string;
  category: string;
  minSize: number;
  maxSize: number;
}