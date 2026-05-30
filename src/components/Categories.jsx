import React from 'react';
import { useNavigate } from 'react-router-dom';

const categories = [
  { id: 1, title: 'Modern', image: './src/assets/images/Cate1.jpg' },
  { id: 2, title: 'Casual', image: './src/assets/images/Cate2.jpg' },
  { id: 3, title: 'Traditional', image: './src/assets/images/Cate3.jpg' },
  { id: 4, title: 'Formal', image: './src/assets/images/Cate4.jpg' },
];

const Categories = () => {
  const navigate = useNavigate();
  const handleCategoryClick = (title) => {
    // This updates the URL to /shop?category=Men
    <button onClick={() => navigate('/shop?category=Men')}>Men</button>
  };

  return (
    <section className="py-12 px-6 text-center">
      <div class="bg-[gray]/10 py-2 mb-10 ">
      <h2 className="text-5xl font-bold text-gray-900 mb-2">Shop By Category</h2>
      <p className="text-gray-500 mb-8">Curated collections for every occasion</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {categories.map((cat) => (
          <div key={cat.id} className="relative group overflow-hidden rounded-lg shadow-md cursor-pointer h-80 bg-gray-100 flex items-center justify-center">
            {/* object-contain: Ensures the entire image is visible without stretching or cropping. 
              The container (h-80) will show its background (bg-gray-100) if the image 
              doesn't fill the space perfectly.
            */}
            <img 
              src={cat.image} 
              alt={cat.title} 
              className="object-contain transition-transform duration-700 group-hover:scale-110"
            />
            
            {/* Centered Overlay */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none transition-opacity duration-300 md:opacity-100 md:group-hover:opacity-0">
              <div className="w-full py-4 bg-white/30 backdrop-blur-md flex items-center justify-center pointer-events-auto">
                <h3 className="text-xl font-semibold text-gray-800">
                  {cat.title}
                </h3>
              </div>
            </div>s
          </div>
        ))}
      </div>
    </section>
  );
};

export default Categories;