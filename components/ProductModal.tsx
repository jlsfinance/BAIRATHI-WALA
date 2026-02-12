import React, { useState } from 'react';
import { Shoe } from '../types';
import { useShoes } from '../context/ShoesContext';
import { StarRating, ArrowLeft, HeartIcon } from './Icons';
import { PLACEHOLDER_IMAGE } from '../constants';

interface Props {
    shoe: Shoe;
    onClose: () => void;
}

const ProductModal: React.FC<Props> = ({ shoe, onClose }) => {
    const { addToCart, wishlist, toggleWishlist } = useShoes();
    const [selectedSize, setSelectedSize] = useState<string | null>(null);
    const [error, setError] = useState<boolean>(false);
    
    const rawImages = shoe.images && shoe.images.length > 0 ? shoe.images.filter(img => !!img) : [shoe.image].filter(img => !!img);
    const images = rawImages.length > 0 ? rawImages : [PLACEHOLDER_IMAGE];
    
    const [activeImgIndex, setActiveImgIndex] = useState(0);

    const isWishlisted = wishlist.includes(shoe.id);

    const handleAdd = () => {
        if (selectedSize) {
            addToCart(shoe, selectedSize);
            onClose();
        } else {
            setError(true);
        }
    };

    const handleSizeSelect = (size: string) => {
        setSelectedSize(size);
        setError(false);
    };

    const handleImageError = (e: React.SyntheticEvent<HTMLImageElement, Event>) => {
        e.currentTarget.src = PLACEHOLDER_IMAGE;
    };

    return (
        <div 
            className="fixed inset-0 z-[60] flex items-center justify-center p-0 md:p-4"
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-title"
        >
            <div className="absolute inset-0 bg-black/90 backdrop-blur-md" onClick={onClose} aria-hidden="true"></div>
            <div className="relative bg-brand-card w-full max-w-5xl md:rounded-3xl overflow-hidden shadow-2xl flex flex-col md:flex-row h-full md:h-auto md:max-h-[90vh] animate-fade-in-up">
                {/* Image Side */}
                <div className="w-full md:w-1/2 bg-white relative p-6 md:p-12 flex flex-col items-center justify-center min-h-[40vh] md:min-h-0">
                    <div 
                        className="absolute inset-0 opacity-10 transition-colors duration-500"
                        style={{ backgroundColor: shoe.color }}
                        aria-hidden="true"
                    ></div>
                    
                    <div className="relative w-full aspect-square max-w-[300px] md:max-w-none flex items-center justify-center z-10">
                         <img 
                            src={images[activeImgIndex]} 
                            alt={`${shoe.name} main view`} 
                            loading="lazy"
                            onError={handleImageError}
                            className="w-full h-full object-contain -rotate-12 transition-all duration-700 drop-shadow-2xl hover:rotate-0" 
                        />
                    </div>

                    {images.length > 1 && (
                        <div className="flex gap-2 mt-6 z-20" role="tablist">
                            {images.map((img, idx) => (
                                <button 
                                    key={idx}
                                    onClick={() => setActiveImgIndex(idx)}
                                    className={`w-12 h-12 md:w-16 md:h-16 rounded-xl border-2 transition-all overflow-hidden ${
                                        activeImgIndex === idx ? 'border-brand-orange scale-110 shadow-lg' : 'border-transparent opacity-40 grayscale hover:opacity-100'
                                    }`}
                                >
                                    <img src={img} alt="" className="w-full h-full object-cover" onError={handleImageError} />
                                </button>
                            ))}
                        </div>
                    )}
                </div>

                {/* Info Side */}
                <div className="w-full md:w-1/2 p-6 md:p-12 flex flex-col bg-brand-card overflow-y-auto">
                    <div className="flex justify-between items-center mb-6 md:mb-8">
                        <button onClick={onClose} className="flex items-center gap-2 text-gray-500 hover:text-white transition-colors group">
                            <ArrowLeft />
                            <span className="text-[10px] font-black uppercase tracking-widest">Back</span>
                        </button>
                        <button 
                            onClick={() => toggleWishlist(shoe.id)}
                            className={`p-2.5 rounded-full transition-all border ${
                                isWishlisted ? 'bg-brand-orange border-brand-orange text-white' : 'border-white/10 text-gray-500 hover:text-white'
                            }`}
                        >
                            <HeartIcon filled={isWishlisted} />
                        </button>
                    </div>

                    <div className="mb-6">
                        <p className="text-brand-orange text-[10px] font-black uppercase tracking-[0.3em] mb-2">{shoe.category}</p>
                        <h2 id="modal-title" className="text-3xl md:text-5xl font-black text-white italic leading-none tracking-tighter uppercase mb-4">{shoe.name}</h2>
                        <div className="flex items-center gap-6">
                            <p className="text-3xl md:text-4xl font-black text-white italic">₹{shoe.price.toLocaleString('en-IN')}</p>
                            <div className="w-px h-6 bg-white/10"></div>
                            <StarRating rating={shoe.rating} />
                        </div>
                    </div>

                    <div className="flex-1 space-y-6 md:space-y-8">
                        <div>
                            <div className="flex justify-between items-center mb-4">
                                <p className={`text-[10px] font-black uppercase tracking-widest ${error ? 'text-red-500' : 'text-gray-500'}`}>
                                    {error ? 'Please Select Size' : 'Available Sizes'}
                                </p>
                                <span className="text-[9px] text-brand-orange font-black underline cursor-pointer uppercase tracking-widest">Size Guide</span>
                            </div>
                            <div className="grid grid-cols-4 md:grid-cols-3 lg:grid-cols-4 gap-3">
                                {Object.entries(shoe.stock).map(([size, val]) => {
                                    const qty = val as number;
                                    const isSelected = selectedSize === size;
                                    return (
                                        <button
                                            key={size}
                                            disabled={qty === 0}
                                            onClick={() => handleSizeSelect(size)}
                                            className={`py-3.5 text-xs font-black rounded-xl border-2 transition-all ${
                                                isSelected 
                                                    ? 'bg-brand-orange border-brand-orange text-white shadow-xl shadow-orange-500/30' 
                                                    : qty === 0 
                                                        ? 'bg-white/5 border-transparent text-gray-800 cursor-not-allowed' 
                                                        : 'bg-transparent border-white/5 text-white hover:border-brand-orange'
                                            }`}
                                        >
                                            {size}
                                        </button>
                                    );
                                })}
                            </div>
                        </div>
                    </div>

                    <div className="mt-8 pt-6 border-t border-white/5">
                        <button 
                            onClick={handleAdd}
                            className={`w-full py-5 font-black uppercase tracking-[0.2em] text-xs transition-all rounded-xl shadow-2xl active:scale-[0.98] ${
                                selectedSize 
                                    ? 'bg-white text-brand-dark hover:bg-brand-orange hover:text-white' 
                                    : 'bg-gray-900 text-gray-700 cursor-not-allowed'
                            }`}
                        >
                            {selectedSize ? `Add Size ${selectedSize} to Cart` : 'Select Size to Add'}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProductModal;