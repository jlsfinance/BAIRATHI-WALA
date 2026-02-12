import React from 'react';
import { useShoes } from '../context/ShoesContext';
import { PLACEHOLDER_IMAGE } from '../constants';

const CartDrawer: React.FC = () => {
    const { isCartOpen, setIsCartOpen, cart, removeFromCart, cartTotal, placeOrder } = useShoes();

    if (!isCartOpen) return null;

    const handleImageError = (e: React.SyntheticEvent<HTMLImageElement, Event>) => {
        e.currentTarget.src = PLACEHOLDER_IMAGE;
    };

    return (
        <div className="fixed inset-0 z-[100] flex justify-end">
            <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={() => setIsCartOpen(false)}></div>
            <div className="relative w-full sm:w-[450px] bg-brand-card h-full flex flex-col shadow-2xl animate-fade-in border-l border-white/5">
                <div className="p-6 md:p-8 border-b border-white/5 flex justify-between items-center bg-brand-dark/30">
                    <h2 className="text-xl md:text-2xl font-black text-white italic tracking-tighter">YOUR CART ({cart.length})</h2>
                    <button 
                        onClick={() => setIsCartOpen(false)} 
                        className="text-gray-400 hover:text-white w-10 h-10 flex items-center justify-center rounded-full hover:bg-white/10 transition-colors"
                        aria-label="Close cart"
                    >
                        ✕
                    </button>
                </div>

                <div className="flex-1 overflow-y-auto p-6 md:p-8 space-y-6 md:space-y-8">
                    {cart.length === 0 ? (
                        <div className="h-full flex flex-col items-center justify-center text-gray-500 text-center space-y-4">
                            <div className="w-16 h-16 rounded-full bg-white/5 flex items-center justify-center">
                                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" /></svg>
                            </div>
                            <p className="text-sm font-bold uppercase tracking-widest">Your cart is empty.</p>
                            <button 
                                onClick={() => setIsCartOpen(false)}
                                className="text-brand-orange text-xs font-black underline uppercase tracking-widest"
                            >
                                Start Shopping
                            </button>
                        </div>
                    ) : (
                        cart.map((item, idx) => (
                            <div key={idx} className="flex gap-4 group">
                                <div className="w-20 h-20 md:w-24 md:h-24 bg-white rounded-xl p-2 shrink-0 shadow-lg group-hover:scale-105 transition-transform">
                                    <img 
                                        src={item.image || PLACEHOLDER_IMAGE} 
                                        alt={item.name} 
                                        onError={handleImageError}
                                        className="w-full h-full object-contain" 
                                    />
                                </div>
                                <div className="flex-1 flex flex-col justify-center">
                                    <h4 className="font-black text-white text-sm md:text-base leading-tight mb-1">{item.name}</h4>
                                    <p className="text-[10px] md:text-xs font-bold text-gray-500 uppercase tracking-widest mb-2">Size: {item.size}</p>
                                    <div className="flex justify-between items-center">
                                        <span className="font-black text-brand-orange text-sm md:text-lg">₹{item.price.toLocaleString('en-IN')}</span>
                                        <button 
                                            onClick={() => removeFromCart(idx)} 
                                            className="text-[10px] font-bold text-gray-600 hover:text-red-500 uppercase tracking-widest transition-colors"
                                        >
                                            Remove
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))
                    )}
                </div>

                <div className="p-6 md:p-8 bg-brand-dark/50 border-t border-white/5 space-y-6">
                    <div className="space-y-2">
                        <div className="flex justify-between items-center text-white">
                            <span className="text-xs font-bold text-gray-500 uppercase tracking-widest">Subtotal</span>
                            <span className="text-lg font-black italic">₹{cartTotal.toLocaleString('en-IN')}</span>
                        </div>
                        <div className="flex justify-between items-center text-white">
                            <span className="text-xs font-bold text-gray-500 uppercase tracking-widest">Shipping</span>
                            <span className="text-xs font-bold text-green-500 uppercase tracking-widest">Free</span>
                        </div>
                    </div>
                    
                    <button 
                        onClick={placeOrder}
                        disabled={cart.length === 0}
                        className="w-full bg-brand-orange text-white py-4 md:py-5 font-black uppercase tracking-[0.2em] text-sm hover:bg-white hover:text-brand-orange transition-all disabled:opacity-50 disabled:grayscale disabled:cursor-not-allowed shadow-xl shadow-orange-500/20 active:scale-[0.98]"
                    >
                        Place Order
                    </button>
                    
                    <p className="text-center text-[9px] text-gray-600 font-bold uppercase tracking-widest">
                        Secure Checkout Powered by Bairathi
                    </p>
                </div>
            </div>
        </div>
    );
};

export default CartDrawer;