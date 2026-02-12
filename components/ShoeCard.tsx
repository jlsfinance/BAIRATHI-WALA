import React, { useState } from 'react';
import { Shoe } from '../types';
import { HeartIcon, StarRating } from './Icons';
import { useShoes } from '../context/ShoesContext';
import { PLACEHOLDER_IMAGE } from '../constants';

interface ShoeCardProps {
  shoe: Shoe;
}

const ShoeCard: React.FC<ShoeCardProps> = ({ shoe }) => {
  const { wishlist, toggleWishlist } = useShoes();
  const isWishlisted = wishlist.includes(shoe.id);
  const [imageLoaded, setImageLoaded] = useState(false);

  const handleImageError = (e: React.SyntheticEvent<HTMLImageElement, Event>) => {
    e.currentTarget.src = PLACEHOLDER_IMAGE;
  };

  const handleWishlistKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      toggleWishlist(shoe.id);
    }
  };

  return (
    <div className="relative w-72 sm:w-80 h-40 sm:h-44 shrink-0 bg-brand-card rounded-xl shadow-xl flex group transition-transform hover:-translate-y-1 mt-6">
      {/* Background Accent Panel */}
      <div 
        className="w-24 sm:w-28 h-full rounded-l-xl relative overflow-hidden"
        style={{ backgroundColor: shoe.color }}
        aria-hidden="true"
      >
        <div className="absolute inset-0 bg-gradient-to-b from-white/10 to-black/10"></div>
        <div className="absolute bottom-2 left-2 text-[10px] font-bold text-white/50 tracking-widest -rotate-90 origin-bottom-left">
          JUST DO IT
        </div>
      </div>

      {/* Shoe Image - Styled as a floating card */}
      <div className="absolute -top-4 sm:-top-5 left-3 w-32 h-32 sm:w-36 sm:h-36 rounded-2xl shadow-2xl rotate-[-6deg] transition-transform group-hover:rotate-0 group-hover:scale-105 z-20 border-4 border-brand-card overflow-hidden bg-white">
        {!imageLoaded && (
            <div className="absolute inset-0 bg-gray-200 animate-pulse" aria-hidden="true"></div>
        )}
        <img 
          src={shoe.image || PLACEHOLDER_IMAGE} 
          alt={`${shoe.name} sneaker`}
          loading="lazy"
          onLoad={() => setImageLoaded(true)}
          onError={handleImageError}
          className={`w-full h-full object-cover transition-opacity duration-500 ${imageLoaded ? 'opacity-100' : 'opacity-0'}`}
        />
      </div>

      {/* Content Side */}
      <div className="flex-1 py-3 sm:py-4 pr-3 sm:pr-4 pl-10 sm:pl-12 flex flex-col justify-between relative z-10">
        <div 
            role="button"
            tabIndex={0}
            aria-label={isWishlisted ? `Remove ${shoe.name} from wishlist` : `Add ${shoe.name} to wishlist`}
            onClick={() => toggleWishlist(shoe.id)}
            onKeyDown={handleWishlistKeyDown}
            className={`absolute top-3 sm:top-4 right-3 sm:right-4 transition-colors cursor-pointer rounded-full p-1 focus:outline-none focus:ring-2 focus:ring-brand-orange ${isWishlisted ? 'text-brand-orange' : 'text-gray-500 hover:text-red-500'}`}
        >
          <HeartIcon filled={isWishlisted} />
        </div>

        <div className="mt-1 sm:mt-2 ml-4">
          <h3 className="text-[10px] sm:text-xs font-bold text-gray-400 uppercase tracking-wider truncate w-28 sm:w-32">{shoe.name}</h3>
          <div className="mt-1" aria-label={`Rated ${shoe.rating} out of 5 stars`}>
             <StarRating rating={shoe.rating} />
          </div>
          {/* Formatted as Indian Currency */}
          <p className="text-lg sm:text-xl font-black text-white mt-1 italic">
             <span className="sr-only">Price: </span>₹{shoe.price.toLocaleString('en-IN')}
          </p>
          <p className="text-[9px] sm:text-[10px] text-gray-500 truncate">{shoe.category}</p>
        </div>
        
        <button 
            className="ml-4 text-[10px] sm:text-[11px] font-black text-brand-orange uppercase tracking-widest hover:text-white transition-colors text-left mt-1 sm:mt-2 flex items-center gap-1 group/btn focus:outline-none focus:text-white focus:underline"
            aria-label={`Add ${shoe.name} to cart`}
        >
          ADD TO CART
          <span className="transform group-hover/btn:translate-x-1 transition-transform" aria-hidden="true">→</span>
        </button>
      </div>
    </div>
  );
};

export default ShoeCard;