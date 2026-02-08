import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const Checkout = ({ user, cart, clearCart, showToast, onLogout }) => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    fullName: user?.name || '',
    email: user?.email || '',
    phone: '',
    address: '',
    notes: '',
  });

  const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const delivery = 0;
  const total = subtotal + delivery;

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.fullName || !formData.email || !formData.phone || !formData.address) {
      showToast('Please fill in all required fields', 'error');
      return;
    }

    // Mock order creation (replace with API call)
    const order = {
      id: Date.now().toString(36).toUpperCase(),
      customerId: user.id,
      customerName: formData.fullName,
      customerEmail: formData.email,
      items: cart,
      total: total,
      status: 'Pending',
      deliveryAddress: formData.address,
      notes: formData.notes,
      date: new Date().toISOString(),
    };

    // Save order to localStorage (in real app, send to backend)
    const existingOrders = JSON.parse(localStorage.getItem('orders') || '[]');
    existingOrders.push(order);
    localStorage.setItem('orders', JSON.stringify(existingOrders));

    clearCart();
    showToast('Order placed successfully!', 'success');
    navigate('/my-orders');
  };

  return (
    <div className="min-h-screen bg-cream">
      <Navbar user={user} cart={cart} onLogout={onLogout} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <button
          onClick={() => navigate('/cart')}
          className="text-caramel hover:text-chocolate transition-colors mb-6 flex items-center gap-2"
        >
          ← Back to Cart
        </button>

        <h1 className="text-4xl font-heading font-bold text-dark-roast mb-8">
          Checkout
        </h1>

        <form onSubmit={handleSubmit}>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Delivery Details */}
            <div className="lg:col-span-2">
              <div className="bg-white rounded-xl shadow-lg p-8">
                <h2 className="text-2xl font-heading font-bold text-dark-roast mb-6">
                  Delivery Details
                </h2>

                <div className="space-y-5">
                  {/* Full Name */}
                  <div>
                    <label className="block text-dark-roast font-medium mb-2">
                      Full Name <span className="text-red-600">*</span>
                    </label>
                    <input
                      type="text"
                      name="fullName"
                      value={formData.fullName}
                      onChange={handleChange}
                      placeholder="John Doe"
                      className="w-full px-4 py-3 border-2 border-latte rounded-lg focus:border-caramel focus:outline-none"
                      required
                    />
                  </div>

                  {/* Email */}
                  <div>
                    <label className="block text-dark-roast font-medium mb-2">
                      Email <span className="text-red-600">*</span>
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="sonal1234@gmailcom"
                      className="w-full px-4 py-3 border-2 border-latte rounded-lg focus:border-caramel focus:outline-none"
                      required
                    />
                  </div>

                  {/* Phone */}
                  <div>
                    <label className="block text-dark-roast font-medium mb-2">
                      Phone <span className="text-red-600">*</span>
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="+1 (555) 123-4567"
                      className="w-full px-4 py-3 border-2 border-latte rounded-lg focus:border-caramel focus:outline-none"
                      required
                    />
                  </div>

                  {/* Delivery Address */}
                  <div>
                    <label className="block text-dark-roast font-medium mb-2">
                      Delivery Address <span className="text-red-600">*</span>
                    </label>
                    <textarea
                      name="address"
                      value={formData.address}
                      onChange={handleChange}
                      placeholder="123 Main St, City, Country"
                      rows="3"
                      className="w-full px-4 py-3 border-2 border-latte rounded-lg focus:border-caramel focus:outline-none resize-none"
                      required
                    />
                  </div>

                  {/* Order Notes */}
                  <div>
                    <label className="block text-dark-roast font-medium mb-2">
                      Order Notes
                    </label>
                    <textarea
                      name="notes"
                      value={formData.notes}
                      onChange={handleChange}
                      placeholder="Any special instructions..."
                      rows="3"
                      className="w-full px-4 py-3 border-2 border-latte rounded-lg focus:border-caramel focus:outline-none resize-none"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Order Summary */}
            <div className="lg:col-span-1">
              <div className="bg-white rounded-xl shadow-lg p-6 sticky top-24">
                <h2 className="text-2xl font-heading font-bold text-dark-roast mb-6">
                  Order Summary
                </h2>

                {/* Order Items */}
                <div className="space-y-4 mb-6">
                  {cart.map(item => (
                    <div key={item.id} className="flex gap-3">
                      <div className="bg-gradient-to-br from-latte to-cream rounded w-16 h-16 flex items-center justify-center flex-shrink-0 overflow-hidden">
                        {item.image && item.image.startsWith('data:image') ? (
                          <img src={item.image} alt={item.name} className="w-full h-full object-cover rounded" />
                        ) : (
                          <span className="text-3xl">{item.image || '🧁'}</span>
                        )}
                      </div>
                      <div className="flex-1">
                        <p className="font-semibold text-dark-roast">{item.name}</p>
                        <p className="text-sm text-caramel">
                          Qty: {item.quantity} × ${item.price.toFixed(2)}
                        </p>
                      </div>
                      <p className="font-bold text-chocolate">
                        ${(item.price * item.quantity).toFixed(2)}
                      </p>
                    </div>
                  ))}
                </div>

                {/* Totals */}
                <div className="space-y-3 mb-6 pb-6 border-b border-latte">
                  <div className="flex justify-between text-caramel">
                    <span>Subtotal</span>
                    <span className="font-semibold">${subtotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-caramel">
                    <span>Delivery</span>
                    <span className="font-semibold text-green-600">Free</span>
                  </div>
                </div>

                <div className="flex justify-between text-dark-roast text-xl font-bold mb-6">
                  <span>Total</span>
                  <span>${total.toFixed(2)}</span>
                </div>

                <button
                  type="submit"
                  className="w-full bg-chocolate text-white py-3 rounded-lg font-semibold btn-hover"
                >
                  Place Order - ${total.toFixed(2)}
                </button>
              </div>
            </div>
          </div>
        </form>
      </div>

      <Footer />
    </div>
  );
};

export default Checkout;
