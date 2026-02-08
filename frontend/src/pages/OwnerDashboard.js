import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import OwnerSidebar from '../components/OwnerSidebar';

const OwnerDashboard = ({ user, onLogout }) => {
  const navigate = useNavigate();
  const [stats, setStats] = useState({
    totalProducts: 0,
    pendingOrders: 0,
    todayRevenue: 0,
    lowStockAlerts: 0,
  });

  useEffect(() => {
    // Calculate stats from localStorage
    const products = JSON.parse(localStorage.getItem('products') || '[]');
    const orders = JSON.parse(localStorage.getItem('orders') || '[]');

    const pendingOrders = orders.filter(o => o.status === 'Pending').length;
    const lowStockProducts = products.filter(p => p.stock < 10).length;

    // Calculate today's revenue
    const today = new Date().toDateString();
    const todayOrders = orders.filter(o => new Date(o.date).toDateString() === today);
    const todayRevenue = todayOrders.reduce((sum, o) => sum + o.total, 0);

    setStats({
      totalProducts: products.length || 2,
      pendingOrders: pendingOrders,
      todayRevenue: todayRevenue,
      lowStockAlerts: lowStockProducts,
    });
  }, []);

  const statCards = [
    {
      title: 'Total Products',
      value: stats.totalProducts,
      icon: '🧁',
      color: 'from-blue-400 to-blue-600',
    },
    {
      title: 'Pending Orders',
      value: stats.pendingOrders,
      icon: '📦',
      color: 'from-yellow-400 to-yellow-600',
    },
    {
      title: "Today's Revenue",
      value: `$${stats.todayRevenue.toFixed(2)}`,
      icon: '💰',
      color: 'from-green-400 to-green-600',
    },
    {
      title: 'Low Stock Alerts',
      value: stats.lowStockAlerts,
      icon: '⚠️',
      color: 'from-red-400 to-red-600',
    },
  ];

  return (
    <div className="flex min-h-screen bg-cream">
      <OwnerSidebar onLogout={onLogout} />

      <main className="ml-64 flex-1 p-8">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-4xl font-heading font-bold text-dark-roast mb-2">
              Dashboard
            </h1>
            <p className="text-caramel text-lg">
              Welcome back, {user.name}! Here's your business overview.
            </p>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {statCards.map((card, index) => (
              <div
                key={index}
                className={`bg-gradient-to-br ${card.color} rounded-xl shadow-lg p-6 text-white card-hover`}
              >
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-medium opacity-90">{card.title}</h3>
                  <span className="text-4xl">{card.icon}</span>
                </div>
                <p className="text-4xl font-bold">{card.value}</p>
              </div>
            ))}
          </div>

          {/* Quick Actions */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white rounded-xl shadow-lg p-8">
              <h2 className="text-2xl font-heading font-bold text-dark-roast mb-4">
                Quick Actions
              </h2>
              <div className="space-y-3">
                <button
                  onClick={() => navigate('/owner/products')}
                  className="w-full bg-chocolate text-white px-6 py-3 rounded-lg font-semibold btn-hover flex items-center justify-between"
                >
                  <span className="flex items-center gap-2">
                    <span>🧁</span> Manage Products
                  </span>
                  <span>→</span>
                </button>
                <button
                  onClick={() => navigate('/owner/orders')}
                  className="w-full bg-caramel text-white px-6 py-3 rounded-lg font-semibold btn-hover flex items-center justify-between"
                >
                  <span className="flex items-center gap-2">
                    <span>📦</span> View Orders
                  </span>
                  <span>→</span>
                </button>
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-lg p-8">
              <h2 className="text-2xl font-heading font-bold text-dark-roast mb-4">
                Recent Activity
              </h2>
              <div className="space-y-3 text-caramel">
                <div className="flex items-center gap-3">
                  <span className="text-2xl">✓</span>
                  <span>System operational</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-2xl">📊</span>
                  <span>All metrics up to date</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-2xl">🔔</span>
                  <span>No pending notifications</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default OwnerDashboard;
