import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const PaymentForm = ({ totalAmount, onCancel }) => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: '',
    cardNum: '',
    expiry: '',
    cvv: '',
  });

  const [errors, setErrors] = useState({});
  const [showModal, setShowModal] = useState(false);

  // Validate Single Field
  const validateField = (name, value) => {
    let error = '';

    switch (name) {
      case 'name':
        if (!value.trim()) {
          error = 'Card holder name is required';
        } else if (value.trim().length < 3) {
          error = 'Name must be at least 3 characters';
        }
        break;

      case 'cardNum':
        if (!value.trim()) {
          error = 'Card number is required';
        } else if (!/^\d+$/.test(value)) {
          error = 'Card number must contain digits only';
        } else if (value.length !== 16) {
          error = 'Card number must be exactly 16 digits';
        }
        break;

      case 'expiry':
        if (!value.trim()) {
          error = 'Expiry date is required';
        } else if (
          !/^(0[1-9]|1[0-2])\/\d{2}$/.test(value)
        ) {
          error = 'Expiry format must be MM/YY';
        } else {
          const [month, year] = value
            .split('/')
            .map(Number);

          const currentDate = new Date();

          const currentMonth =
            currentDate.getMonth() + 1;

          const currentYear =
            currentDate.getFullYear() % 100;

          if (
            year < currentYear ||
            (year === currentYear &&
              month < currentMonth)
          ) {
            error = 'Card has expired';
          }
        }
        break;

      case 'cvv':
        if (!value.trim()) {
          error = 'CVV is required';
        } else if (!/^\d+$/.test(value)) {
          error = 'CVV must contain digits only';
        } else if (
          value.length < 3 ||
          value.length > 4
        ) {
          error = 'CVV must be 3 or 4 digits';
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

    // Auto format expiry MM/YY
    let formattedValue = value;

    if (name === 'expiry') {
      formattedValue = value
        .replace(/\D/g, '')
        .slice(0, 4);

      if (formattedValue.length >= 3) {
        formattedValue =
          formattedValue.slice(0, 2) +
          '/' +
          formattedValue.slice(2);
      }
    }

    setFormData({
      ...formData,
      [name]: formattedValue,
    });

    // Inline Validation
    const error = validateField(
      name,
      formattedValue
    );

    setErrors({
      ...errors,
      [name]: error,
    });
  };

  // Validate All
  const validateAll = () => {
    let newErrors = {};

    Object.keys(formData).forEach((key) => {
      const error = validateField(
        key,
        formData[key]
      );

      if (error) {
        newErrors[key] = error;
      }
    });

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  // Submit
  const handleSubmit = (e) => {
    e.preventDefault();

    if (validateAll()) {
      setShowModal(true);
    }
  };

  // Close Success Modal
  const handleCloseModal = () => {
    setShowModal(false);

    // Redirect to Home Page
    navigate('/');
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-6">

      <div className="max-w-md w-full bg-white p-8 rounded-2xl shadow-lg">

        {/* Heading */}
        <h2 className="text-3xl font-bold mb-2">
          Payment Details
        </h2>

        <p className="text-gray-600 mb-8">
          Total Amount:
          <span className="font-bold text-black ml-2">
            Rs. {totalAmount}
          </span>
        </p>

        {/* Form */}
        <form
          onSubmit={handleSubmit}
          className="space-y-5"
        >

          {/* Name */}
          <div>
            <label className="block mb-2 font-medium">
              Card Holder Name
            </label>

            <input
              type="text"
              name="name"
              placeholder="Enter card holder name"
              value={formData.name}
              onChange={handleChange}
              className={`w-full border p-3 rounded-lg outline-none ${
                errors.name
                  ? 'border-red-500'
                  : 'border-gray-300'
              }`}
            />

            {errors.name && (
              <p className="text-red-500 text-sm mt-1">
                {errors.name}
              </p>
            )}
          </div>

          {/* Card Number */}
          <div>
            <label className="block mb-2 font-medium">
              Card Number
            </label>

            <input
              type="text"
              name="cardNum"
              placeholder="1234567812345678"
              maxLength="16"
              value={formData.cardNum}
              onChange={handleChange}
              className={`w-full border p-3 rounded-lg outline-none ${
                errors.cardNum
                  ? 'border-red-500'
                  : 'border-gray-300'
              }`}
            />

            {errors.cardNum && (
              <p className="text-red-500 text-sm mt-1">
                {errors.cardNum}
              </p>
            )}
          </div>

          {/* Expiry */}
          <div>
            <label className="block mb-2 font-medium">
              Expiry Date
            </label>

            <input
              type="text"
              name="expiry"
              placeholder="MM/YY"
              maxLength="5"
              value={formData.expiry}
              onChange={handleChange}
              className={`w-full border p-3 rounded-lg outline-none ${
                errors.expiry
                  ? 'border-red-500'
                  : 'border-gray-300'
              }`}
            />

            {errors.expiry && (
              <p className="text-red-500 text-sm mt-1">
                {errors.expiry}
              </p>
            )}
          </div>

          {/* CVV */}
          <div>
            <label className="block mb-2 font-medium">
              CVV
            </label>

            <input
              type="password"
              name="cvv"
              placeholder="***"
              maxLength="4"
              value={formData.cvv}
              onChange={handleChange}
              className={`w-full border p-3 rounded-lg outline-none ${
                errors.cvv
                  ? 'border-red-500'
                  : 'border-gray-300'
              }`}
            />

            {errors.cvv && (
              <p className="text-red-500 text-sm mt-1">
                {errors.cvv}
              </p>
            )}
          </div>

          {/* Buttons */}
          <div className="flex gap-4 pt-4">

            <button
              type="button"
              onClick={onCancel}
              className="w-1/2 border border-gray-400 py-3 rounded-lg font-semibold hover:bg-gray-100 transition"
            >
              Cancel
            </button>

            <button
              type="submit"
              className="w-1/2 bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition"
            >
              Pay Now
            </button>
          </div>
        </form>
      </div>

      {/* Success Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">

          <div className="bg-white p-8 rounded-2xl shadow-xl text-center w-[90%] max-w-sm">

            <h3 className="text-2xl font-bold text-green-600 mb-4">
              Payment Successful 🎉
            </h3>

            <p className="text-gray-600 mb-6">
              Your order has been placed successfully.
              Thank you for shopping with us!
            </p>

            <button
              onClick={handleCloseModal}
              className="bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700 transition"
            >
              Go To Home
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default PaymentForm;