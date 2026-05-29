import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FaHeart } from 'react-icons/fa';
import { useWishlist } from '../context/WishlistContext';
import { categories } from '../data';
import Button from '../components/Button';

export default function ProductsPage({ products }) {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const navigate = useNavigate();
  const { addToWishlist, wishlist } = useWishlist();

  // Filter products based on category
  const filteredProducts = selectedCategory === 'All' 
    ? products 
    : products.filter(p => p.category === selectedCategory);

  return (
    <div className="p-8">
      {/* Category Navigation */}
      <div className="flex gap-6 mb-10">
        {categories.map((cat) => (
          <button 
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`text-xl ${selectedCategory === cat ? "border-b-2 border-black font-bold" : "text-gray-400"}`}
          >
            {cat}/
          </button>
        ))}
      </div>

      {/* Product Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {filteredProducts.map((product) => (
          <div key={product.id} className="relative group">
            
            {/* Image Container with Blur effect on hover */}
            <div className="relative w-[400px] h-[450px] overflow-hidden rounded-2xl">
              <img 
                src={product.image} 
                alt={product.name} 
                className="w-full h-full object-cover transition-all duration-300 group-hover:blur-sm" 
              />
              
              {/* Overlay: Visible only on hover */}
              <div className="absolute inset-x-0 bottom-0 p-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex justify-center">
                <Button 
                  onClick={() => navigate(`/product/${product.id}`)}
                  className="w-full py-3"
                >
                  Buy Now
                </Button>
              </div>

              {/* Wishlist Button */}
                <Button 
                  variant="wishlist" 
                  className="absolute top-4 right-4 z-20"
                  onClick={() => addToWishlist(product)}
                >
                  <FaHeart className={wishlist.find(i => i.id === product.id) ? "text-red-500" : "text-gray-700"} />
                </Button>
            </div>

            {/* Product Info */}
            <div className="mt-4">
              <h3 className="font-bold text-lg">{product.name}</h3>
              <p className="text-gray-500">{product.category}</p>
              <p className="font-bold mt-1">{product.price}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}