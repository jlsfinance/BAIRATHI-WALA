import React, { useState } from 'react';
import { useShoes } from '../context/ShoesContext';

const AuthModal: React.FC = () => {
    const { isAuthOpen, setIsAuthOpen, login } = useShoes();
    const [email, setEmail] = useState('');
    const [role, setRole] = useState<'customer' | 'admin'>('customer');

    if (!isAuthOpen) return null;

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        login(email, role);
    };

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" onClick={() => setIsAuthOpen(false)}></div>
            <div className="relative bg-brand-card w-full max-w-md p-8 rounded-2xl shadow-2xl border border-white/10">
                <h2 className="text-2xl font-black text-white text-center mb-2">WELCOME BACK</h2>
                <p className="text-gray-500 text-center text-xs mb-8">Login to access your premium account</p>

                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label className="block text-[10px] font-bold text-gray-500 uppercase mb-1">Email Address</label>
                        <input 
                            type="email" 
                            required
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="w-full bg-brand-dark border border-gray-700 rounded p-3 text-white focus:border-brand-orange outline-none"
                            placeholder="you@example.com"
                        />
                    </div>
                    
                    <div>
                        <label className="block text-[10px] font-bold text-gray-500 uppercase mb-1">Role (Demo Only)</label>
                        <div className="flex gap-4">
                            <label className="flex items-center gap-2 cursor-pointer">
                                <input type="radio" name="role" checked={role === 'customer'} onChange={() => setRole('customer')} className="accent-brand-orange"/>
                                <span className="text-sm text-white">Customer</span>
                            </label>
                            <label className="flex items-center gap-2 cursor-pointer">
                                <input type="radio" name="role" checked={role === 'admin'} onChange={() => setRole('admin')} className="accent-brand-orange"/>
                                <span className="text-sm text-white">Admin</span>
                            </label>
                        </div>
                    </div>

                    <button 
                        type="submit"
                        className="w-full bg-brand-orange text-white py-3 font-bold uppercase tracking-widest hover:bg-orange-600 transition-colors mt-4"
                    >
                        Sign In
                    </button>
                </form>

                <div className="mt-6 text-center">
                    <button onClick={() => setIsAuthOpen(false)} className="text-xs text-gray-500 hover:text-white">Cancel</button>
                </div>
            </div>
        </div>
    );
};

export default AuthModal;