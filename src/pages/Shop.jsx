import React, { useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { products } from '../data'; 
import ProductCard from '../components/ProductCard'; // Ensure this file exists at this path

const Shop = () => {
  const [searchParams] = useSearchParams();
  const categoryParam = searchParams.get('category');

  // Filter products based on URL parameter or show all if none provided
  const filteredProducts = useMemo(() => {
    if (!categoryParam || categoryParam === 'All') return products;
    
    return products.filter(
      (p) => p.category.toLowerCase() === categoryParam.toLowerCase()
    );
  }, [categoryParam]);

  return (
    <div className="max-w-7xl mx-auto px-8 py-16">
      <div className="flex justify-between items-center mb-10">
        <h1 className="text-4xl font-bold text-gray-900">
          {categoryParam ? `${categoryParam} Collection` : 'All Products'}
        </h1>
        <p className="text-gray-500">{filteredProducts.length} Items found</p>
      </div>

      {filteredProducts.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <div className="text-center py-20">
          <h2 className="text-2xl text-gray-400">No products found in this category.</h2>
          <button 
            onClick={() => window.location.href = '/shop'} 
            className="mt-6 bg-black text-white px-6 py-2 rounded-lg"
          >
            View All Products
          </button>
        </div>
      )}
    </div>
  );
};

export default Shop;