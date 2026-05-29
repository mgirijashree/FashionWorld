import React from 'react';

function AboutPage() {
  return (
    // Responsive container: Wider on desktop, padded on mobile
    <div className="w-full max-w-[90rem] mx-auto px-4 md:px-8 lg:px-16 py-12">
      
      {/* Heading */}
      <h1 className="text-center text-3xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-8 md:mb-12">
        About Us
      </h1>

      {/* Image Block: Constrained and centered, responsive height */}
      <div className="flex justify-center mb-12">
        <div className="w-full max-w-5xl h-60 md:h-[400px] lg:h-[500px] bg-gray-200 rounded-2xl overflow-hidden shadow-lg">
          <img 
            src="./src/assets/images/About.png" 
            alt="About Us" 
            className="w-full h-full object-cover"
          />
        </div>
      </div>

      {/* Content Sections: Flexible width based on screen size */}
      {/* md:max-w-4xl keeps text readable on huge screens */}
      <div className="mx-auto md:max-w-4xl lg:max-w-7xl space-y-8 text-base md:text-lg lg:text-2xl text-gray-700 leading-relaxed">
        <p>
          We are a modern fashion brand focused on creating stylish, comfortable and high-quality 
          clothing for everyday life. Our goal is to offer designs that are both trendy and 
          timeless, giving customers confidence in every outfit they wear.
        </p>
        <p>
          We believe in using good materials, sustainable practices and thoughtful 
          craftsmanship. Every piece we create is made with attention to detail and a passion 
          for fashion.
        </p>
        <p>
          Our team brings together creativity, experience, and fresh ideas to deliver the best for 
          our customers. We're committed to offering a shopping experience and 
          products that inspire your personal style.
        </p>
        <p>
          Thank you for being a part of our journey. Together, we continue to shape a better and 
          more stylish future.
        </p>
      </div>
    </div>
  );
}

export default AboutPage;