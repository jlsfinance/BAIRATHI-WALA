import React, { createContext, useContext, useState, useEffect } from 'react';
import { Shoe, User, CartItem, Order, OrderStatus } from '../types';
import { SHOES, MAIN_SHOE_IMAGE } from '../constants';

interface ShoesContextType {
  // Product Data
  shoes: Shoe[];
  mainShoeImage: string;
  updateShoe: (id: number, updatedShoe: Partial<Shoe>) => void;
  updateMainShoeImage: (url: string) => void;
  
  // UI State
  isAdminOpen: boolean;
  setIsAdminOpen: (isOpen: boolean) => void;
  isCartOpen: boolean;
  setIsCartOpen: (isOpen: boolean) => void;
  isAuthOpen: boolean;
  setIsAuthOpen: (isOpen: boolean) => void;
  isProfileOpen: boolean;
  setIsProfileOpen: (isOpen: boolean) => void;

  // Auth
  user: User | null;
  login: (email: string, role: 'admin' | 'customer') => void;
  logout: () => void;

  // Cart
  cart: CartItem[];
  addToCart: (shoe: Shoe, size: string) => void;
  removeFromCart: (index: number) => void;
  clearCart: () => void;
  cartTotal: number;

  // Orders
  orders: Order[];
  placeOrder: () => void;
  updateOrderStatus: (orderId: string, status: OrderStatus) => void;

  // Wishlist
  wishlist: number[];
  toggleWishlist: (shoeId: number) => void;
}

const ShoesContext = createContext<ShoesContextType | undefined>(undefined);

export const ShoesProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // --- STATE ---
  // Initialize shoes with default stock if not present in constant
  const [shoes, setShoes] = useState<Shoe[]>(() => {
    return SHOES.map(s => ({
      ...s,
      stock: s.stock || { "US 7": 5, "US 8": 5, "US 9": 5, "US 10": 2, "US 11": 0 }
    }));
  });
  const [mainShoeImage, setMainShoeImage] = useState<string>(MAIN_SHOE_IMAGE);
  
  // UI Panels
  const [isAdminOpen, setIsAdminOpen] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);

  // User & Data
  const [user, setUser] = useState<User | null>(null);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  
  // Wishlist State (persisted)
  const [wishlist, setWishlist] = useState<number[]>(() => {
      try {
          const stored = localStorage.getItem('bairathi_wishlist');
          return stored ? JSON.parse(stored) : [];
      } catch {
          return [];
      }
  });

  // --- ACTIONS ---

  const updateShoe = (id: number, updatedShoe: Partial<Shoe>) => {
    setShoes(prev => prev.map(shoe => shoe.id === id ? { ...shoe, ...updatedShoe } : shoe));
  };

  const updateMainShoeImage = (url: string) => {
    setMainShoeImage(url);
  };

  const login = (email: string, role: 'admin' | 'customer') => {
    setUser({
      id: Math.random().toString(36).substr(2, 9),
      name: email.split('@')[0],
      email,
      role
    });
    setIsAuthOpen(false);
  };

  const logout = () => {
    setUser(null);
    setIsAdminOpen(false);
    setIsProfileOpen(false);
  };

  const addToCart = (shoe: Shoe, size: string) => {
    setCart(prev => [...prev, {
      productId: shoe.id,
      name: shoe.name,
      price: shoe.price,
      image: shoe.image,
      size,
      quantity: 1,
      color: shoe.color
    }]);
    setIsCartOpen(true);
  };

  const removeFromCart = (index: number) => {
    setCart(prev => prev.filter((_, i) => i !== index));
  };

  const clearCart = () => setCart([]);

  const cartTotal = cart.reduce((sum, item) => sum + item.price, 0);

  const placeOrder = () => {
    if (!user) {
        setIsAuthOpen(true);
        return;
    }
    const newOrder: Order = {
        id: `ORD-${Math.floor(Math.random() * 10000)}`,
        userId: user.id,
        date: new Date().toLocaleDateString(),
        items: [...cart],
        total: cartTotal,
        status: 'PLACED'
    };
    setOrders(prev => [newOrder, ...prev]);
    
    // Decrease stock
    const newShoes = [...shoes];
    cart.forEach(item => {
        const shoeIndex = newShoes.findIndex(s => s.id === item.productId);
        if (shoeIndex > -1) {
            const currentStock = newShoes[shoeIndex].stock[item.size] || 0;
            newShoes[shoeIndex].stock = {
                ...newShoes[shoeIndex].stock,
                [item.size]: Math.max(0, currentStock - 1)
            };
        }
    });
    setShoes(newShoes);
    clearCart();
    setIsCartOpen(false);
    setIsProfileOpen(true); // Show orders
  };

  const updateOrderStatus = (orderId: string, status: OrderStatus) => {
    setOrders(prev => prev.map(o => o.id === orderId ? { ...o, status } : o));
  };

  // Wishlist Action
  const toggleWishlist = (shoeId: number) => {
      setWishlist(prev => {
          const newWishlist = prev.includes(shoeId) 
              ? prev.filter(id => id !== shoeId) 
              : [...prev, shoeId];
          localStorage.setItem('bairathi_wishlist', JSON.stringify(newWishlist));
          return newWishlist;
      });
  };

  return (
    <ShoesContext.Provider value={{ 
      shoes, mainShoeImage, updateShoe, updateMainShoeImage, 
      isAdminOpen, setIsAdminOpen, isCartOpen, setIsCartOpen, isAuthOpen, setIsAuthOpen, isProfileOpen, setIsProfileOpen,
      user, login, logout, 
      cart, addToCart, removeFromCart, clearCart, cartTotal,
      orders, placeOrder, updateOrderStatus,
      wishlist, toggleWishlist
    }}>
      {children}
    </ShoesContext.Provider>
  );
};

export const useShoes = () => {
  const context = useContext(ShoesContext);
  if (!context) throw new Error('useShoes must be used within a ShoesProvider');
  return context;
};