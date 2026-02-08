import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-dark-roast text-cream mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Brand Section */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <span className="text-4xl">🧁</span>
              <span className="text-2xl font-heading font-bold">Sweet Delights</span>
            </div>
            <p className="text-latte">
              Handcrafted pastries made with love and the finest ingredients. 
              Bringing sweetness to your day, one treat at a time.
            </p>
          </div>

          {/* Contact Section */}
          <div>
            <h3 className="text-xl font-heading font-semibold mb-4">Contact Us</h3>
            <div className="space-y-2 text-latte">
              <p className="flex items-center gap-2">
                <span>📍</span> 123 Bakery Street, Sweet City
              </p>
              <p className="flex items-center gap-2">
                <span>📞</span> +1 (555) 123-4567
              </p>
              <p className="flex items-center gap-2">
                <span>✉️</span> hello@sweetdelights.com
              </p>
            </div>
          </div>

          {/* Social Section */}
          <div>
            <h3 className="text-xl font-heading font-semibold mb-4">Follow Us</h3>
            <div className="flex gap-4">
              <a 
                href="#facebook" 
                className="w-10 h-10 bg-chocolate rounded-full flex items-center justify-center hover:bg-caramel transition-colors"
              >
                <span className="text-xl">f</span>
              </a>
              <a 
                href="#instagram" 
                className="w-10 h-10 bg-chocolate rounded-full flex items-center justify-center hover:bg-caramel transition-colors"
              >
                <span className="text-xl">📷</span>
              </a>
              <a 
                href="#twitter" 
                className="w-10 h-10 bg-chocolate rounded-full flex items-center justify-center hover:bg-caramel transition-colors"
              >
                <span className="text-xl">🐦</span>
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-caramel mt-8 pt-8 text-center text-latte">
          <p>© 2026 Sweet Delights. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
