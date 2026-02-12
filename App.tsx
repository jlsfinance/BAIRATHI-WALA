import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ProductGrid from './components/ProductGrid';
import Footer from './components/Footer';
import AdminPanel from './components/AdminPanel';
import CartDrawer from './components/CartDrawer';
import AuthModal from './components/AuthModal';
import UserProfile from './components/UserProfile';
import { ShoesProvider } from './context/ShoesContext';

const App: React.FC = () => {
  return (
    <ShoesProvider>
      <div className="min-h-screen bg-brand-dark text-white font-sans selection:bg-brand-orange selection:text-white">
        <Navbar />
        <Hero />
        <ProductGrid />
        <Footer />
        
        {/* Overlays */}
        <AdminPanel />
        <CartDrawer />
        <AuthModal />
        <UserProfile />
      </div>
    </ShoesProvider>
  );
};

export default App;