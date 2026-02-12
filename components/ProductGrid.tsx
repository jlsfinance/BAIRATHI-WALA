import React, { useState, useMemo } from 'react';
import { useShoes } from '../context/ShoesContext';
import { HeartIcon, StarRating } from './Icons';
import ProductModal from './ProductModal';
import { Shoe } from '../types';
import { PLACEHOLDER_IMAGE } from '../constants';

type SortOption = 'RELEVANCE' | 'PRICE_LOW' | 'PRICE_HIGH' | 'RATING';
type PriceFilter = 'ALL' | 'UNDER_5K' | '5K_10K' | 'ABOVE_10K';

const ChevronLeft = () => (
  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" /></svg>
);

const ChevronRight = () => (
  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
);

// Sub-component for individual product card to handle its own slider state
const GridProductCard: React.FC<{ shoe: Shoe; onClick: () => void }> = ({ shoe, onClick }) => {
    const { wishlist, toggleWishlist } = useShoes();
    const [currentImageIdx, setCurrentImageIdx] = useState(0);
    const [isHovered, setIsHovered] = useState(false);
    const [loadedIndices, setLoadedIndices] = useState<Record<number, boolean>>({});
    
    // Check if the shoe is completely out of stock across all sizes
    const isOutOfStock = useMemo(() => 
        Object.values(shoe.stock).every(qty => qty === 0), 
    [shoe.stock]);

    // Ensure we have at least 1 image and filter out any empty strings/falsy values
    const rawImages = shoe.images && shoe.images.length > 0 ? shoe.images.filter(img => !!img) : [shoe.image].filter(img => !!img);
    const images = rawImages.length > 0 ? rawImages : [PLACEHOLDER_IMAGE];
    
    const isWishlisted = wishlist.includes(shoe.id);

    const nextImage = (e: React.MouseEvent) => {
        e.stopPropagation();
        setCurrentImageIdx((prev) => (prev + 1) % images.length);
    };

    const prevImage = (e: React.MouseEvent) => {
        e.stopPropagation();
        setCurrentImageIdx((prev) => (prev - 1 + images.length) % images.length);
    };

    const handleImageError = (e: React.SyntheticEvent<HTMLImageElement, Event>) => {
        e.currentTarget.src = PLACEHOLDER_IMAGE;
    };

    const handleImageLoad = (index: number) => {
        setLoadedIndices(prev => ({ ...prev, [index]: true }));
    };

    const handleKeyDown = (e: React.KeyboardEvent) => {
        if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            onClick();
        }
    };

    const handleWishlistKeyDown = (e: React.KeyboardEvent) => {
        e.stopPropagation();
        if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            toggleWishlist(shoe.id);
        }
    };

    return (
        <div 
            className={`group relative flex flex-col ${isOutOfStock ? 'opacity-75' : ''}`}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
        >
            {/* Image Container */}
            <div 
                role="button"
                tabIndex={0}
                aria-label={`View details for ${shoe.name}`}
                onKeyDown={handleKeyDown}
                className="relative aspect-[4/5] bg-brand-card rounded-2xl overflow-hidden mb-4 cursor-pointer shadow-lg group-hover:shadow-2xl transition-all duration-500 ease-in-out focus:outline-none focus:ring-4 focus:ring-brand-orange/50"
                onClick={onClick}
            >
                {/* Background Color Blob */}
                <div 
                    className="absolute inset-0 opacity-0 group-hover:opacity-10 transition-opacity duration-500 ease-in-out"
                    style={{ backgroundColor: shoe.color }}
                    aria-hidden="true"
                ></div>
                
                {/* Skeleton Loader for current image */}
                {!loadedIndices[currentImageIdx] && (
                    <div className="absolute inset-0 bg-white/5 animate-pulse z-10" aria-hidden="true"></div>
                )}

                {/* Image Stack for Smooth Cross-fade Transition */}
                {images.map((img, idx) => (
                    <img 
                        key={idx}
                        src={img} 
                        alt="" 
                        loading="lazy"
                        onLoad={() => handleImageLoad(idx)}
                        onError={handleImageError}
                        className={`absolute inset-0 w-full h-full object-cover transition-all duration-700 ease-in-out transform ${
                            isOutOfStock ? 'grayscale-[0.5]' : ''
                        } ${
                            idx === currentImageIdx 
                                ? (loadedIndices[idx] ? 'opacity-100 scale-100 group-hover:scale-110' : 'opacity-0 scale-100') 
                                : 'opacity-0 scale-100'
                        }`}
                        aria-hidden="true"
                    />
                ))}

                {/* Out of Stock Overlay */}
                {isOutOfStock && (
                    <div className="absolute inset-0 z-10 flex items-center justify-center bg-black/40 backdrop-blur-[2px]">
                        <span className="bg-white text-brand-dark px-4 py-2 font-black text-[10px] uppercase tracking-[0.2em] shadow-xl">
                            Out of Stock
                        </span>
                    </div>
                )}

                {/* Carousel Controls - Only if multiple images and NOT out of stock */}
                {images.length > 1 && !isOutOfStock && (
                    <>
                        {/* Left Arrow */}
                        <button 
                            onClick={prevImage}
                            className="hidden md:flex absolute left-2 top-1/2 -translate-y-1/2 w-8 h-8 items-center justify-center rounded-full bg-black/30 text-white backdrop-blur-sm opacity-0 group-hover:opacity-100 hover:bg-brand-orange transition-all duration-300 z-20 focus:opacity-100 focus:bg-brand-orange focus:outline-none"
                            aria-label="Previous product image"
                        >
                            <ChevronLeft />
                        </button>

                        {/* Right Arrow */}
                        <button 
                            onClick={nextImage}
                            className="hidden md:flex absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 items-center justify-center rounded-full bg-black/30 text-white backdrop-blur-sm opacity-0 group-hover:opacity-100 hover:bg-brand-orange transition-all duration-300 z-20 focus:opacity-100 focus:bg-brand-orange focus:outline-none"
                            aria-label="Next product image"
                        >
                            <ChevronRight />
                        </button>
                    </>
                )}

                {/* Hover Overlay Gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 ease-in-out pointer-events-none"></div>

                {/* Bottom Action Button - Slides up smoothly */}
                <div className="absolute inset-x-0 bottom-0 p-4 translate-y-full group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-500 ease-out z-20">
                    <button 
                        tabIndex={-1} // Handled by parent container click
                        className={`w-full text-[10px] font-black uppercase py-3.5 tracking-[0.2em] transition-all shadow-xl rounded-lg ${
                            isOutOfStock 
                            ? 'bg-gray-800 text-gray-500 cursor-not-allowed' 
                            : 'bg-white text-brand-dark hover:bg-brand-orange hover:text-white'
                        }`}
                        disabled={isOutOfStock}
                    >
                        {isOutOfStock ? 'Sold Out' : 'Select Size'}
                    </button>
                </div>

                {/* Premium / Out of Stock Badges */}
                <div className="absolute top-4 left-4 flex flex-col gap-2 z-20 pointer-events-none">
                    {shoe.price > 10000 && (
                        <div className="bg-brand-dark/90 backdrop-blur text-white text-[9px] font-black px-2.5 py-1 uppercase tracking-widest rounded border border-white/10 shadow-lg">
                            PREMIUM
                        </div>
                    )}
                </div>
                
                {/* Heart Icon - Transitions in smoothly */}
                <div 
                    role="button"
                    tabIndex={0}
                    aria-label={isWishlisted ? `Remove ${shoe.name} from wishlist` : `Add ${shoe.name} to wishlist`}
                    onClick={(e) => { 
                        e.stopPropagation(); 
                        toggleWishlist(shoe.id); 
                    }}
                    onKeyDown={handleWishlistKeyDown}
                    className={`absolute top-4 right-4 p-2.5 backdrop-blur-md rounded-full transition-all duration-500 z-30 cursor-pointer focus:outline-none focus:ring-2 focus:ring-brand-orange ${
                        isHovered || isWishlisted ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 md:-translate-y-2 scale-75'
                    } ${isWishlisted ? 'bg-brand-orange text-white' : 'bg-white/10 text-white hover:bg-brand-orange shadow-lg'}`}
                >
                    <HeartIcon filled={isWishlisted} />
                </div>
            </div>

            {/* Product Info */}
            <div className="space-y-1 px-1 pb-2">
                <div className="flex justify-between items-start gap-2">
                    <h3 className={`font-black text-sm tracking-tight transition-colors cursor-pointer truncate ${
                        isOutOfStock ? 'text-gray-500' : 'text-white group-hover:text-brand-orange'
                    }`}>
                        {shoe.name}
                    </h3>
                    <span className={`font-black text-sm shrink-0 ${isOutOfStock ? 'text-gray-600' : 'text-brand-orange'}`}>
                        <span className="sr-only">Price: </span>₹{shoe.price.toLocaleString('en-IN')}
                    </span>
                </div>
                <div className="flex justify-between items-center">
                    <p className="text-gray-500 text-[10px] uppercase font-bold tracking-widest">{shoe.category}</p>
                    <div className="flex items-center gap-1" aria-label={`Rating: ${shoe.rating} out of 5`}>
                        <StarRating rating={shoe.rating} />
                    </div>
                </div>
            </div>
        </div>
    );
};

const ProductGrid: React.FC = () => {
  const { shoes } = useShoes();
  const [activeCategory, setActiveCategory] = useState('ALL');
  const [sortBy, setSortBy] = useState<SortOption>('RELEVANCE');
  const [priceFilter, setPriceFilter] = useState<PriceFilter>('ALL');
  const [sizeFilter, setSizeFilter] = useState<string>('ALL');
  const [selectedShoe, setSelectedShoe] = useState<Shoe | null>(null);

  const categories = ['ALL', 'MEN', 'WOMEN', 'KIDS', 'LIMITED EDITION'];

  // Extract all available sizes from all shoes
  const availableSizes = useMemo(() => {
      const sizes = new Set<string>();
      shoes.forEach(shoe => {
          Object.keys(shoe.stock).forEach(size => sizes.add(size));
      });
      return Array.from(sizes).sort();
  }, [shoes]);

  // Filter and Sort Logic
  const filteredShoes = useMemo(() => {
    let result = [...shoes];

    // 1. Category Filter
    if (activeCategory !== 'ALL') {
      if (activeCategory === 'LIMITED EDITION') {
        result = result.filter(shoe => shoe.price > 15000);
      } else {
        result = result.filter(shoe => shoe.category.toUpperCase().includes(activeCategory));
      }
    }

    // 2. Price Filter
    if (priceFilter !== 'ALL') {
      switch (priceFilter) {
        case 'UNDER_5K':
          result = result.filter(shoe => shoe.price < 5000);
          break;
        case '5K_10K':
          result = result.filter(shoe => shoe.price >= 5000 && shoe.price <= 10000);
          break;
        case 'ABOVE_10K':
          result = result.filter(shoe => shoe.price > 10000);
          break;
      }
    }

    // 3. Size Filter
    if (sizeFilter !== 'ALL') {
        result = result.filter(shoe => {
            const stock = shoe.stock[sizeFilter];
            return stock !== undefined && stock > 0;
        });
    }

    // 4. Sorting
    switch (sortBy) {
      case 'PRICE_LOW':
        result.sort((a, b) => a.price - b.price);
        break;
      case 'PRICE_HIGH':
        result.sort((a, b) => b.price - a.price);
        break;
      case 'RATING':
        result.sort((a, b) => b.rating - a.rating);
        break;
      default:
        // Keep original order
        break;
    }

    return result;
  }, [shoes, activeCategory, priceFilter, sortBy, sizeFilter]);

  return (
    <section id="collections" className="w-full bg-brand-dark py-12 md:py-24 px-4 md:px-12 relative z-20">
      {/* Section Header */}
      <div className="flex flex-col items-center mb-8 md:mb-12 space-y-3">
        <h2 className="text-3xl md:text-5xl font-black text-white tracking-tighter text-center uppercase italic">
          THE <span className="text-brand-orange">COLLECTION</span>
        </h2>
        <div className="w-12 md:w-20 h-1 bg-brand-orange rounded-full" aria-hidden="true"></div>
      </div>

      {/* Filter & Sort Controls */}
      <div className="flex flex-col lg:flex-row justify-between items-center mb-10 md:mb-12 border-b border-white/5 pb-6 gap-6">
        
        {/* Categories */}
        <div className="w-full lg:w-auto overflow-x-auto pb-4 lg:pb-0 hide-scrollbar flex justify-start lg:justify-center gap-6" role="tablist" aria-label="Product categories">
          {categories.map((cat) => (
            <button
              key={cat}
              role="tab"
              aria-selected={activeCategory === cat}
              aria-controls="product-grid"
              onClick={() => setActiveCategory(cat)}
              className={`whitespace-nowrap text-[10px] md:text-xs font-black tracking-[0.2em] transition-all relative group uppercase focus:outline-none focus:text-brand-orange ${
                activeCategory === cat ? 'text-brand-orange' : 'text-gray-500 hover:text-white'
              }`}
            >
              {cat}
              <span className={`absolute -bottom-2 left-0 w-full h-0.5 bg-brand-orange transform transition-transform duration-300 ${activeCategory === cat ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-50'}`}></span>
            </button>
          ))}
        </div>

        {/* Dropdowns */}
        <div className="flex w-full lg:w-auto justify-center md:justify-end gap-3">
            {/* Sort Filter */}
            <div className="relative flex-1 md:flex-none">
                <select 
                    value={sortBy} 
                    onChange={(e) => setSortBy(e.target.value as SortOption)}
                    aria-label="Sort products"
                    className="w-full appearance-none bg-brand-card text-[10px] font-black text-white pl-4 pr-10 py-3 rounded-xl border border-white/5 outline-none focus:border-brand-orange focus:ring-1 focus:ring-brand-orange cursor-pointer hover:bg-white/5 transition-colors uppercase tracking-widest"
                >
                    <option value="RELEVANCE">Featured</option>
                    <option value="PRICE_LOW">Price: Low to High</option>
                    <option value="PRICE_HIGH">Price: High to Low</option>
                    <option value="RATING">Top Rated</option>
                </select>
                <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-gray-500">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M19 9l-7 7-7-7" /></svg>
                </div>
            </div>
        </div>
      </div>

      {/* Product Grid */}
      <div id="product-grid" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-10" role="list">
        {filteredShoes.length > 0 ? (
          filteredShoes.map((shoe) => (
             <div key={shoe.id} role="listitem">
                 <GridProductCard shoe={shoe} onClick={() => setSelectedShoe(shoe)} />
             </div>
          ))
        ) : (
          <div className="col-span-full py-20 flex flex-col items-center justify-center text-gray-500">
            <svg className="w-16 h-16 mb-4 opacity-20" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
            <p className="text-lg font-light">No products found matching your filters.</p>
            <button 
                onClick={() => { setActiveCategory('ALL'); setPriceFilter('ALL'); setSizeFilter('ALL'); }} 
                className="mt-4 text-brand-orange text-xs font-bold uppercase tracking-widest hover:underline focus:outline-none focus:ring-2 focus:ring-brand-orange rounded px-2"
            >
                Clear Filters
            </button>
          </div>
        )}
      </div>

      <div className="mt-12 md:mt-24 flex justify-center">
        <button className="bg-white text-brand-dark hover:bg-brand-orange hover:text-white px-10 py-4 text-[10px] font-black uppercase tracking-[0.2em] transition-all rounded-full shadow-2xl focus:outline-none focus:ring-4 focus:ring-brand-orange/50">
          Explore All Products
        </button>
      </div>
      
      {/* Quick Add Modal */}
      {selectedShoe && (
        <ProductModal shoe={selectedShoe} onClose={() => setSelectedShoe(null)} />
      )}
    </section>
  );
};

export default ProductGrid;