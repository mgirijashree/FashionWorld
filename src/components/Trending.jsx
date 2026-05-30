import React from 'react';
import { Star } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const products = [
  { id: 1, title: 'T-Shirt', price: '$250', desc: 'Cotton Cloths for Summer', img: './src/assets/images/Cate5.jpg' },
  { id: 2, title: 'Scout', price: '$250', desc: 'Cotton Cloths for Summer', img: './src/assets/images/Cate6.jpg' },
  { id: 3, title: 'Gown', price: '$250', desc: 'Cotton Cloths for Summer', img: './src/assets/images/Cate7.jpg' },
  { id: 4, title: 'Top', price: '$250', desc: 'Cotton Cloths for Summer', img: './src/assets/images/Cate8.jpg' },
];

const Trending = () => {

   const navigate = useNavigate();
   
  return (
    <section className="py-16 px-6">
      {/* Product Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
        {products.map((product) => (
          <div key={product.id} className="relative rounded-2xl overflow-hidden h-[400px] shadow-lg">
            <img src={product.img} alt={product.title} className="w-full h-full object-cover" />
            
            {/* Content Overlay */}
            <div className="absolute bottom-0 left-0 w-full p-5 bg-gradient-to-t from-black/25 to-transparent text-black">
              <div className="flex justify-between items-end ">
                <div class="leading-relaxed">
                  <h3 className="text-2xl font-bold">{product.title}</h3>
                
                  <p className="text-sm opacity-80">{product.desc}</p>
                 
                  <div className="flex items-center gap-1 mt-2">
                    <span className="font-bold text-2xl ml-5">4</span>
                    <Star size={16} className="fill-yellow-400 text-yellow-400" />
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-lg font-bold mb-2">{product.price}</p>
                  
                  <button
                    onClick={() => navigate('/checkout')}
                    className="bg-[#ff6f61] px-8 py-2 text-white rounded-lg text-xl font-medium hover:bg-[#e65a4d] transition-colors"
                  >
                    Buy Now
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      
      
    </section>
  );
};

export default Trending;