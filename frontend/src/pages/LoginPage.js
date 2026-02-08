import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const LoginPage = ({ onLogin, showToast }) => {
  const navigate = useNavigate();
  const [isLogin, setIsLogin] = useState(true);
  const [accountType, setAccountType] = useState('customer');
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    password: '',
  });

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!isLogin && !formData.fullName) {
      showToast('Please enter your full name', 'error');
      return;
    }

    if (!formData.email || !formData.password) {
      showToast('Please fill in all fields', 'error');
      return;
    }

    // Mock login/signup logic (replace with actual API call)
    try {
      const userData = {
        id: Date.now(),
        name: formData.fullName || formData.email.split('@')[0],
        email: formData.email,
        role: accountType,
        token: 'mock-jwt-token-' + Date.now(),
      };

      onLogin(userData);

      if (accountType === 'owner') {
        navigate('/owner/dashboard');
      } else {
        navigate('/products');
      }
    } catch (error) {
      showToast('Authentication failed. Please try again.', 'error');
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-cream via-latte to-caramel flex items-center justify-center p-4">
      <div className="max-w-md w-full">
        <div className="text-center mb-8">
          <div className="inline-block text-6xl mb-4">🥐</div>
          <h1 className="text-3xl font-heading font-bold text-dark-roast mb-2">
            Welcome to Sweet Delights
          </h1>
          <p className="text-caramel">
            Sign in to order or manage your pastry shop
          </p>
        </div>

        <div className="bg-white rounded-2xl shadow-xl p-8">
          {/* Login/Signup Toggle */}
          <div className="flex rounded-lg bg-latte p-1 mb-6">
            <button
              className={`flex-1 py-2 px-4 rounded-lg font-medium transition-all ${
                isLogin ? 'bg-chocolate text-white' : 'text-caramel'
              }`}
              onClick={() => setIsLogin(true)}
            >
              Login
            </button>
            <button
              className={`flex-1 py-2 px-4 rounded-lg font-medium transition-all ${
                !isLogin ? 'bg-chocolate text-white' : 'text-caramel'
              }`}
              onClick={() => setIsLogin(false)}
            >
              Sign Up
            </button>
          </div>

          <form onSubmit={handleSubmit}>
            {/* Account Type */}
            <div className="mb-6">
              <label className="block text-dark-roast font-medium mb-3">
                Account Type
              </label>
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  className={`py-3 px-4 rounded-lg border-2 font-medium transition-all flex items-center justify-center gap-2 ${
                    accountType === 'customer'
                      ? 'bg-dark-roast text-white border-dark-roast'
                      : 'border-latte text-caramel hover:border-caramel'
                  }`}
                  onClick={() => setAccountType('customer')}
                >
                  <span>👤</span> Customer
                </button>
                <button
                  type="button"
                  className={`py-3 px-4 rounded-lg border-2 font-medium transition-all flex items-center justify-center gap-2 ${
                    accountType === 'owner'
                      ? 'bg-dark-roast text-white border-dark-roast'
                      : 'border-latte text-caramel hover:border-caramel'
                  }`}
                  onClick={() => setAccountType('owner')}
                >
                  <span>🏪</span> Owner
                </button>
              </div>
            </div>

            {/* Full Name (Signup only) */}
            {!isLogin && (
              <div className="mb-4">
                <label className="block text-dark-roast font-medium mb-2">
                  Full Name
                </label>
                <div className="relative">
                  <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-caramel">
                    👤
                  </span>
                  <input
                    type="text"
                    name="fullName"
                    value={formData.fullName}
                    onChange={handleChange}
                    placeholder="John Doe"
                    className="w-full pl-10 pr-4 py-3 border-2 border-latte rounded-lg focus:border-caramel focus:outline-none transition-colors"
                  />
                </div>
              </div>
            )}

            {/* Email */}
            <div className="mb-4">
              <label className="block text-dark-roast font-medium mb-2">
                Email
              </label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-caramel">
                  ✉️
                </span>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="you@example.com"
                  className="w-full pl-10 pr-4 py-3 border-2 border-latte rounded-lg focus:border-caramel focus:outline-none transition-colors"
                  required
                />
              </div>
            </div>

            {/* Password */}
            <div className="mb-6">
              <label className="block text-dark-roast font-medium mb-2">
                Password
              </label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-caramel">
                  🔒
                </span>
                <input
                  type="password"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="••••••••"
                  className="w-full pl-10 pr-4 py-3 border-2 border-latte rounded-lg focus:border-caramel focus:outline-none transition-colors"
                  required
                />
              </div>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="w-full bg-chocolate text-white py-3 rounded-lg font-semibold btn-hover"
            >
              {isLogin ? 'Login' : 'Create Account'}
            </button>
          </form>

          <div className="mt-6 text-center">
            <button
              onClick={() => navigate('/')}
              className="text-caramel hover:text-chocolate transition-colors"
            >
              ← Back to Home
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
