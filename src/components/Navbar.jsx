import React, { useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { ShoppingCart, Menu, X, Mail } from "lucide-react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isLoginOpen, setIsLoginOpen] = useState(false);
  const [isContactOpen, setIsContactOpen] = useState(false);
  const navigate = useNavigate();

  return (
    <nav className="w-full bg-white shadow-md sticky top-0 z-50">
      <div className="flex items-center justify-between px-6 py-4 bg-[gray]/10">
        <img src="../src/assets/images/logo.png" alt="Logo" className="h-10" />

        {/* Desktop Links */}
        <ul className="hidden md:flex gap-20 text-2xl font-medium">
          <li><NavLink to="/">Home</NavLink></li>
          <li><NavLink to="/categories">Categories</NavLink></li>
          <li><NavLink to="/about">About Us</NavLink></li>
          <li><NavLink to="/contact">Contact</NavLink></li>
        </ul>

        {/* Mobile Hamburger Button */}
        <div className="md:hidden">
          <button onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>

        {/* Desktop Actions */}
        <div className="hidden md:flex items-center gap-4">
          <ShoppingCart className="cursor-pointer" onClick={() => navigate('/cart')} />
          <Mail className="cursor-pointer" onClick={() => setIsContactOpen(true)} />
          <button onClick={() => setIsLoginOpen(true)} className="bg-black text-white px-6 py-2 rounded-lg">Login</button>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {isOpen && (
        <div className="md:hidden flex flex-col items-center gap-4 py-6 bg-white border-t">
          <NavLink to="/" onClick={() => setIsOpen(false)}>Home</NavLink>
          <NavLink to="/categories" onClick={() => setIsOpen(false)}>Categories</NavLink>
          <NavLink to="/about" onClick={() => setIsOpen(false)}>About Us</NavLink>
          <NavLink to="/contact" onClick={() => setIsOpen(false)}>Contact</NavLink>
          <div className="flex gap-10">
            <ShoppingCart onClick={() => { navigate('/cart'); setIsOpen(false); }} />
            <Mail onClick={() => { setIsContactOpen(true); setIsOpen(false); }} />
          </div>
        </div>
      )}

      {/* --- MODALS  --- */}
      {isLoginOpen && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white p-8 rounded-xl w-96">
            <h2 className="text-xl font-bold mb-4">Login</h2>
            <button onClick={() => setIsLoginOpen(false)} className="mt-4 text-red-500">Close</button>
          </div>
        </div>
      )}

      {isContactOpen && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white p-8 rounded-xl w-96">
            <h2 className="text-xl font-bold mb-4">Contact Us</h2>
            <button onClick={() => setIsContactOpen(false)} className="mt-4 text-red-500">Close</button>
          </div>
        </div>
      )}
    </nav>
  );
}