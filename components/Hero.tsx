import React from 'react';
import { useShoes } from '../context/ShoesContext';
import ShoeCard from './ShoeCard';
import { ArrowRight, StarRating } from './Icons';

const Hero: React.FC = () => {
  const { shoes, mainShoeImage } = useShoes();

  return (
    <div id="home" className="relative w-full min-h-screen flex bg-brand-dark overflow-hidden pt-20">
      
      {/* Background Graphic: The large circular swoosh */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] md:w-[800px] md:h-[800px] border border-gray-700 rounded-full opacity-20 md:opacity-30 z-0 pointer-events-none"></div>
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[250px] h-[250px] md:w-[600px] md:h-[600px] bg-gradient-to-b from-brand-card to-transparent rounded-full opacity-20 blur-3xl z-0 pointer-events-none"></div>
      
      {/* Main Content Area */}
      <main className="flex-1 relative flex flex-col justify-between">
        
        {/* Center Hero Layout */}
        <div className="flex-1 relative flex flex-col md:flex-row items-center px-6 md:px-12 z-20">
          
          {/* Text Content (Left/Top) */}
          <div className="w-full md:w-5/12 pt-8 md:pt-0 relative z-30 text-center md:text-left">
            <div className="relative">
                {/* Tiny brand logo above title */}
                <div className="mb-4 flex justify-center md:justify-start">
                    <svg width="40" height="20" viewBox="0 0 40 24" fill="none">
                        <path d="M2 12C8 2 18 0 24 6C30 12 38 10 38 10" stroke="white" strokeWidth="2" strokeLinecap="round"/>
                        <path d="M10 18C14 14 20 14 28 20" stroke="#ff5722" strokeWidth="2" strokeLinecap="round"/>
                    </svg>
                </div>
                
                <h1 className="text-5xl sm:text-6xl md:text-8xl font-black leading-none tracking-tighter">
                    <span className="text-brand-beige block tracking-tight">BORING</span>
                    <span className="text-white block relative">
                        SHOES?
                        <span className="hidden md:block absolute -right-6 top-2 w-4 h-4 bg-brand-orange rounded-full animate-pulse"></span>
                    </span>
                </h1>
                
                <p className="mt-6 text-gray-400 text-sm md:text-lg font-light tracking-wide max-w-md border-l-0 md:border-l-2 border-brand-orange pl-0 md:pl-4 mx-auto md:mx-0">
                    Elevate your street style with our curated collection of <span className="text-white font-bold">premium kicks</span>.
                </p>

                <div className="flex justify-center md:justify-start">
                  <button 
                    onClick={() => document.getElementById('collections')?.scrollIntoView({ behavior: 'smooth' })}
                    className="mt-8 md:mt-10 bg-brand-orange hover:bg-orange-600 text-white px-8 md:px-10 py-4 font-bold text-xs md:text-sm tracking-widest uppercase rounded shadow-lg shadow-orange-500/20 transition-all flex items-center gap-3 group"
                  >
                      Shop Now
                      <span className="group-hover:translate-x-1 transition-transform"><ArrowRight /></span>
                  </button>
                </div>
            </div>
          </div>

          {/* Large Image (Center/Right) */}
          <div className="relative w-full md:w-7/12 h-[35vh] md:h-auto flex items-center justify-center z-20 perspective-1000 mt-8 md:mt-0">
            
            {/* The Floating Shoe */}
            <div className="relative w-full max-w-[280px] sm:max-w-[450px] md:max-w-[600px] aspect-square flex items-center justify-center">
              {/* Decorative Circle behind shoe */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80%] h-[80%] bg-white/5 rounded-full blur-2xl"></div>
              
              <img 
                  src={mainShoeImage} 
                  alt="Main Feature Shoe" 
                  className="w-full h-full object-contain drop-shadow-[0_20px_20px_rgba(0,0,0,0.5)] md:drop-shadow-[0_35px_35px_rgba(0,0,0,0.5)] animate-float z-20 transition-all duration-700"
                  style={{ 
                      transform: 'rotate(-15deg)',
                  }}
              />
            </div>

            {/* Circular arc UI Element on the right - Hidden on mobile */}
            <div className="absolute right-0 top-1/2 -translate-y-1/2 hidden md:flex flex-col gap-6 items-center">
                <div className="w-3 h-3 rounded-full bg-white/20"></div>
                <div className="w-3 h-3 rounded-full bg-white/20"></div>
                <div className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center text-xs text-brand-orange font-bold">01</div>
                <div className="w-3 h-3 rounded-full bg-white/20"></div>
                <div className="w-3 h-3 rounded-full bg-white/20"></div>
            </div>

            {/* Main Shoe Info Card - Hidden on mobile */}
            <div className="absolute bottom-10 right-10 hidden md:block backdrop-blur-md bg-white/5 p-6 rounded-2xl border border-white/10 shadow-2xl z-30 max-w-xs">
                <h3 className="text-white font-bold text-2xl italic tracking-tighter">AIR MAX 90 <span className="text-brand-orange">FLYEASE</span></h3>
                <p className="text-gray-400 text-xs mt-2 leading-relaxed">The people's shoe returns with the Nike Air Max 90 FlyEase.</p>
                <div className="flex items-center gap-4 mt-4">
                    <span className="text-3xl font-black text-white">₹14,995</span>
                    <button className="bg-white text-brand-dark px-4 py-2 text-xs font-bold uppercase hover:bg-brand-orange hover:text-white transition-colors rounded">
                      Add to Cart
                    </button>
                </div>
            </div>
          </div>
        </div>

        {/* Bottom Carousel - Infinite Loop */}
        <div className="w-full h-auto pb-6 md:pb-8 relative z-30 overflow-hidden group mt-4 md:mt-8">
            <div className="flex items-center justify-between mb-4 px-6 md:px-12">
                <div className="flex items-center gap-4">
                  <div className="w-8 md:w-12 h-[2px] bg-brand-orange"></div>
                  <h3 className="text-white font-bold tracking-widest text-xs md:sm uppercase">New Arrivals</h3>
                </div>
            </div>

            {/* Scrolling Track */}
            <div className="flex gap-4 md:gap-8 animate-scroll pl-4 hover:pause">
                {/* Duplicate the array to create seamless loop effect */}
                {[...shoes, ...shoes].map((shoe, index) => (
                    <ShoeCard key={`${shoe.id}-${index}`} shoe={shoe} />
                ))}
            </div>
        </div>
      </main>
      
      {/* Background decoration for bottom right */}
      <div className="absolute bottom-0 right-0 w-1/3 h-1/3 bg-gradient-to-t from-brand-orange/20 to-transparent rounded-tl-[100px] z-0 pointer-events-none filter blur-3xl"></div>
    </div>
  );
};

export default Hero;