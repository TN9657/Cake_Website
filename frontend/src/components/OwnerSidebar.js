import React from 'react';
import { Link, useLocation } from 'react-router-dom';

const OwnerSidebar = ({ onLogout }) => {
  const location = useLocation();

  const menuItems = [
    { path: '/owner/dashboard', icon: '📊', label: 'Dashboard' },
    { path: '/owner/products', icon: '🧁', label: 'Products' },
    { path: '/owner/orders', icon: '📦', label: 'Orders' },
  ];

  return (
    <aside className="bg-dark-roast text-cream w-64 min-h-screen fixed left-0 top-0 flex flex-col">
      {/* Logo */}
      <div className="p-6 border-b border-caramel">
        <div className="flex items-center gap-3">
          <span className="text-4xl">🧁</span>
          <span className="text-xl font-heading font-bold">Owner Portal</span>
        </div>
      </div>

      {/* Menu Items */}
      <nav className="flex-1 p-4">
        <ul className="space-y-2">
          {menuItems.map((item) => (
            <li key={item.path}>
              <Link
                to={item.path}
                className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                  location.pathname === item.path
                    ? 'bg-chocolate text-white'
                    : 'text-latte hover:bg-caramel hover:text-white'
                }`}
              >
                <span className="text-2xl">{item.icon}</span>
                <span className="font-medium">{item.label}</span>
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      {/* Sign Out */}
      <div className="p-4 border-t border-caramel">
        <button
          onClick={onLogout}
          className="flex items-center gap-3 px-4 py-3 rounded-lg w-full text-latte hover:bg-red-600 hover:text-white transition-colors"
        >
          <span className="text-2xl">🚪</span>
          <span className="font-medium">Sign Out</span>
        </button>
      </div>
    </aside>
  );
};

export default OwnerSidebar;
