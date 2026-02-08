import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

const Navbar = ({ user, cart = [], onLogout, isOwner = false }) => {
  const navigate = useNavigate();

  const handleLogout = () => {
    onLogout();
    navigate('/');
  };

  const cartCount = cart.reduce((total, item) => total + item.quantity, 0);

  return (
    <nav className="bg-dark-roast shadow-lg sticky top-0 z-40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to={isOwner ? "/owner/dashboard" : "/"} className="flex items-center gap-2">
            <span className="text-3xl">🧁</span>
            <span className="text-cream text-xl font-heading font-bold">
              {isOwner ? "Owner Portal" : "Sweet Delights"}
            </span>
          </Link>

          {/* Navigation Links */}
          <div className="flex items-center gap-6">
            {!user && (
              <>
                <Link 
                  to="/#categories" 
                  className="text-cream hover:text-latte transition-colors"
                >
                  Browse Pastries
                </Link>
                <Link 
                  to="/login" 
                  className="bg-chocolate text-cream px-6 py-2 rounded-lg btn-hover font-medium"
                >
                  Login / Sign Up
                </Link>
              </>
            )}

            {user && !isOwner && (
              <>
                <Link 
                  to="/products" 
                  className="text-cream hover:text-latte transition-colors"
                >
                  Browse Pastries
                </Link>
                <Link 
                  to="/my-orders" 
                  className="text-cream hover:text-latte transition-colors"
                >
                  My Orders
                </Link>
                <Link 
                  to="/cart" 
                  className="relative text-cream hover:text-latte transition-colors"
                >
                  <span className="text-2xl">🛒</span>
                  {cartCount > 0 && (
                    <span className="absolute -top-2 -right-2 bg-red-600 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">
                      {cartCount}
                    </span>
                  )}
                </Link>
                <button 
                  onClick={handleLogout}
                  className="text-cream hover:text-latte transition-colors flex items-center gap-1"
                >
                  <span>🚪</span> Sign Out
                </button>
              </>
            )}

            {isOwner && (
              <button 
                onClick={handleLogout}
                className="text-cream hover:text-latte transition-colors flex items-center gap-1"
              >
                <span>🚪</span> Sign Out
              </button>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
