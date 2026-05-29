import React from 'react';

export default function Button({ 
  children, 
  onClick, 
  className = "", 
  variant = "primary" 
}) {
  // Base classes used by every button
  const baseClasses = "transition-all duration-300 font-bold rounded-2xl flex items-center justify-center";
  
  // Style variations
  const variants = {
    primary: "bg-[#ff6f61] text-white hover:bg-[#e65a4d]",
    wishlist: "bg-white/50 hover:bg-white text-gray-700 p-2 rounded-full",
  };

  return (
    <button 
      onClick={onClick}
      className={`${baseClasses} ${variants[variant]} ${className}`}
    >
      {children}
    </button>
  );
}