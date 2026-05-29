import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { products } from '../data';
import { useCart } from '../context/CartContext'; // Import your custom hook
import Button from '../components/Button';

const sizes = ['S', 'M', 'L', 'XL', 'XXL'];

export default function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart(); // Access the context function
  const [selectedSize, setSelectedSize] = useState('M');

  const product = products.find((item) => item.id === Number(id));

  if (!product) {
    return <h1 className="text-center mt-20 text-3xl">Product Not Found</h1>;
  }

  // Handle Adding to Cart
  const handleAddToCart = () => {
    addToCart({ ...product, size: selectedSize });
  };

  // Handle Buy Now (Add to cart + Navigate)
  const handleBuyNow = () => {
    addToCart({ ...product, size: selectedSize });
    navigate('/checkout');
  };

  return (
    <div className="max-w-7xl mx-auto px-8 py-16 grid grid-cols-1 lg:grid-cols-2 gap-20">
      <div>
        <img src={product.image} alt={product.name} className="w-full h-[600px] object-cover rounded-3xl" />
      </div>

      <div>
        <p className="text-[#ff6f61] text-xl">{product.category}</p>
        <h1 className="text-5xl font-bold my-4">{product.name}</h1>
        <p className="text-3xl font-semibold mb-8">{product.price}</p>
        
        <h3 className="text-xl font-semibold mb-4">Select Size</h3>
        <div className="flex gap-4 mb-8">
          {sizes.map((size) => (
            <button
              key={size}
              onClick={() => setSelectedSize(size)}
              className={`w-14 h-14 rounded-xl ${selectedSize === size ? 'bg-[#ff6f61] text-white' : 'bg-gray-200'}`}
            >
              {size}
            </button>
          ))}
        </div>

        {/* Buttons Section */}
        <div className="flex gap-4">
          <button 
            onClick={handleAddToCart}
            className="bg-black text-white px-10 py-4 rounded-2xl text-xl hover:bg-gray-800 transition"
          >
            Add To Cart
          </button>
          
          <button 
            onClick={handleBuyNow}
            className="bg-[#ff6f61] text-white px-10 py-4 rounded-2xl text-xl hover:bg-[#e65a4d] transition"
          >
            Buy Now
          </button>
        </div>
      </div>

      <div className="mt-12 lg:col-span-2">
        <h2 className="text-2xl font-bold mb-4">Description</h2>
        <p className="text-gray-600 text-lg">{product.description}</p>
      </div>
    </div>
  );
}