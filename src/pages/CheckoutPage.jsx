import React, { useState } from 'react';
import { useCart } from '../context/CartContext';

export default function CheckoutPage() {
  const { cartItems } = useCart();
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    firstName: '', lastName: '', email: '', phone: '', address: '', 
    city: '', state: '', zip: '', country: '', paymentMethod: '', promocode: ''
  });
  const [errors, setErrors] = useState({});

  const subtotal = cartItems.reduce((acc, item) => acc + parseFloat(item.price.replace(/[^0-9.]/g, '')), 0);
  const shipping = 5.00;
  const total = subtotal + shipping;

  const validate = () => {
    let errs = {};
    if (!formData.firstName) errs.firstName = "Required";
    if (!formData.email.includes('@')) errs.email = "Invalid email";
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleNext = () => {
    if (step === 1 && validate()) setStep(2);
    else if (step === 2 && formData.paymentMethod) setStep(3);
  };

  if (step === 3) return <div className="p-20 text-center text-3xl font-bold text-green-600">Order Confirmed! 🎉</div>;

  return (
    <div className="max-w-7xl mx-auto p-12 grid lg:grid-cols-2 gap-12">
      
      {/* LEFT COLUMN */}
      <div>
        {/* Progress Bar */}
        <div className="flex items-center gap-4 mb-8">
          <div className={`flex items-center ${step >= 1 ? 'text-orange-500' : 'text-gray-400'}`}>
            <span className={`${step >= 1 ? 'bg-orange-500 text-white' : 'border-2'} rounded-full w-8 h-8 flex items-center justify-center mr-2`}>1</span>
            Shipping
          </div>
          <div className="flex-1 h-[2px] bg-gray-200"></div>
          <div className={`flex items-center ${step >= 2 ? 'text-orange-500' : 'text-gray-400'}`}>
            <span className={`${step >= 2 ? 'bg-orange-500 text-white' : 'border-2'} rounded-full w-8 h-8 flex items-center justify-center mr-2`}>2</span>
            Payment
          </div>
          <div className="flex-1 h-[2px] bg-gray-200"></div>
          <div className={`flex items-center ${step >= 3 ? 'text-orange-500' : 'text-gray-400'}`}>
            <span className="border-2 rounded-full w-8 h-8 flex items-center justify-center mr-2">3</span>
            Confirm
          </div>
        </div>

        {/* Shipping Form (Step 1) */}
        {step === 1 && (
          <div className="space-y-6">
            <h2 className="text-xl font-bold">Delivery Information</h2>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-1">First Name</label>
                <input className="w-full border p-3 rounded-lg" value={formData.firstName} onChange={(e) => setFormData({...formData, firstName: e.target.value})} />
                {errors.firstName && <p className="text-red-500 text-xs mt-1">{errors.firstName}</p>}
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Last Name</label>
                <input className="w-full border p-3 rounded-lg" value={formData.lastName} onChange={(e) => setFormData({...formData, lastName: e.target.value})} />
              </div>
            </div>
            
            <div>
              <label className="block text-sm font-medium mb-1">Email Address</label>
              <input className="w-full border p-3 rounded-lg" value={formData.email} onChange={(e) => setFormData({...formData, email: e.target.value})} />
              {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">Street Address</label>
              <input className="w-full border p-3 rounded-lg" value={formData.address} onChange={(e) => setFormData({...formData, address: e.target.value})} />
            </div>

            <div className="grid grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-medium mb-1">City</label>
                <input className="w-full border p-3 rounded-lg" value={formData.city} onChange={(e) => setFormData({...formData, city: e.target.value})} />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">State</label>
                <input className="w-full border p-3 rounded-lg" value={formData.state} onChange={(e) => setFormData({...formData, state: e.target.value})} />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">ZIP Code</label>
                <input className="w-full border p-3 rounded-lg" value={formData.zip} onChange={(e) => setFormData({...formData, zip: e.target.value})} />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">PromoCode</label>
              <input className="w-full border p-3 rounded-lg" value={formData.promocode} onChange={(e) => setFormData({...formData, promocode: e.target.value})} />
            </div>

            <button
              type="button"
              onClick={handleNext}
              className="w-full mt-8 bg-blue-600 text-white font-bold py-3 rounded-lg hover:bg-blue-700 transition duration-200"
            >
              Continue to Payment
            </button>
          </div>
        )}

        {/* Payment Selection (Step 2) */}
        {step === 2 && (
          <section className="space-y-6">
            <h2 className="text-xl font-bold">Payment Method</h2>
            <div className="space-y-2">
              {['Card', 'UPI', 'Netbanking'].map((method) => (
                <div key={method} className="flex items-center gap-2 border p-4 rounded-lg">
                  <input 
                    type="radio" 
                    id={method} 
                    name="paymentMethod" 
                    value={method}
                    checked={formData.paymentMethod === method}
                    onChange={(e) => setFormData({...formData, paymentMethod: e.target.value})} 
                  />
                  <label htmlFor={method} className="cursor-pointer">{method}</label>
                </div>
              ))}
            </div>
            <button
              type="button"
              onClick={handleNext}
              className="w-full mt-8 bg-blue-600 text-white font-bold py-3 rounded-lg hover:bg-blue-700 transition duration-200"
            >
              Confirm Order
            </button>
          </section>
        )}
      </div>

      {/* RIGHT COLUMN */}
      <div className="bg-white border rounded-2xl p-8 h-fit">
        <h2 className="text-3xl font-bold mb-6">Order Summary</h2>
        
        <div className="space-y-6 mb-6">
          {cartItems.map((item, index) => (
            <div key={index} className="flex items-center gap-4">
              {/* Item Image */}
              <img 
                src={item.image} 
                alt={item.name} 
                className="w-16 h-16 object-cover rounded-md" 
              />
              
              {/* Item Details */}
              <div className="flex-1">
                <p className="font-bold">{item.name}</p>
                <p className="text-xl text-gray-500">Quantity: {item.quantity}</p>
              </div>
              
              {/* Item Price */}
              <span className="font-bold">{item.price}</span>
            </div>
          ))}
        </div>

        {/* Totals Section */}
        <div className="border-t pt-4 space-y-2">
          <div className="flex justify-between">
            <span>Subtotal</span>
            <span className="font-semibold">${subtotal.toFixed(2)}</span>
          </div>
          <div className="flex justify-between">
            <span>Shipping</span>
            <span className="font-semibold">${shipping.toFixed(2)}</span>
          </div>
          <div className="flex justify-between text-xl font-bold pt-2 mt-2">
            <span>Total</span>
            <span>${total.toFixed(2)}</span>
          </div>
        </div>
      </div>
      
    </div>
  );
}