import { Product } from '@/types/types';

export const products: Product[] = [
  {
    id: 'pc-4',
    name: 'External SSD',
    description: '1TB portable external SSD.',
    price: 34999,
    imageUrl: 'https://picsum.photos/id/64/400/400',
    rating: 4.7,
    reviewCount: 105,
    inStock: true,
    category: 'Computers',
  },
  {
    id: 'pc-5',
    name: 'Wireless Mouse',
    description: 'Ergonomic wireless mouse.',
    price: 4999,
    imageUrl: 'https://picsum.photos/id/1080/400/400',
    rating: 4.4,
    reviewCount: 89,
    inStock: true,
    category: 'Accessories',
  },
];
