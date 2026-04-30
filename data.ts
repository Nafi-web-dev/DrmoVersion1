export interface Product {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  rating: number;
  reviews: number;
  imageUrl: string;
  isSoldOut?: boolean;
  isNew?: boolean;
  category: string;
}

export interface Category {
  id: string;
  name: string;
  icon?: string;
  imageUrl?: string;
}

export const CATEGORIES: Category[] = [
  { id: '1', name: 'New Arrivals' },
  { id: '2', name: 'Best Sellers' },
  { id: '3', name: 'Winter Wear' },
  { id: '4', name: 'Accessories' },
  { id: '5', name: 'T-Shirts' },
  { id: '6', name: 'Pants' },
  { id: '7', name: 'Shoes' },
  { id: '8', name: 'Sale' },
  { id: '9', name: 'Bags' },
  { id: '10', name: 'Hats' },
];

export const PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Essential White Tee',
    price: 1200,
    originalPrice: 1500,
    rating: 4.8,
    reviews: 124,
    imageUrl: 'https://picsum.photos/seed/tee1/600/800',
    category: 'T-Shirts',
    isNew: true
  },
  {
    id: '2',
    name: 'Classic Black Denim',
    price: 2800,
    rating: 4.9,
    reviews: 89,
    imageUrl: 'https://picsum.photos/seed/denim1/600/800',
    category: 'Pants'
  },
  {
    id: '3',
    name: 'Minimalist Leather Watch',
    price: 4500,
    originalPrice: 5500,
    rating: 4.7,
    reviews: 56,
    imageUrl: 'https://picsum.photos/seed/watch1/600/800',
    category: 'Accessories',
    isSoldOut: true
  },
  {
    id: '4',
    name: 'Comfort Knit Sweater',
    price: 3200,
    rating: 4.6,
    reviews: 43,
    imageUrl: 'https://picsum.photos/seed/sweater1/600/800',
    category: 'Winter Wear'
  },
  {
    id: '5',
    name: 'Urban Canvas Backpack',
    price: 2200,
    rating: 4.5,
    reviews: 67,
    imageUrl: 'https://picsum.photos/seed/bag1/600/800',
    category: 'Bags'
  },
  {
    id: '6',
    name: 'Premium Cotton Polo',
    price: 1800,
    originalPrice: 2200,
    rating: 4.7,
    reviews: 91,
    imageUrl: 'https://picsum.photos/seed/polo1/600/800',
    category: 'T-Shirts'
  },
  {
    id: '7',
    name: 'Linen Casual Shirt',
    price: 2400,
    rating: 4.4,
    reviews: 32,
    imageUrl: 'https://picsum.photos/seed/shirt1/600/800',
    category: 'New Arrivals'
  },
  {
    id: '8',
    name: 'Running Lite Sneakers',
    price: 5800,
    rating: 4.9,
    reviews: 156,
    imageUrl: 'https://picsum.photos/seed/shoe1/600/800',
    category: 'Shoes'
  }
];

export const SHOWCASE_CATEGORIES = [
  { id: 'cat1', name: 'Mens Collection', imageUrl: 'https://picsum.photos/seed/man/800/800', count: '124 Products' },
  { id: 'cat2', name: 'Womens Edition', imageUrl: 'https://picsum.photos/seed/woman/800/800', count: '86 Products' },
  { id: 'cat3', name: 'Accessories', imageUrl: 'https://picsum.photos/seed/access/800/800', count: '42 Products' },
];
