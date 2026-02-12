import React from 'react';

const Logo: React.FC = () => {
  return (
    <a href="#home" className="flex items-center gap-1 select-none cursor-pointer">
      <div className="relative">
        {/* Abstract swoosh icon */}
        <svg width="40" height="24" viewBox="0 0 40 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M2 12C8 2 18 0 24 6C30 12 38 10 38 10" stroke="white" strokeWidth="3" strokeLinecap="round"/>
          <path d="M10 18C14 14 20 14 28 20" stroke="#ff5722" strokeWidth="3" strokeLinecap="round"/>
        </svg>
      </div>
      <div className="text-xl tracking-tighter">
        <span className="font-light text-white">bairathi</span>
        <span className="font-bold text-brand-orange">.wala</span>
      </div>
    </a>
  );
};

export default Logo;