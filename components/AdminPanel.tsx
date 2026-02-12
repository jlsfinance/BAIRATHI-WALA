import React, { useState } from 'react';
import { useShoes } from '../context/ShoesContext';
import { OrderStatus } from '../types';

const AdminPanel: React.FC = () => {
  const { 
    shoes, updateShoe, mainShoeImage, updateMainShoeImage, 
    isAdminOpen, setIsAdminOpen, orders, updateOrderStatus 
  } = useShoes();
  
  const [activeTab, setActiveTab] = useState<'PRODUCTS' | 'ORDERS'>('PRODUCTS');

  if (!isAdminOpen) return null;

  const STATUS_FLOW: OrderStatus[] = ['PLACED', 'PACKED', 'SHIPPED', 'DELIVERED'];

  return (
    <div className="fixed inset-0 z-[100] bg-black/80 backdrop-blur-sm flex justify-end animate-fade-in">
      <div className="w-full md:w-[600px] bg-brand-card h-full overflow-y-auto p-4 md:p-8 shadow-2xl border-l border-white/10 relative">
        <button 
          onClick={() => setIsAdminOpen(false)} 
          className="absolute top-4 right-4 md:top-6 md:right-6 text-gray-400 hover:text-white bg-white/10 w-8 h-8 rounded-full flex items-center justify-center transition-colors"
        >
          ✕
        </button>
        
        <h2 className="text-2xl md:text-3xl font-black text-white mb-2">ADMIN DASHBOARD</h2>
        <div className="flex gap-6 border-b border-white/10 mb-6 md:mb-8">
            <button 
                onClick={() => setActiveTab('PRODUCTS')}
                className={`pb-3 text-xs font-bold tracking-widest ${activeTab === 'PRODUCTS' ? 'text-brand-orange border-b-2 border-brand-orange' : 'text-gray-500'}`}
            >
                INVENTORY
            </button>
            <button 
                onClick={() => setActiveTab('ORDERS')}
                className={`pb-3 text-xs font-bold tracking-widest ${activeTab === 'ORDERS' ? 'text-brand-orange border-b-2 border-brand-orange' : 'text-gray-500'}`}
            >
                ORDERS ({orders.length})
            </button>
        </div>

        {activeTab === 'PRODUCTS' ? (
            <div className="space-y-6 md:space-y-8">
                {/* Hero Image Editor */}
                <div className="p-4 md:p-6 bg-brand-dark/80 rounded-xl border border-white/5">
                    <h3 className="text-white font-bold mb-4 flex items-center gap-2">
                        <span className="w-2 h-2 bg-brand-orange rounded-full"></span>
                        Hero Section Image
                    </h3>
                    <input 
                    type="text" 
                    value={mainShoeImage}
                    onChange={(e) => updateMainShoeImage(e.target.value)}
                    className="w-full bg-brand-card border border-gray-700 rounded-lg p-3 text-xs text-white focus:border-brand-orange outline-none"
                    />
                </div>

                {/* Shoes Editor */}
                <div className="space-y-4 md:space-y-6">
                    {shoes.map((shoe) => (
                        <div key={shoe.id} className="p-4 bg-brand-dark/50 rounded-xl border border-white/5 hover:border-brand-orange/30 transition-colors">
                            <div className="flex gap-4 mb-4">
                                <div className="w-16 h-16 rounded-lg bg-white overflow-hidden shrink-0">
                                    <img src={shoe.image} alt={shoe.name} className="w-full h-full object-cover" />
                                </div>
                                <div className="flex-1">
                                    <input 
                                        value={shoe.name}
                                        onChange={(e) => updateShoe(shoe.id, { name: e.target.value })}
                                        className="w-full bg-transparent font-bold text-sm text-white focus:border-b border-brand-orange outline-none mb-1"
                                    />
                                    <p className="text-[10px] text-gray-500 uppercase">ID: {shoe.id}</p>
                                </div>
                            </div>
                            
                            <div className="mb-4 grid grid-cols-2 gap-3">
                                <div>
                                    <label className="text-[10px] font-bold text-gray-500 uppercase">Price (₹)</label>
                                    <input 
                                        type="number"
                                        value={shoe.price}
                                        onChange={(e) => updateShoe(shoe.id, { price: Number(e.target.value) })}
                                        className="w-full bg-brand-card border border-gray-700 rounded p-2 text-xs text-white"
                                    />
                                </div>
                                <div>
                                    <label className="text-[10px] font-bold text-gray-500 uppercase">Color</label>
                                    <div className="flex gap-2">
                                        <input 
                                            type="color"
                                            value={shoe.color}
                                            onChange={(e) => updateShoe(shoe.id, { color: e.target.value })}
                                            className="h-8 w-8 rounded cursor-pointer shrink-0"
                                        />
                                        <input 
                                            value={shoe.color}
                                            onChange={(e) => updateShoe(shoe.id, { color: e.target.value })}
                                            className="w-full bg-brand-card border border-gray-700 rounded p-2 text-xs text-white"
                                        />
                                    </div>
                                </div>
                            </div>

                            {/* Stock Management */}
                            <div className="bg-black/20 p-3 rounded-lg">
                                <label className="text-[10px] font-bold text-brand-orange uppercase block mb-2">Stock Per Size</label>
                                <div className="grid grid-cols-4 gap-2">
                                    {Object.keys(shoe.stock).map((size) => (
                                        <div key={size} className="text-center">
                                            <span className="block text-[10px] text-gray-400 mb-1">{size}</span>
                                            <input 
                                                type="number"
                                                value={shoe.stock[size]}
                                                onChange={(e) => updateShoe(shoe.id, { 
                                                    stock: { ...shoe.stock, [size]: Number(e.target.value) } 
                                                })}
                                                className="w-full bg-brand-card border border-gray-700 rounded p-1 text-center text-xs text-white focus:border-brand-orange outline-none"
                                            />
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        ) : (
            <div className="space-y-4">
                {/* Orders List */}
                {orders.length === 0 && <p className="text-gray-500 text-center py-10">No orders placed yet.</p>}
                
                {orders.map((order) => (
                    <div key={order.id} className="bg-brand-dark p-4 rounded-xl border border-white/10">
                        <div className="flex justify-between items-start mb-4 border-b border-white/5 pb-2">
                            <div>
                                <h4 className="text-white font-bold text-sm">{order.id}</h4>
                                <p className="text-xs text-gray-500">{order.date} • ₹{order.total.toLocaleString('en-IN')}</p>
                            </div>
                            <div className={`px-2 py-1 rounded text-[10px] font-bold uppercase ${
                                order.status === 'DELIVERED' ? 'bg-green-500/20 text-green-500' : 'bg-brand-orange/20 text-brand-orange'
                            }`}>
                                {order.status}
                            </div>
                        </div>

                        {/* Items */}
                        <div className="space-y-2 mb-4">
                            {order.items.map((item, idx) => (
                                <div key={idx} className="flex items-center gap-3 text-xs">
                                    <div className="w-8 h-8 rounded bg-white overflow-hidden">
                                        <img src={item.image} className="w-full h-full object-cover" />
                                    </div>
                                    <span className="text-gray-300 flex-1">{item.name} <span className="text-gray-600">({item.size})</span></span>
                                </div>
                            ))}
                        </div>

                        {/* Actions */}
                        <div className="flex flex-wrap gap-2 justify-end">
                            {STATUS_FLOW.map((status, index) => {
                                const currentIndex = STATUS_FLOW.indexOf(order.status);
                                if (index <= currentIndex) return null; // Hide past statuses
                                if (index > currentIndex + 1) return null; // Only show next step
                                
                                return (
                                    <button 
                                        key={status}
                                        onClick={() => updateOrderStatus(order.id, status)}
                                        className="bg-brand-card hover:bg-white hover:text-black text-white border border-gray-600 px-3 py-1 rounded text-[10px] font-bold uppercase transition-colors"
                                    >
                                        Mark as {status}
                                    </button>
                                );
                            })}
                        </div>
                    </div>
                ))}
            </div>
        )}
        
        <div className="h-20"></div>
      </div>
    </div>
  );
};

export default AdminPanel;