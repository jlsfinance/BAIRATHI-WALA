import { Shoe, NavItem } from './types';

export const NAV_ITEMS: NavItem[] = [
  { label: 'HOME', href: '#home', isActive: true },
  { label: 'COLLECTIONS', href: '#collections' },
  { label: 'MEN', href: '#collections' }, // Mapping for demo
  { label: 'WOMEN', href: '#collections' }, // Mapping for demo
  { label: 'KIDS', href: '#collections' }, // Mapping for demo
];

// High-quality generic sneaker placeholder (Simulating a generated generic sneaker)
export const PLACEHOLDER_IMAGE = "https://images.unsplash.com/photo-1552346154-21d32810aba3?auto=format&fit=crop&q=80&w=600";

const DEFAULT_STOCK = { "US 7": 5, "US 8": 5, "US 9": 5, "US 10": 2, "US 11": 0 };

// Helper to generate mock images array
const getImages = (main: string) => [
  main,
  main.includes('?') ? `${main}&flip=1` : `${main}?flip=1`, // Mocking a second view
  main.includes('?') ? `${main}&flip=2` : `${main}?flip=2`  // Mocking a third view
];

export const SHOES: Shoe[] = [
  {
    id: 1,
    name: 'AIR JORDAN 1 MID',
    category: "Men's Sneaker",
    price: 11495,
    image: 'https://images.unsplash.com/photo-1552346154-21d32810aba3?auto=format&fit=crop&q=80&w=600', 
    images: getImages('https://images.unsplash.com/photo-1552346154-21d32810aba3?auto=format&fit=crop&q=80&w=600'),
    rating: 4.8,
    color: '#E0C097',
    stock: DEFAULT_STOCK
  },
  {
    id: 2,
    name: 'NIKE DUNK LOW',
    category: "Men's Shoe",
    price: 8295,
    image: 'https://images.unsplash.com/photo-1600185365926-3a2ce3cdb9eb?auto=format&fit=crop&q=80&w=600', 
    images: getImages('https://images.unsplash.com/photo-1600185365926-3a2ce3cdb9eb?auto=format&fit=crop&q=80&w=600'),
    rating: 5,
    color: '#ff5722',
    stock: DEFAULT_STOCK
  },
  {
    id: 3,
    name: 'AIR MAX 90',
    category: "Running Shoe",
    price: 9995,
    image: 'https://images.unsplash.com/photo-1605348532760-6753d2c43329?auto=format&fit=crop&q=80&w=600', 
    images: getImages('https://images.unsplash.com/photo-1605348532760-6753d2c43329?auto=format&fit=crop&q=80&w=600'),
    rating: 4.7,
    color: '#3b82f6',
    stock: DEFAULT_STOCK 
  },
  {
    id: 4,
    name: 'YEEZY BOOST 350',
    category: "Lifestyle",
    price: 21999,
    image: 'https://images.unsplash.com/photo-1600269452121-4f2416e55c28?auto=format&fit=crop&q=80&w=600', 
    images: getImages('https://images.unsplash.com/photo-1600269452121-4f2416e55c28?auto=format&fit=crop&q=80&w=600'),
    rating: 4.9,
    color: '#84cc16',
    stock: DEFAULT_STOCK 
  },
  {
    id: 5,
    name: 'NB 550',
    category: "Basketball Inspired",
    price: 10995,
    image: 'https://images.unsplash.com/photo-1539185441755-769473a23570?auto=format&fit=crop&q=80&w=600',
    images: getImages('https://images.unsplash.com/photo-1539185441755-769473a23570?auto=format&fit=crop&q=80&w=600'),
    rating: 4.6,
    color: '#ef4444',
    stock: DEFAULT_STOCK 
  },
  {
    id: 6,
    name: 'VANS OLD SKOOL',
    category: "Skate Shoe",
    price: 5499,
    image: 'https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?auto=format&fit=crop&q=80&w=600',
    images: getImages('https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?auto=format&fit=crop&q=80&w=600'),
    rating: 4.5,
    color: '#f59e0b',
    stock: DEFAULT_STOCK 
  },
  {
    id: 7,
    name: 'CONVERSE CHUCK 70',
    category: "Classic High Top",
    price: 6999,
    image: 'https://images.unsplash.com/photo-1607522370275-f14206abe5d3?auto=format&fit=crop&q=80&w=600',
    images: getImages('https://images.unsplash.com/photo-1607522370275-f14206abe5d3?auto=format&fit=crop&q=80&w=600'),
    rating: 4.8,
    color: '#6366f1',
    stock: DEFAULT_STOCK 
  },
  {
    id: 8,
    name: 'ADIDAS FORUM LOW',
    category: "Streetwear",
    price: 8999,
    // Using a specific placeholder for the missing image
    image: PLACEHOLDER_IMAGE, 
    images: getImages(PLACEHOLDER_IMAGE),
    rating: 4.4,
    color: '#ec4899',
    stock: DEFAULT_STOCK
  }
];

// High quality hero image
export const MAIN_SHOE_IMAGE = "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?auto=format&fit=crop&q=80&w=1000";