import React from 'react';
import { useShoes } from '../context/ShoesContext';
import { OrderStatus } from '../types';
import { PLACEHOLDER_IMAGE } from '../constants';

const UserProfile: React.FC = () => {
    const { isProfileOpen, setIsProfileOpen, user, logout, orders } = useShoes();
    if (!isProfileOpen || !user) return null;

    const myOrders = orders.filter(o => o.userId === user.id);
    const STATUS_STEPS: OrderStatus[] = ['PLACED', 'PACKED', 'SHIPPED', 'DELIVERED'];

    const handleImageError = (e: React.SyntheticEvent<HTMLImageElement, Event>) => {
        e.currentTarget.src = PLACEHOLDER_IMAGE;
    };

    return (
        <div 
            className="fixed inset-0 z-[100] bg-brand-dark flex flex-col md:flex-row animate-fade-in"
            role="dialog"
            aria-modal="true"
            aria-labelledby="profile-title"
        >
             {/* Sidebar */}
             <div className="w-full md:w-64 bg-brand-card p-6 md:p-8 border-b md:border-b-0 md:border-r border-white/5 flex flex-col justify-between shrink-0">
                <div>
                    <h2 id="profile-title" className="text-xl md:text-2xl font-black text-white italic mb-1">ACCOUNT</h2>
                    <p className="text-xs text-gray-500 mb-6 md:mb-8 truncate">{user.email}</p>
                    <nav className="flex md:flex-col gap-4 md:space-y-4 overflow-x-auto md:overflow-visible pb-2 md:pb-0 hide-scrollbar" aria-label="User account links">
                        <button className="text-brand-orange font-bold text-xs md:text-sm text-left whitespace-nowrap focus:outline-none" aria-current="true">MY ORDERS</button>
                        <button className="text-gray-500 hover:text-white font-bold text-xs md:text-sm text-left whitespace-nowrap focus:outline-none">SAVED ADDRESSES</button>
                        <button className="text-gray-500 hover:text-white font-bold text-xs md:text-sm text-left whitespace-nowrap focus:outline-none">WISHLIST</button>
                    </nav>
                </div>
                <button 
                  onClick={logout} 
                  className="hidden md:block text-gray-500 hover:text-red-500 text-xs font-bold uppercase tracking-widest text-left focus:outline-none"
                >
                  Log Out
                </button>
             </div>

             {/* Main Content */}
             <div className="flex-1 overflow-y-auto p-4 md:p-12 relative">
                <button 
                  onClick={() => setIsProfileOpen(false)} 
                  className="absolute top-4 right-4 md:top-8 md:right-8 text-gray-500 hover:text-white text-2xl focus:outline-none"
                  aria-label="Close profile"
                >
                  ✕
                </button>
                
                <h3 className="text-2xl md:text-3xl font-black text-white mb-6 md:mb-8 mt-4 md:mt-0">ORDER HISTORY</h3>
                
                <div className="space-y-6 md:space-y-8 max-w-4xl" role="list">
                    {myOrders.length === 0 ? (
                        <p className="text-gray-500" role="status">You haven't placed any orders yet.</p>
                    ) : (
                        myOrders.map(order => {
                            const currentStepIndex = STATUS_STEPS.indexOf(order.status);
                            
                            return (
                                <div key={order.id} className="bg-brand-card border border-white/5 rounded-xl p-4 md:p-6" role="listitem">
                                    <div className="flex justify-between items-start mb-6 border-b border-white/5 pb-4">
                                        <div>
                                            <span className="text-[10px] font-bold text-gray-500 uppercase tracking-wider block">Order ID</span>
                                            <span className="text-white font-bold font-mono text-sm" aria-label={`Order ID ${order.id}`}>{order.id}</span>
                                        </div>
                                        <div className="text-right">
                                            <span className="text-[10px] font-bold text-gray-500 uppercase tracking-wider block">Total Amount</span>
                                            <span className="text-brand-orange font-bold text-lg md:text-xl">₹{order.total.toLocaleString('en-IN')}</span>
                                        </div>
                                    </div>

                                    {/* Tracking Bar */}
                                    <div className="mb-8 relative" aria-label={`Order status: ${order.status}`}>
                                        <div className="h-1 w-full bg-gray-700 rounded-full absolute top-1/2 -translate-y-1/2" aria-hidden="true"></div>
                                        <div 
                                            className="h-1 bg-brand-orange rounded-full absolute top-1/2 -translate-y-1/2 transition-all duration-1000"
                                            style={{ width: `${(currentStepIndex / (STATUS_STEPS.length - 1)) * 100}%` }}
                                            aria-hidden="true"
                                        ></div>
                                        <div className="relative flex justify-between z-10">
                                            {STATUS_STEPS.map((step, idx) => {
                                                const isActive = idx <= currentStepIndex;
                                                const isCurrent = idx === currentStepIndex;
                                                const isShipped = step === 'SHIPPED';
                                                
                                                return (
                                                    <div key={step} className="flex flex-col items-center">
                                                        <div className={`w-3 h-3 rounded-full border-2 transition-transform duration-300 ${
                                                            isActive ? 'bg-brand-orange border-brand-orange' : 'bg-brand-dark border-gray-600'
                                                        } ${isShipped && isCurrent ? 'animate-shipped-move' : ''}`}
                                                        aria-hidden="true"
                                                        ></div>
                                                        <span className={`text-[8px] md:text-[9px] font-bold mt-2 uppercase tracking-wider ${
                                                            isActive ? 'text-white' : 'text-gray-600'
                                                        } ${isShipped && isCurrent ? 'text-brand-orange' : ''}`}>
                                                            {step}
                                                            {isShipped && isCurrent && (
                                                              <span className="ml-1 inline-block animate-shipped-move" aria-hidden="true">🚚</span>
                                                            )}
                                                        </span>
                                                    </div>
                                                );
                                            })}
                                        </div>
                                    </div>

                                    {/* Items Preview */}
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-4">
                                        {order.items.map((item, i) => (
                                            <div key={i} className="flex gap-4 bg-brand-dark/50 p-3 rounded">
                                                <img 
                                                    src={item.image || PLACEHOLDER_IMAGE} 
                                                    alt="" 
                                                    onError={handleImageError}
                                                    className="w-12 h-12 object-cover rounded" 
                                                    aria-hidden="true" 
                                                />
                                                <div>
                                                    <p className="text-xs font-bold text-white">{item.name}</p>
                                                    <p className="text-[10px] text-gray-400">Size: {item.size} • Qty: {item.quantity}</p>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            );
                        })
                    )}
                </div>
                
                {/* Mobile Logout Button */}
                <div className="mt-8 md:hidden border-t border-white/10 pt-4">
                    <button 
                      onClick={logout} 
                      className="text-gray-500 hover:text-red-500 text-xs font-bold uppercase tracking-widest focus:outline-none"
                    >
                      Log Out
                    </button>
                </div>
             </div>
        </div>
    );
};

export default UserProfile;