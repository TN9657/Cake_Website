import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const MyOrders = ({ user, cart, onLogout }) => {
  const navigate = useNavigate();
  const [orders, setOrders] = useState([]);
  const [expandedOrder, setExpandedOrder] = useState(null);

  useEffect(() => {
    // Load orders from localStorage (in real app, fetch from backend)
    const allOrders = JSON.parse(localStorage.getItem('orders') || '[]');
    const userOrders = allOrders.filter(order => order.customerId === user.id);
    setOrders(userOrders);
  }, [user.id]);

  const toggleOrder = (orderId) => {
    setExpandedOrder(expandedOrder === orderId ? null : orderId);
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'Pending':
        return 'bg-yellow-100 text-yellow-800';
      case 'In Progress':
        return 'bg-blue-100 text-blue-800';
      case 'Completed':
        return 'bg-green-100 text-green-800';
      case 'Cancelled':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  return (
    <div className="min-h-screen bg-cream">
      <Navbar user={user} cart={cart} onLogout={onLogout} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h1 className="text-4xl font-heading font-bold text-dark-roast mb-8">
          My Orders
        </h1>

        {orders.length === 0 ? (
          <div className="bg-white rounded-2xl shadow-lg p-12 text-center">
            <div className="text-8xl mb-4">📦</div>
            <h2 className="text-2xl font-heading font-semibold text-dark-roast mb-4">
              No orders yet
            </h2>
            <p className="text-caramel mb-6">
              Start shopping and place your first order!
            </p>
            <button
              onClick={() => navigate('/products')}
              className="bg-chocolate text-white px-8 py-3 rounded-lg font-semibold btn-hover"
            >
              Browse Products
            </button>
          </div>
        ) : (
          <div className="space-y-4">
            {orders.map(order => (
              <div
                key={order.id}
                className="bg-white rounded-xl shadow-md overflow-hidden"
              >
                {/* Order Header */}
                <div
                  className="p-6 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 cursor-pointer hover:bg-cream transition-colors"
                  onClick={() => toggleOrder(order.id)}
                >
                  <div className="flex-1">
                    <h3 className="text-xl font-heading font-bold text-dark-roast mb-1">
                      Order #{order.id}
                    </h3>
                    <p className="text-sm text-caramel">
                      {formatDate(order.date)}
                    </p>
                  </div>

                  <div className="flex items-center gap-4">
                    <span className={`px-4 py-2 rounded-full font-medium ${getStatusColor(order.status)}`}>
                      {order.status}
                    </span>
                    <p className="text-2xl font-bold text-chocolate">
                      ${order.total.toFixed(2)}
                    </p>
                    <button className="text-caramel">
                      {expandedOrder === order.id ? '▲' : '▼'}
                    </button>
                  </div>
                </div>

                {/* Order Details (Expandable) */}
                {expandedOrder === order.id && (
                  <div className="p-6 pt-0 border-t border-latte">
                    <h4 className="font-heading font-semibold text-dark-roast mb-4">
                      Order Items
                    </h4>

                    <div className="space-y-3 mb-6">
                      {order.items.map((item, idx) => (
                        <div key={idx} className="flex items-center gap-4 bg-cream p-4 rounded-lg">
                          <div className="bg-white rounded w-16 h-16 flex items-center justify-center">
                            <span className="text-3xl">{item.image}</span>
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

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <h4 className="font-heading font-semibold text-dark-roast mb-2">
                          Delivery Address
                        </h4>
                        <p className="text-caramel">{order.deliveryAddress}</p>
                      </div>

                      {order.notes && (
                        <div>
                          <h4 className="font-heading font-semibold text-dark-roast mb-2">
                            Order Notes
                          </h4>
                          <p className="text-caramel">{order.notes}</p>
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>

      <Footer />
    </div>
  );
};

export default MyOrders;
