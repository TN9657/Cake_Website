import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import LandingPage from './pages/LandingPage';
import LoginPage from './pages/LoginPage';
import CustomerDashboard from './pages/CustomerDashboard';
import ProductDetail from './pages/ProductDetail';
import Cart from './pages/Cart';
import Checkout from './pages/Checkout';
import MyOrders from './pages/MyOrders';
import OwnerDashboard from './pages/OwnerDashboard';
import OwnerProducts from './pages/OwnerProducts';
import OwnerOrders from './pages/OwnerOrders';
import Toast from './components/Toast';

function App() {
  const [toast, setToast] = useState(null);
  const [user, setUser] = useState(null);
  const [cart, setCart] = useState([]);

  useEffect(() => {
    // Load user from localStorage
    const savedUser = localStorage.getItem('user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }

    // Load cart from localStorage
    const savedCart = localStorage.getItem('cart');
    if (savedCart) {
      setCart(JSON.parse(savedCart));
    }
  }, []);

  const showToast = (message, type = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3000);
  };

  const handleLogin = (userData) => {
    setUser(userData);
    localStorage.setItem('user', JSON.stringify(userData));
    showToast('Login successful!', 'success');
  };

  const handleLogout = () => {
    setUser(null);
    setCart([]);
    localStorage.removeItem('user');
    localStorage.removeItem('cart');
    showToast('Logged out successfully', 'success');
  };

  const addToCart = (product, quantity = 1) => {
    const existingItem = cart.find(item => item.id === product.id);
    let newCart;

    if (existingItem) {
      newCart = cart.map(item =>
        item.id === product.id
          ? { ...item, quantity: item.quantity + quantity }
          : item
      );
    } else {
      newCart = [...cart, { ...product, quantity }];
    }

    setCart(newCart);
    localStorage.setItem('cart', JSON.stringify(newCart));
    showToast(`${product.name} added to cart!`, 'success');
  };

  const updateCartItem = (productId, quantity) => {
    const newCart = cart.map(item =>
      item.id === productId ? { ...item, quantity } : item
    );
    setCart(newCart);
    localStorage.setItem('cart', JSON.stringify(newCart));
  };

  const removeFromCart = (productId) => {
    const newCart = cart.filter(item => item.id !== productId);
    setCart(newCart);
    localStorage.setItem('cart', JSON.stringify(newCart));
    showToast('Item removed from cart', 'success');
  };

  const clearCart = () => {
    setCart([]);
    localStorage.removeItem('cart');
  };

  const PrivateRoute = ({ children, role }) => {
    if (!user) {
      return <Navigate to="/login" />;
    }
    if (role && user.role !== role) {
      return <Navigate to="/" />;
    }
    return children;
  };

  return (
    <Router>
      <div className="App">
        {toast && <Toast message={toast.message} type={toast.type} />}
        
        <Routes>
          <Route path="/" element={<LandingPage user={user} cart={cart} />} />
          <Route 
            path="/login" 
            element={
              user ? 
                <Navigate to={user.role === 'owner' ? '/owner/dashboard' : '/products'} /> 
                : <LoginPage onLogin={handleLogin} showToast={showToast} />
            } 
          />
          
          {/* Customer Routes */}
          <Route 
            path="/products" 
            element={
              <PrivateRoute role="customer">
                <CustomerDashboard user={user} cart={cart} onLogout={handleLogout} />
              </PrivateRoute>
            } 
          />
          <Route 
            path="/product/:id" 
            element={
              <PrivateRoute role="customer">
                <ProductDetail user={user} cart={cart} addToCart={addToCart} onLogout={handleLogout} />
              </PrivateRoute>
            } 
          />
          <Route 
            path="/cart" 
            element={
              <PrivateRoute role="customer">
                <Cart 
                  user={user} 
                  cart={cart} 
                  updateCartItem={updateCartItem}
                  removeFromCart={removeFromCart}
                  onLogout={handleLogout}
                />
              </PrivateRoute>
            } 
          />
          <Route 
            path="/checkout" 
            element={
              <PrivateRoute role="customer">
                <Checkout 
                  user={user} 
                  cart={cart} 
                  clearCart={clearCart}
                  showToast={showToast}
                  onLogout={handleLogout}
                />
              </PrivateRoute>
            } 
          />
          <Route 
            path="/my-orders" 
            element={
              <PrivateRoute role="customer">
                <MyOrders user={user} cart={cart} onLogout={handleLogout} />
              </PrivateRoute>
            } 
          />

          {/* Owner Routes */}
          <Route 
            path="/owner/dashboard" 
            element={
              <PrivateRoute role="owner">
                <OwnerDashboard user={user} onLogout={handleLogout} />
              </PrivateRoute>
            } 
          />
          <Route 
            path="/owner/products" 
            element={
              <PrivateRoute role="owner">
                <OwnerProducts user={user} onLogout={handleLogout} showToast={showToast} />
              </PrivateRoute>
            } 
          />
          <Route 
            path="/owner/orders" 
            element={
              <PrivateRoute role="owner">
                <OwnerOrders user={user} onLogout={handleLogout} showToast={showToast} />
              </PrivateRoute>
            } 
          />

          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
