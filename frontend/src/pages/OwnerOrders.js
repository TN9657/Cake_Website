import React, { useState, useEffect } from 'react';
import OwnerSidebar from '../components/OwnerSidebar';

const OwnerOrders = ({ user, onLogout, showToast }) => {
  const [orders, setOrders] = useState([]);
  const [expandedOrder, setExpandedOrder] = useState(null);

  useEffect(() => {
    loadOrders();
  }, []);

  const loadOrders = () => {
    const savedOrders = JSON.parse(localStorage.getItem('orders') || '[]');
    setOrders(savedOrders);
  };

  const updateOrderStatus = (orderId, newStatus) => {
    const updatedOrders = orders.map(order =>
      order.id === orderId ? { ...order, status: newStatus } : order
    );
    setOrders(updatedOrders);
    localStorage.setItem('orders', JSON.stringify(updatedOrders));
    showToast(`Order status updated to ${newStatus}`, 'success');
  };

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
      month: 'numeric',
      day: 'numeric',
      year: 'numeric',
    });
  };

  return (
    <div className="flex min-h-screen bg-cream">
      <OwnerSidebar onLogout={onLogout} />

      <main className="ml-64 flex-1 p-8">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-4xl font-heading font-bold text-dark-roast mb-2">
              Orders
            </h1>
            <p className="text-caramel text-lg">
              Manage customer orders and update their status
            </p>
          </div>

          {/* Orders Table */}
          <div className="bg-white rounded-xl shadow-lg overflow-hidden">
            {orders.length === 0 ? (
              <div className="text-center py-12 text-caramel">
                No orders yet
              </div>
            ) : (
              <table className="w-full">
                <thead className="bg-caramel text-white">
                  <tr>
                    <th className="px-6 py-4 text-left">Order ID</th>
                    <th className="px-6 py-4 text-left">Customer</th>
                    <th className="px-6 py-4 text-left">Items</th>
                    <th className="px-6 py-4 text-left">Amount</th>
                    <th className="px-6 py-4 text-left">Status</th>
                    <th className="px-6 py-4 text-left">Date</th>
                  </tr>
                </thead>
                <tbody>
                  {orders.map((order, index) => (
                    <React.Fragment key={order.id}>
                      <tr
                        className={`border-b border-latte cursor-pointer hover:bg-cream ${
                          index % 2 === 0 ? 'bg-white' : 'bg-cream'
                        }`}
                        onClick={() => toggleOrder(order.id)}
                      >
                        <td className="px-6 py-4 font-bold text-dark-roast">
                          #{order.id}
                        </td>
                        <td className="px-6 py-4">
                          <div>
                            <p className="font-semibold text-dark-roast">
                              {order.customerName}
                            </p>
                            <p className="text-sm text-caramel">
                              {order.customerEmail}
                            </p>
                          </div>
                        </td>
                        <td className="px-6 py-4 text-caramel">
                          {order.items.length} items
                        </td>
                        <td className="px-6 py-4 font-bold text-chocolate">
                          ${order.total.toFixed(2)}
                        </td>
                        <td className="px-6 py-4">
                          <div className="relative inline-block">
                            <select
                              value={order.status}
                              onChange={(e) => {
                                e.stopPropagation();
                                updateOrderStatus(order.id, e.target.value);
                              }}
                              onClick={(e) => e.stopPropagation()}
                              className={`px-4 py-2 rounded-full font-medium cursor-pointer border-none focus:outline-none ${getStatusColor(order.status)}`}
                            >
                              <option value="Pending">Pending</option>
                              <option value="In Progress">In Progress</option>
                              <option value="Completed">Completed</option>
                              <option value="Cancelled">Cancelled</option>
                            </select>
                          </div>
                        </td>
                        <td className="px-6 py-4 text-caramel">
                          {formatDate(order.date)}
                        </td>
                      </tr>

                      {/* Expanded Order Details */}
                      {expandedOrder === order.id && (
                        <tr>
                          <td colSpan="6" className="px-6 py-6 bg-latte">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                              {/* Order Items */}
                              <div>
                                <h3 className="font-heading font-semibold text-dark-roast mb-3">
                                  Order Items
                                </h3>
                                <div className="space-y-2">
                                  {order.items.map((item, idx) => (
                                    <div
                                      key={idx}
                                      className="flex items-center gap-3 bg-white p-3 rounded-lg"
                                    >
                                      <div className="w-12 h-12 bg-gradient-to-br from-latte to-cream rounded flex items-center justify-center overflow-hidden">
                                        {item.image && item.image.startsWith('data:image') ? (
                                          <img src={item.image} alt={item.name} className="w-full h-full object-cover rounded" />
                                        ) : (
                                          <span className="text-2xl">{item.image || '🧁'}</span>
                                        )}
                                      </div>
                                      <div className="flex-1">
                                        <p className="font-semibold text-dark-roast">
                                          {item.name}
                                        </p>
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
                              </div>

                              {/* Delivery Info */}
                              <div>
                                <h3 className="font-heading font-semibold text-dark-roast mb-3">
                                  Delivery Information
                                </h3>
                                <div className="bg-white p-4 rounded-lg space-y-2">
                                  <div>
                                    <p className="text-sm text-caramel">Address:</p>
                                    <p className="text-dark-roast">
                                      {order.deliveryAddress}
                                    </p>
                                  </div>
                                  {order.notes && (
                                    <div>
                                      <p className="text-sm text-caramel">Notes:</p>
                                      <p className="text-dark-roast">{order.notes}</p>
                                    </div>
                                  )}
                                </div>
                              </div>
                            </div>
                          </td>
                        </tr>
                      )}
                    </React.Fragment>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        </div>
      </main>
    </div>
  );
};

export default OwnerOrders;
