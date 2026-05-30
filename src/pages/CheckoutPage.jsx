import React, { useState } from 'react';
import { useCart } from '../context/CartContext';
import PaymentForm from './PaymentForm';

export default function CheckoutPage() {
  const { cartItems } = useCart();

  const [step, setStep] = useState(1);

  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    state: '',
    zip: '',
    country: '',
    paymentMethod: '',
    promocode: '',
  });

  const [errors, setErrors] = useState({});

  // Totals
  const subtotal = cartItems.reduce(
    (acc, item) =>
      acc +
      parseFloat(item.price.replace(/[^0-9.]/g, '')) *
        item.quantity,
    0
  );

  const shipping = 5;
  const total = subtotal + shipping;

  // Validate Single Field
  const validateField = (name, value) => {
    let error = '';

    switch (name) {
      case 'firstName':
        if (!value.trim()) {
          error = 'First Name is mandatory';
        } else if (value.trim().length < 3) {
          error =
            'First Name must be minimum 3 letters';
        }
        break;

      case 'lastName':
        if (!value.trim()) {
          error = 'Last Name is mandatory';
        }
        break;

      case 'email':
        if (!value.trim()) {
          error = 'Email is mandatory';
        } else if (
          !/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(
            value
          )
        ) {
          error = 'Enter valid email address';
        }
        break;

      case 'phone':
        if (!value.trim()) {
          error = 'Phone Number is mandatory';
        } else if (!/^[0-9]+$/.test(value)) {
          error = 'Phone Number must contain digits only';
        } else if (value.length < 10) {
          error =
            'Phone Number must be minimum 10 digits';
        }
        break;

      case 'address':
        if (!value.trim()) {
          error = 'Address is mandatory';
        }
        break;

      case 'city':
        if (!value.trim()) {
          error = 'City is mandatory';
        }
        break;

      case 'state':
        if (!value.trim()) {
          error = 'State is mandatory';
        }
        break;

      case 'zip':
        if (!value.trim()) {
          error = 'ZIP Code is mandatory';
        } else if (!/^[0-9]+$/.test(value)) {
          error = 'ZIP Code must contain digits only';
        } else if (value.length !== 6) {
          error = 'ZIP Code must be exactly 6 digits';
        }
        break;

      case 'country':
        if (!value) {
          error = 'Country is mandatory';
        }
        break;

      case 'paymentMethod':
        if (!value) {
          error = 'Please select payment method';
        }
        break;

      default:
        break;
    }

    return error;
  };

  // Handle Change
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: value,
    });

    // Inline Validation
    const error = validateField(name, value);

    setErrors({
      ...errors,
      [name]: error,
    });
  };

  // Validate All Fields
  const validateAll = () => {
    let newErrors = {};

    Object.keys(formData).forEach((key) => {
      if (key !== 'promocode') {
        const error = validateField(
          key,
          formData[key]
        );

        if (error) {
          newErrors[key] = error;
        }
      }
    });

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  // Continue Button
  const handleNext = () => {
  if (validateAll()) {
    setStep(2);
  }
};

  // Apply Promo
  const applyPromo = () => {
    if (!formData.promocode.trim()) {
      alert('Enter promo code');
      return;
    }

    alert(
      `Promo Code Applied: ${formData.promocode}`
    );
  };

  // Success Page
  if (step === 2) {
  return (
    <PaymentForm
      totalAmount={total.toFixed(2)}
      onCancel={() => setStep(1)}
    />
  );
}

  return (
    <div className="max-w-7xl mx-auto p-6 lg:p-12 grid lg:grid-cols-2 gap-12">

      {/* LEFT SECTION */}
      <div>

        <h2 className="text-3xl font-bold mb-8">
          Checkout
        </h2>

        <div className="space-y-5">

          {/* First Name */}
          <div>
            <label className="block mb-2 font-medium">
              First Name
            </label>

            <input
              type="text"
              name="firstName"
              value={formData.firstName}
              onChange={handleChange}
              className={`w-full border p-3 rounded-lg outline-none ${
                errors.firstName
                  ? 'border-red-500'
                  : 'border-gray-300'
              }`}
            />

            {errors.firstName && (
              <p className="text-red-500 text-sm mt-1">
                {errors.firstName}
              </p>
            )}
          </div>

          {/* Last Name */}
          <div>
            <label className="block mb-2 font-medium">
              Last Name
            </label>

            <input
              type="text"
              name="lastName"
              value={formData.lastName}
              onChange={handleChange}
              className={`w-full border p-3 rounded-lg outline-none ${
                errors.lastName
                  ? 'border-red-500'
                  : 'border-gray-300'
              }`}
            />

            {errors.lastName && (
              <p className="text-red-500 text-sm mt-1">
                {errors.lastName}
              </p>
            )}
          </div>

          {/* Email */}
          <div>
            <label className="block mb-2 font-medium">
              Email
            </label>

            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              className={`w-full border p-3 rounded-lg outline-none ${
                errors.email
                  ? 'border-red-500'
                  : 'border-gray-300'
              }`}
            />

            {errors.email && (
              <p className="text-red-500 text-sm mt-1">
                {errors.email}
              </p>
            )}
          </div>

          {/* Phone */}
          <div>
            <label className="block mb-2 font-medium">
              Phone Number
            </label>

            <input
              type="text"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              className={`w-full border p-3 rounded-lg outline-none ${
                errors.phone
                  ? 'border-red-500'
                  : 'border-gray-300'
              }`}
            />

            {errors.phone && (
              <p className="text-red-500 text-sm mt-1">
                {errors.phone}
              </p>
            )}
          </div>

          {/* Address */}
          <div>
            <label className="block mb-2 font-medium">
              Address
            </label>

            <input
              type="text"
              name="address"
              value={formData.address}
              onChange={handleChange}
              className={`w-full border p-3 rounded-lg outline-none ${
                errors.address
                  ? 'border-red-500'
                  : 'border-gray-300'
              }`}
            />

            {errors.address && (
              <p className="text-red-500 text-sm mt-1">
                {errors.address}
              </p>
            )}
          </div>

          {/* City */}
          <div>
            <label className="block mb-2 font-medium">
              City
            </label>

            <input
              type="text"
              name="city"
              value={formData.city}
              onChange={handleChange}
              className={`w-full border p-3 rounded-lg outline-none ${
                errors.city
                  ? 'border-red-500'
                  : 'border-gray-300'
              }`}
            />

            {errors.city && (
              <p className="text-red-500 text-sm mt-1">
                {errors.city}
              </p>
            )}
          </div>

          {/* State */}
          <div>
            <label className="block mb-2 font-medium">
              State
            </label>

            <input
              type="text"
              name="state"
              value={formData.state}
              onChange={handleChange}
              className={`w-full border p-3 rounded-lg outline-none ${
                errors.state
                  ? 'border-red-500'
                  : 'border-gray-300'
              }`}
            />

            {errors.state && (
              <p className="text-red-500 text-sm mt-1">
                {errors.state}
              </p>
            )}
          </div>

          {/* ZIP */}
          <div>
            <label className="block mb-2 font-medium">
              ZIP Code
            </label>

            <input
              type="text"
              name="zip"
              value={formData.zip}
              onChange={handleChange}
              className={`w-full border p-3 rounded-lg outline-none ${
                errors.zip
                  ? 'border-red-500'
                  : 'border-gray-300'
              }`}
            />

            {errors.zip && (
              <p className="text-red-500 text-sm mt-1">
                {errors.zip}
              </p>
            )}
          </div>

          {/* Country */}
          <div>
            <label className="block mb-2 font-medium">
              Country
            </label>

            <select
              name="country"
              value={formData.country}
              onChange={handleChange}
              className={`w-full border p-3 rounded-lg outline-none ${
                errors.country
                  ? 'border-red-500'
                  : 'border-gray-300'
              }`}
            >
              <option value="">
                Select Country
              </option>

              <option value="India">
                India
              </option>

              <option value="USA">
                USA
              </option>

              <option value="UK">
                UK
              </option>

              <option value="Canada">
                Canada
              </option>
            </select>

            {errors.country && (
              <p className="text-red-500 text-sm mt-1">
                {errors.country}
              </p>
            )}
          </div>

          {/* Payment */}
          <div>
            <label className="block mb-3 font-medium">
              Payment Method
            </label>

            <div className="space-y-3">

              {[
                'Credit Card',
                'UPI',
                'Cash on Delivery',
              ].map((method) => (
                <label
                  key={method}
                  className={`flex items-center gap-3 border p-4 rounded-lg cursor-pointer ${
                    errors.paymentMethod
                      ? 'border-red-500'
                      : 'border-gray-300'
                  }`}
                >
                  <input
                    type="radio"
                    name="paymentMethod"
                    value={method}
                    checked={
                      formData.paymentMethod ===
                      method
                    }
                    onChange={handleChange}
                  />

                  {method}
                </label>
              ))}
            </div>

            {errors.paymentMethod && (
              <p className="text-red-500 text-sm mt-1">
                {errors.paymentMethod}
              </p>
            )}
          </div>

          {/* Promo */}
          <div>
            <label className="block mb-2 font-medium">
              Promo Code
            </label>

            <div className="flex gap-3">

              <input
                type="text"
                name="promocode"
                placeholder="Enter promo code"
                value={formData.promocode}
                onChange={handleChange}
                className="flex-1 border border-gray-300 p-3 rounded-lg outline-none"
              />

              <button
                type="button"
                onClick={applyPromo}
                className="bg-black text-white px-6 rounded-lg"
              >
                Apply
              </button>
            </div>
          </div>

          {/* Continue */}
          <button
            type="button"
            onClick={handleNext}
            className="w-full bg-blue-600 text-white py-4 rounded-lg font-bold hover:bg-blue-700 transition"
          >
            Continue to Payment
          </button>
                  </div>
      </div>

      {/* RIGHT SECTION */}
      <div className="bg-white border rounded-2xl p-8 h-fit shadow-sm">

        <h2 className="text-3xl font-bold mb-8">
          Order Summary
        </h2>

        <div className="space-y-6 mb-8">

          {cartItems.map((item, index) => (
            <div
              key={index}
              className="flex items-center gap-4"
            >

              <img
                src={item.image}
                alt={item.name}
                className="w-20 h-20 rounded-lg object-cover"
              />

              <div className="flex-1">
                <h3 className="font-bold">
                  {item.name}
                </h3>

                <p className="text-gray-500 text-sm">
                  Quantity: {item.quantity}
                </p>
              </div>

              <span className="font-bold">
                {item.price}
              </span>
            </div>
          ))}
        </div>

        {/* Totals */}
        <div className="border-t pt-6 space-y-4">

          <div className="flex justify-between">
            <span>Subtotal</span>

            <span className="font-semibold">
              ${subtotal.toFixed(2)}
            </span>
          </div>

          <div className="flex justify-between">
            <span>Shipping</span>

            <span className="font-semibold">
              ${shipping.toFixed(2)}
            </span>
          </div>

          <div className="border-t pt-4 flex justify-between text-2xl font-bold">
            <span>Total</span>

            <span>${total.toFixed(2)}</span>
          </div>
        </div>
      </div>
    </div>
  );
}