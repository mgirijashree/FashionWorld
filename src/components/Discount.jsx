import React from 'react';

const Discount = () => {
  return (
    <section className="relative w-full h-64 md:h-80 overflow-hidden my-10">
      {/* Background Image  */}
      <img
        src="./src/assets/images/50off.jpg"
        alt="Discount Offer"
        className="w-full h-full object-cover"
      />
      
      {/* Centered Discount Text */}
      <div className="absolute inset-0 flex items-center justify-center">
        <h2 className="text-6xl md:text-7xl font-extrabold text-[#4a2c2a] tracking-tight">
          50% OFF
        </h2>
      </div>
    </section>
  );
};

export default Discount;