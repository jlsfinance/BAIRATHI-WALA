import React from 'react';
import Logo from './Logo';

const Footer: React.FC = () => {
  return (
    <footer className="w-full bg-black text-white pt-16 md:pt-24 pb-8 border-t border-white/5">
      <div className="container mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand Column */}
          <div className="flex flex-col items-center md:items-start text-center md:text-left space-y-6">
            <Logo />
            <p className="text-gray-500 text-xs md:text-sm font-medium leading-relaxed max-w-xs">
              Redefining sneaker culture with curated premium footwear. Designed for those who dare to stand out from the boring.
            </p>
          </div>

          {/* Links Column 1 */}
          <div className="flex flex-col items-center md:items-start text-center md:text-left">
            <h4 className="text-[10px] font-black tracking-[0.3em] text-white uppercase mb-6 md:mb-8 border-b-2 border-brand-orange pb-1">Shop</h4>
            <ul className="space-y-4 text-xs font-bold text-gray-500 uppercase tracking-widest">
              <li className="hover:text-brand-orange cursor-pointer transition-colors">New Arrivals</li>
              <li className="hover:text-brand-orange cursor-pointer transition-colors">Best Sellers</li>
              <li className="hover:text-brand-orange cursor-pointer transition-colors">Limited Edition</li>
              <li className="hover:text-brand-orange cursor-pointer transition-colors">Sale</li>
            </ul>
          </div>

          {/* Links Column 2 */}
          <div className="flex flex-col items-center md:items-start text-center md:text-left">
            <h4 className="text-[10px] font-black tracking-[0.3em] text-white uppercase mb-6 md:mb-8 border-b-2 border-brand-orange pb-1">Support</h4>
            <ul className="space-y-4 text-xs font-bold text-gray-500 uppercase tracking-widest">
              <li className="hover:text-brand-orange cursor-pointer transition-colors">Shipping & Returns</li>
              <li className="hover:text-brand-orange cursor-pointer transition-colors">Size Guide</li>
              <li className="hover:text-brand-orange cursor-pointer transition-colors">Contact Us</li>
              <li className="hover:text-brand-orange cursor-pointer transition-colors">Privacy Policy</li>
            </ul>
          </div>

          {/* Newsletter */}
          <div className="flex flex-col items-center md:items-start text-center md:text-left">
            <h4 className="text-[10px] font-black tracking-[0.3em] text-white uppercase mb-6 md:mb-8 border-b-2 border-brand-orange pb-1">Newsletter</h4>
            <p className="text-gray-500 text-[10px] font-black uppercase tracking-widest mb-4">Get early access to drops.</p>
            <div className="w-full flex border-b border-gray-800 pb-2">
              <input 
                type="email" 
                placeholder="YOUR EMAIL" 
                className="bg-transparent w-full outline-none text-xs font-bold placeholder-gray-700 focus:placeholder-white transition-colors uppercase tracking-widest"
              />
              <button className="text-[10px] font-black text-brand-orange uppercase hover:text-white transition-colors tracking-widest">
                Join
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="flex flex-col md:flex-row justify-between items-center border-t border-white/5 pt-8 text-[9px] font-black uppercase tracking-[0.2em] text-gray-700">
          <p className="mb-4 md:mb-0">© 2024 bairathi.wala. All rights reserved.</p>
          <div className="flex gap-8">
            <span className="cursor-pointer hover:text-white transition-colors">Facebook</span>
            <span className="cursor-pointer hover:text-white transition-colors">Instagram</span>
            <span className="cursor-pointer hover:text-white transition-colors">Twitter</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;