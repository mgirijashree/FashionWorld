import React, { useContext } from 'react';
import {useCart} from '../context/CartContext';

function ProductCard({ product }) {
  const { addToCart } = useCart;

  return (
    <div className="p-4 border rounded">
      <img src={product.image} alt={product.name} />
      <h3>{product.name}</h3>
      <p>${product.price}</p>
      
      <button 
        onClick={() => addToCart(product)}
        className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition-colors"
      >
        Add to Cart
      </button>
    </div>
  );
}

export default ProductCard;