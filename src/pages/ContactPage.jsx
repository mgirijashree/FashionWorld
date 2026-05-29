import React, { useState } from 'react';

export default function ContactPage() {
  const [formData, setFormData] = useState({ name: '', email: '', contact: '', newsletter: false });
  const [errors, setErrors] = useState({});
  const [submitMessage, setSubmitMessage] = useState('');

  const validateField = (name, value) => {
    let error = "";
    if (name === "name" && value.length > 0 && value.length < 3) {
      error = "Name must be at least 3 characters";
    }
    if (name === "email" && value.length > 0 && !/\S+@\S+\.\S+/.test(value)) {
      error = "Please enter a valid email address";
    }
    if (name === "contact" && value.length > 0 && !/^\d{10}$/.test(value)) {
      error = "Contact must be exactly 10 digits";
    }
    setErrors(prev => ({ ...prev, [name]: error }));
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({ ...prev, [name]: type === 'checkbox' ? checked : value }));
    validateField(name, value);
    setSubmitMessage(''); 
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!formData.name || !formData.email || !formData.contact) {
      setSubmitMessage("All fields are mandatory");
      return;
    }

    if (Object.values(errors).some(err => err !== "")) {
      setSubmitMessage("Please fix the errors before submitting");
      return;
    }

    setSubmitMessage("Successfully Submitted");
    setFormData({ name: '', email: '', contact: '', newsletter: false });
    
    // Clear message after 3 seconds
    setTimeout(() => setSubmitMessage(''), 3000);
  };
     
  return (

    
    /* min-h-screen ensures it fills the viewport height */
    <div className="min-h-screen flex items-center justify-center p-6 bg-gray-50">
      {/* w-full and max-w-2xl make the form larger and responsive */}
      <div className="w-full max-w-4xl p-10 md:p-16 border border-black rounded-[2rem]  bg-white">
        <h2 className="text-4xl font-extrabold  ">Contact <span class="text-blue" >Us</span></h2>
        <p class="mb-10">Let's get in touch!</p>
        <form className="space-y-8" onSubmit={handleSubmit}>
          <div>
            <label className="block text-lg font-semibold mb-2">Name</label>
            <input name="name" value={formData.name} onChange={handleChange} className="w-full border-b-2 focus:border-blue-600 outline-none py-3 text-lg" placeholder="Enter your name" />
            {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name}</p>}
          </div>

          <div>
            <label className="block text-lg font-semibold mb-2">Email</label>
            <input name="email" value={formData.email} onChange={handleChange} className="w-full border-b-2 focus:border-blue-600 outline-none py-3 text-lg" placeholder="yourname@example.com" />
            {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email}</p>}
          </div>

          <div>
            <label className="block text-lg font-semibold mb-2">Contact</label>
            <input name="contact" value={formData.contact} onChange={handleChange} maxLength={10} className="w-full border-b-2 focus:border-blue-600 outline-none py-3 text-lg" placeholder="10-digit number" />
            {errors.contact && <p className="text-red-500 text-sm mt-1">{errors.contact}</p>}
          </div>

          <div className="flex items-center gap-3">
            <input type="checkbox" name="newsletter" checked={formData.newsletter} onChange={handleChange} className="w-5 h-5 cursor-pointer" />
            <label className="text-lg">I would like to receive the newsletter</label>
          </div>

          {submitMessage && (
            <p className={`text-center font-bold text-lg ${submitMessage === "Successfully Submitted" ? "text-green-600" : "text-red-600"}`}>
              {submitMessage}
            </p>
          )}

          <button type="submit" className="w-full bg-blue-600 text-white py-4 rounded-2xl text-lg font-bold hover:bg-blue-700 transition-all transform hover:scale-[1.02]">
            Submit
          </button>
        </form>
      </div>
    </div>
  );
}