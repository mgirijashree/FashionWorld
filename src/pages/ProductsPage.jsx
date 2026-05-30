import React, { useMemo } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { FaHeart } from 'react-icons/fa';
import { products, categories } from '../data';
import { useWishlist } from '../context/WishlistContext';
import Button from '../components/Button';

export default function ProductsPage() {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const { addToWishlist, wishlist } = useWishlist();

  const categoryParam = searchParams.get('category') || 'All';

  const filteredProducts = useMemo(() => {
    if (categoryParam === 'All') return products;
    return products.filter((p) => p.category === categoryParam);
  }, [categoryParam]);

  return (
    <div className="container mx-auto px-4 py-8 flex flex-col md:flex-row gap-8">
      
      {/* LEFT SIDEBAR: Categories & Size */}
      <aside className="w-full border rounded md:w-64 flex-shrink-0">
        <h2 className="text-3xl font-bold mb-6">Categories</h2>
        <div className="flex flex-col gap-3  mb-10">
          {['All', 'Men', 'Women', 'Kids'].map((cat) => (
            <button key={cat} className="text-left text-center text-xl text-gray-600 hover:text-black">
              {cat}
            </button>
          ))}
        </div>
        
        <h2 className="text-2xl font-bold mb-6">Size</h2>
        <div className="grid grid-cols-2 gap-3">
          {['S', 'L', 'M', 'XL','XXL','3XL'].map(size => (
            <button key={size} className="border p-4 text-center hover:bg-gray-100">{size}</button>
          ))}
        </div>
      </aside>

      {/* RIGHT CONTENT: Top Nav & Product Grid */}
      <main className="flex-grow">
        {/* Top Category Navigation */}
        <div className="flex flex-wrap gap-6 mb-10 border-b pb-4">
          {categories.map((cat) => (
            <button 
              key={cat}
              onClick={() => cat === 'All' ? setSearchParams({}) : setSearchParams({ category: cat })}
              className={`text-xl ${categoryParam === cat ? "font-bold text-black" : "text-gray-400"}`}
            >
              {cat}/
            </button>
          ))}
        </div>

        {/* 3-Column Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProducts.map((product) => (
            <div key={product.id} className="group w-full">
              <div className="relative aspect-[3/4] overflow-hidden rounded-2xl bg-gray-100">
                <img src={product.image} alt={product.name} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                <Button onClick={() => navigate(`/product/${product.id}`)} className="absolute bottom-4 left-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
                  Buy Now
                </Button>
              </div>
              <div className="mt-4">
                <h3 className="font-bold">{product.name}</h3>
                <p className="text-gray-500">{product.category}</p>
                <p className="font-bold">{product.price}</p>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}