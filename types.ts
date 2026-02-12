export interface Shoe {
  id: number;
  name: string;
  category: string;
  price: number;
  image: string;
  images: string[]; // Array of images for the slider
  rating: number;
  color: string;
  stock: { [size: string]: number }; // Size key (e.g., "US 7") -> Quantity
}

export interface NavItem {
  label: string;
  href: string;
  isActive?: boolean;
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: 'admin' | 'customer';
}

export interface CartItem {
  productId: number;
  name: string;
  price: number;
  image: string;
  size: string;
  quantity: number;
  color: string;
}

export type OrderStatus = 'PLACED' | 'PACKED' | 'SHIPPED' | 'DELIVERED';

export interface Order {
  id: string;
  userId: string;
  date: string;
  items: CartItem[];
  total: number;
  status: OrderStatus;
}