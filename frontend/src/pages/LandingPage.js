import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const LandingPage = ({ user, cart }) => {
  const navigate = useNavigate();

  const categories = [
    { name: 'Cakes', icon: '🍰', description: 'Classic celebration cakes' },
    { name: 'Pastries', icon: '🧁', description: 'French pastries & more' },
    { name: 'Cookies', icon: '🍪', description: 'Crunchy & soft cookies' },
    { name: 'Rolls', icon: '🥐', description: 'Fresh croissants & rolls' },
    { name: 'Drinks', icon: '☕', description: 'Coffee, tea & beverages' },
  ];

  const features = [
    {
      icon: '🍰',
      title: 'Fresh Daily',
      description: 'Every pastry is baked fresh each morning with premium ingredients.',
    },
    {
      icon: '👨‍🍳',
      title: 'Master Bakers',
      description: 'Our expert pastry chefs bring years of artisanal experience.',
    },
    {
      icon: '🚚',
      title: 'Fast Delivery',
      description: 'Quick and careful delivery to preserve that fresh-baked taste.',
    },
  ];

  return (
    <div className="min-h-screen bg-cream">
      <Navbar user={user} cart={cart} />

      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-chocolate via-caramel to-dark-roast text-white py-20 md:py-32">
        <div className="absolute inset-0 bg-black opacity-10"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="mb-6">
            <span className="text-8xl">🥐</span>
          </div>
          <h1 className="text-4xl md:text-6xl font-heading font-bold mb-6 leading-tight">
            Handcrafted Pastries for<br />Every Sweet Moment
          </h1>
          <p className="text-lg md:text-xl text-cream mb-8 max-w-3xl mx-auto">
            Discover our artisanal collection of cakes, pastries, cookies, and more. 
            Made with love, served with warmth.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={() => navigate(user ? '/products' : '/login')}
              className="bg-cream text-dark-roast px-8 py-4 rounded-lg text-lg font-semibold btn-hover inline-flex items-center justify-center gap-2"
            >
              Browse Pastries <span>→</span>
            </button>
            <Link
              to="/login"
              className="border-2 border-cream text-cream px-8 py-4 rounded-lg text-lg font-semibold btn-hover inline-flex items-center justify-center"
            >
              Login / Sign Up
            </Link>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section id="categories" className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-dark-roast mb-4">
              Explore Our Categories
            </h2>
            <p className="text-caramel text-lg">
              From classic cakes to artisan breads, find your perfect treat in our carefully curated collection.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
            {categories.map((category, index) => (
              <div
                key={index}
                className="bg-cream rounded-xl p-6 text-center card-hover cursor-pointer border-2 border-transparent hover:border-caramel"
                onClick={() => navigate(user ? '/products' : '/login')}
              >
                <div className="text-6xl mb-3">{category.icon}</div>
                <h3 className="text-xl font-heading font-semibold text-dark-roast mb-2">
                  {category.name}
                </h3>
                <p className="text-caramel text-sm">{category.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Section */}
      <section className="py-16 bg-latte">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-dark-roast mb-4">
              Why Choose Sweet Delights?
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div
                key={index}
                className="bg-white rounded-xl p-8 text-center card-hover shadow-md"
              >
                <div className="text-6xl mb-4">{feature.icon}</div>
                <h3 className="text-2xl font-heading font-semibold text-dark-roast mb-3">
                  {feature.title}
                </h3>
                <p className="text-caramel">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonial Section */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-cream rounded-2xl p-8 md:p-12 shadow-lg">
            <div className="flex justify-center mb-4">
              <div className="flex gap-1">
                {[...Array(5)].map((_, i) => (
                  <span key={i} className="text-2xl text-yellow-500">⭐</span>
                ))}
              </div>
            </div>
            <p className="text-xl md:text-2xl text-chocolate italic text-center mb-6">
              "The best pastries I've ever tasted! Every bite is pure bliss. Sweet Delights 
              has become our family's go-to for all celebrations."
            </p>
            <p className="text-center text-dark-roast font-semibold text-lg">
              — Sarah Johnson
            </p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-dark-roast text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-heading font-bold mb-4">
            Ready to Indulge?
          </h2>
          <p className="text-lg text-latte mb-8">
            Order now and experience the magic of freshly baked pastries.
          </p>
          <button
            onClick={() => navigate(user ? '/products' : '/login')}
            className="bg-caramel text-white px-8 py-4 rounded-lg text-lg font-semibold btn-hover inline-flex items-center gap-2"
          >
            Start Shopping <span>→</span>
          </button>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default LandingPage;
