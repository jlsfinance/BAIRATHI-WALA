import React, { useState } from 'react';
import Logo from './Logo';
import { SearchIcon, CartIcon, MenuIcon } from './Icons';
import { NAV_ITEMS } from '../constants';
import { useShoes } from '../context/ShoesContext';

const Navbar: React.FC = () => {
  const { 
    user, cart, setIsAdminOpen, setIsCartOpen, setIsAuthOpen, setIsProfileOpen 
  } = useShoes();

  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const handleLinkClick = () => {
    setIsMobileMenuOpen(false);
  };

  return (
    <>
      <nav className="w-full h-16 md:h-20 px-4 md:px-8 flex items-center justify-between fixed top-0 left-0 z-50 bg-brand-dark/95 backdrop-blur-md border-b border-white/5" aria-label="Main navigation">
        <div className="flex items-center gap-2 md:gap-8">
          <button 
            onClick={() => setIsMobileMenuOpen(true)}
            aria-label="Open menu" 
            className="md:hidden p-2 -ml-2 text-white focus:outline-none"
          >
            <MenuIcon />
          </button>
          <Logo />
        </div>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center space-x-10 lg:space-x-12" role="menubar">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.label}
              href={item.href}
              role="menuitem"
              aria-current={item.isActive ? 'page' : undefined}
              className={`text-[11px] lg:text-sm font-black tracking-widest relative py-2 transition-colors uppercase ${
                item.isActive 
                  ? 'text-brand-orange after:content-[""] after:absolute after:bottom-0 after:left-0 after:w-full after:h-0.5 after:bg-brand-orange' 
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              {item.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-3 md:gap-6">
          {user ? (
              <div className="flex items-center gap-3 md:gap-4">
                  {user.role === 'admin' && (
                      <button 
                          onClick={() => setIsAdminOpen(true)}
                          aria-label="Admin panel"
                          className="hidden sm:block text-[10px] font-black bg-white/10 hover:bg-brand-orange text-white px-3 py-1.5 rounded transition-colors uppercase tracking-widest"
                      >
                          Admin
                      </button>
                  )}
                  <button 
                      onClick={() => setIsProfileOpen(true)}
                      aria-label="View profile"
                      className="w-8 h-8 md:w-9 md:h-9 rounded-full bg-brand-orange/20 border border-brand-orange text-brand-orange flex items-center justify-center font-black text-xs cursor-pointer hover:bg-brand-orange hover:text-white transition-colors focus:outline-none shadow-lg shadow-orange-500/10"
                  >
                      {user.name.charAt(0).toUpperCase()}
                  </button>
              </div>
          ) : (
              <button 
                  onClick={() => setIsAuthOpen(true)}
                  aria-label="Login or sign up"
                  className="text-[10px] md:text-xs font-black text-white hover:text-brand-orange uppercase tracking-widest focus:outline-none"
              >
                  Login
              </button>
          )}
          
          <div className="hidden sm:block w-px h-6 bg-white/10 mx-1" aria-hidden="true"></div>
          
          <button aria-label="Search" className="hidden sm:block focus:outline-none">
            <SearchIcon />
          </button>
          
          <button 
            onClick={() => setIsCartOpen(true)} 
            aria-label={`View cart, ${cart.length} items`}
            className="focus:outline-none scale-90 md:scale-100"
          >
              <CartIcon count={cart.length} />
          </button>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <div 
        className={`fixed inset-0 z-[60] bg-black/95 backdrop-blur-xl transition-all duration-500 md:hidden ${
            isMobileMenuOpen ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-full'
        }`}
      >
        <div className="flex flex-col h-full p-8">
            <div className="flex justify-between items-center mb-16">
                <Logo />
                <button 
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="text-white text-3xl focus:outline-none"
                    aria-label="Close menu"
                >
                    ✕
                </button>
            </div>
            
            <div className="flex flex-col gap-8">
                {NAV_ITEMS.map((item, idx) => (
                    <a
                        key={item.label}
                        href={item.href}
                        onClick={handleLinkClick}
                        className="text-4xl font-black italic tracking-tighter text-white hover:text-brand-orange transition-colors flex items-center justify-between group"
                    >
                        <span>{item.label}</span>
                        <span className="text-brand-orange opacity-0 group-hover:opacity-100 transition-opacity">→</span>
                    </a>
                ))}
            </div>

            <div className="mt-auto pt-8 border-t border-white/10">
                <p className="text-gray-500 text-xs font-bold uppercase tracking-[0.2em] mb-4">Follow Us</p>
                <div className="flex gap-6">
                    <span className="text-white font-bold text-sm">INSTAGRAM</span>
                    <span className="text-white font-bold text-sm">TWITTER</span>
                </div>
            </div>
        </div>
      </div>
    </>
  );
};

export default Navbar;