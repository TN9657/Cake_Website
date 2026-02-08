import React from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const Cart = ({ user, cart, updateCartItem, removeFromCart, onLogout }) => {
  const navigate = useNavigate();

  const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const delivery = 0; // Free delivery
  const total = subtotal + delivery;

  const incrementQuantity = (item) => {
    updateCartItem(item.id, item.quantity + 1);
  };

  const decrementQuantity = (item) => {
    if (item.quantity > 1) {
      updateCartItem(item.id, item.quantity - 1);
    }
  };

  return (
    <div className="min-h-screen bg-cream">
      <Navbar user={user} cart={cart} onLogout={onLogout} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <button
          onClick={() => navigate('/products')}
          className="text-caramel hover:text-chocolate transition-colors mb-6 flex items-center gap-2"
        >
          ← Continue Shopping
        </button>

        <h1 className="text-4xl font-heading font-bold text-dark-roast mb-8">
          Shopping Cart
        </h1>

        {cart.length === 0 ? (
          <div className="bg-white rounded-2xl shadow-lg p-12 text-center">
            <div className="text-8xl mb-4">🛒</div>
            <h2 className="text-2xl font-heading font-semibold text-dark-roast mb-4">
              Your cart is empty
            </h2>
            <p className="text-caramel mb-6">
              Add some delicious pastries to get started!
            </p>
            <button
              onClick={() => navigate('/products')}
              className="bg-chocolate text-white px-8 py-3 rounded-lg font-semibold btn-hover"
            >
              Browse Products
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Cart Items */}
            <div className="lg:col-span-2 space-y-4">
              {cart.map(item => (
                <div
                  key={item.id}
                  className="bg-white rounded-xl shadow-md p-6 flex flex-col sm:flex-row gap-6"
                >
                  {/* Product Image */}
                  <div className="bg-gradient-to-br from-latte to-cream rounded-lg w-32 h-32 flex items-center justify-center flex-shrink-0 overflow-hidden">
                    {item.image && item.image.startsWith('data:image') ? (
                      <img src={item.image} alt={item.name} className="w-full h-full object-cover rounded-lg" />
                    ) : (
                      <span className="text-6xl">{item.image || '🧁'}</span>
                    )}
                  </div>

                  {/* Product Info */}
                  <div className="flex-1">
                    <h3 className="text-xl font-heading font-semibold text-dark-roast mb-1">
                      {item.name}
                    </h3>
                    <p className="text-caramel mb-3">${item.price.toFixed(2)} each</p>

                    {/* Quantity Controls */}
                    <div className="flex items-center gap-3">
                      <button
                        onClick={() => decrementQuantity(item)}
                        className="w-8 h-8 bg-latte rounded font-bold hover:bg-caramel hover:text-white transition-colors"
                      >
                        −
                      </button>
                      <span className="font-semibold text-dark-roast w-8 text-center">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => incrementQuantity(item)}
                        className="w-8 h-8 bg-latte rounded font-bold hover:bg-caramel hover:text-white transition-colors"
                      >
                        +
                      </button>
                    </div>
                  </div>

                  {/* Price & Remove */}
                  <div className="flex flex-col items-end justify-between">
                    <p className="text-2xl font-bold text-chocolate">
                      ${(item.price * item.quantity).toFixed(2)}
                    </p>
                    <button
                      onClick={() => removeFromCart(item.id)}
                      className="text-red-600 hover:text-red-700 transition-colors flex items-center gap-1"
                    >
                      <span>🗑️</span> Remove
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Order Summary */}
            <div className="lg:col-span-1">
              <div className="bg-white rounded-xl shadow-lg p-6 sticky top-24">
                <h2 className="text-2xl font-heading font-bold text-dark-roast mb-6">
                  Order Summary
                </h2>

                <div className="space-y-3 mb-6">
                  <div className="flex justify-between text-caramel">
                    <span>Subtotal</span>
                    <span className="font-semibold">${subtotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-caramel">
                    <span>Delivery</span>
                    <span className="font-semibold text-green-600">Free</span>
                  </div>
                  <div className="border-t border-latte pt-3 flex justify-between text-dark-roast text-xl font-bold">
                    <span>Total</span>
                    <span>${total.toFixed(2)}</span>
                  </div>
                </div>

                <button
                  onClick={() => navigate('/checkout')}
                  className="w-full bg-chocolate text-white py-3 rounded-lg font-semibold btn-hover"
                >
                  Proceed to Checkout
                </button>
              </div>
            </div>
          </div>
        )}
      </div>

      <Footer />
    </div>
  );
};

export default Cart;
