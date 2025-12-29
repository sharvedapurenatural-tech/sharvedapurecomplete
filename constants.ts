import { Product } from './types';

export const CATEGORIES = [
  'All',
  'Vegetables',
  'Fruits',
  'Dairy',
  'Meat'
];

export const PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Organic Tomatoes',
    category: 'Vegetables',
    price: 60,
    stock: 50,
    unit: 'kg',
    expiryDate: '2025-01-05',
    emoji: '🍅'
  },
  {
    id: '2',
    name: 'Fresh Milk',
    category: 'Dairy',
    price: 55,
    stock: 30,
    unit: 'liters',
    expiryDate: '2025-01-02',
    emoji: '🥛'
  },
  {
    id: '3',
    name: 'Green Apples',
    category: 'Fruits',
    price: 120,
    stock: 40,
    unit: 'kg',
    expiryDate: '2025-01-10',
    emoji: '🍏'
  },
  {
    id: '4',
    name: 'Chicken Breast',
    category: 'Meat',
    price: 280,
    stock: 25,
    unit: 'kg',
    expiryDate: '2025-01-03',
    emoji: '🍗'
  },
  {
    id: '5',
    name: 'Fresh Spinach',
    category: 'Vegetables',
    price: 40,
    stock: 60,
    unit: 'kg',
    expiryDate: '2025-01-04',
    emoji: '🥬'
  },
  {
    id: '6',
    name: 'Strawberries',
    category: 'Fruits',
    price: 200,
    stock: 20,
    unit: 'kg',
    expiryDate: '2025-01-06',
    emoji: '🍓'
  },
  {
    id: '7',
    name: 'Yogurt',
    category: 'Dairy',
    price: 45,
    stock: 35,
    unit: 'packs',
    expiryDate: '2025-01-08',
    emoji: '🥛'
  },
  {
    id: '8',
    name: 'Carrots',
    category: 'Vegetables',
    price: 50,
    stock: 55,
    unit: 'kg',
    expiryDate: '2025-01-12',
    emoji: '🥕'
  }
];
