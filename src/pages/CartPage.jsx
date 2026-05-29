import React from 'react';
import { useCart } from '../context/CartContext';
import { useNavigate } from 'react-router-dom';

export default function CartPage() {
  const { cartItems, updateQuantity, removeItem ,clearCart} = useCart();
  const navigate = useNavigate();
  const subtotal = cartItems.reduce((acc, item) => 
    acc + (parseFloat(item.price.replace(/[^0-9.]/g, '')) * item.quantity), 0);
  
  const tax = subtotal * 0.08;
  const shipping = cartItems.length > 0 ? 15.00 : 0; // Shipping only if items exist
  const total = subtotal + tax + shipping;

  return (
   <div className="max-w-7xl mx-auto p-8">
  <h1 className="text-3xl font-bold mb-8">Shopping Cart</h1>

  {/* MAIN CONTAINER: Uses grid to put items on the left and price on the right */}
  <div className="grid lg:grid-cols-3 gap-12">
    
    {/* LEFT COLUMN: Cart Items */}
    <div className="lg:col-span-2 space-y-6">
      {cartItems.map((item) => (
        <div key={item.id} className="flex items-center gap-6 border-b pb-6">
          <img src={item.image} alt={item.name} className="w-48 h-48 object-cover rounded" />
          <div className="flex-1">
            <h3 className="font-bold text-xl">{item.name}</h3>
            <p className="text-sm text-gray-500">{item.description}</p>
            <div className="flex items-center gap-3 mt-2">
              <button onClick={() => updateQuantity(item.id, -1)} className="px-2 border rounded">-</button>
              <span>{item.quantity}</span>
              <button onClick={() => updateQuantity(item.id, 1)} className="px-2 border rounded">+</button>
              <button onClick={() => removeItem(item.id)} className="text-red-500 ml-4">🗑️</button>
            </div>
          </div>
          <p className="font-bold text-xl">{item.price}</p>
        </div>
      ))}
    </div>

    {/* RIGHT COLUMN: Price Breakdown */}
    <div className="bg-gray-50 p-6 rounded-lg h-fit">
      <h2 className="text-xl font-bold mb-6">Price Breakdown</h2>
      <div className="space-y-4">
        <div className="flex justify-between"><span>Subtotal</span><span>${subtotal.toFixed(2)}</span></div>
        <div className="flex justify-between"><span>Tax (8%)</span><span>${tax.toFixed(2)}</span></div>
        <div className="flex justify-between border-b pb-4"><span>Shipping</span><span>${shipping.toFixed(2)}</span></div>
        <div className="flex justify-between text-xl font-bold pt-2">
          <span>Total</span><span>${total.toFixed(2)}</span>
        </div>
      </div>
      {/* Checkout Button */}
      <button 
      onClick={() => navigate('/checkout')} 
      className="w-full mt-6 bg-black text-white py-3 rounded-lg font-bold"
    >
      Proceed to Checkout
    </button>
      <div className="mt-6">
        <button 
          onClick={clearCart}
          className="w-full text-red-600 border border-red-600 py-2 rounded-lg hover:bg-red-50 transition"
        >
          Clear All Items
        </button>
      </div>
    </div>

  </div>
</div>
  );
}