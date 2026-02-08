import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const ProductDetail = ({ user, cart, addToCart, onLogout }) => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    // Load products from localStorage
    const savedProducts = localStorage.getItem('products');
    let allProducts = [];

    if (savedProducts) {
      allProducts = JSON.parse(savedProducts);
    } else {
      // Mock product data as fallback
      allProducts = [
        {
          id: 1,
          name: 'Chocolate Cake',
          price: 1420.00,
          category: 'Cakes',
          image: '🍰',
          description: 'Made with Ice-cream and chocolate',
          keywords: ['Chocolate Cake', 'Cake', 'Testy and sweet'],
          stock: 22,
        },
        {
          id: 2,
          name: 'Donat',
          price: 140.00,
          category: 'Pastries',
          image: '🍩',
          description: 'Sweet glazed donut',
          keywords: ['Donat', 'Sweet', 'Soft'],
          stock: 140,
        },
        {
          id: 3,
          name: 'Chocolate Chip Cookies',
          price: 89.00,
          category: 'Cookies',
          image: '🍪',
          description: 'Crunchy cookies with chocolate chips',
          keywords: ['Cookies', 'Chocolate', 'Crunchy'],
          stock: 200,
        },
        {
          id: 4,
          name: 'Croissant',
          price: 120.00,
          category: 'Rolls',
          image: '🥐',
          description: 'Fresh butter croissant',
          keywords: ['Croissant', 'Fresh', 'Premium'],
          stock: 50,
        },
        {
          id: 5,
          name: 'Espresso',
          price: 65.00,
          category: 'Drinks',
          image: '☕',
          description: 'Strong Italian espresso',
          keywords: ['Coffee', 'Premium', 'Fresh'],
          stock: 100,
        },
        {
          id: 6,
          name: 'Strawberry Cupcake',
          price: 95.00,
          category: 'Pastries',
          image: '🧁',
          description: 'Sweet cupcake with strawberry frosting',
          keywords: ['Cupcake', 'Sweet', 'Soft'],
          stock: 75,
        },
      ];
    }

    const foundProduct = allProducts.find(p => p.id === parseInt(id));
    setProduct(foundProduct);
  }, [id]);

  const handleAddToCart = () => {
    if (product) {
      addToCart(product, quantity);
    }
  };

  const incrementQuantity = () => {
    if (quantity < product.stock) {
      setQuantity(quantity + 1);
    }
  };

  const decrementQuantity = () => {
    if (quantity > 1) {
      setQuantity(quantity - 1);
    }
  };

  if (!product) {
    return (
      <div className="min-h-screen bg-cream flex items-center justify-center">
        <div className="spinner"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-cream">
      <Navbar user={user} cart={cart} onLogout={onLogout} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <button
          onClick={() => navigate('/products')}
          className="text-caramel hover:text-chocolate transition-colors mb-6 flex items-center gap-2"
        >
          ← Back to Products
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 bg-white rounded-2xl shadow-lg overflow-hidden">
          {/* Product Image */}
          <div className="bg-gradient-to-br from-latte to-cream flex items-center justify-center p-12 overflow-hidden">
            <div className="image-zoom w-full h-full flex items-center justify-center">
              {product.image && product.image.startsWith('data:image') ? (
                <img src={product.image} alt={product.name} className="max-w-full max-h-[500px] object-contain rounded-lg" />
              ) : (
                <span className="text-[300px] leading-none block">{product.image || '🧁'}</span>
              )}
            </div>
          </div>

          {/* Product Info */}
          <div className="p-8 lg:p-12 flex flex-col justify-center">
            <span className="inline-block px-4 py-2 bg-caramel bg-opacity-20 text-caramel text-sm font-medium rounded-full mb-4 w-fit">
              🍰 {product.category}
            </span>

            <h1 className="text-4xl font-heading font-bold text-dark-roast mb-4">
              {product.name}
            </h1>

            <p className="text-5xl font-bold text-chocolate mb-6">
              ${product.price.toFixed(2)}
            </p>

            <p className="text-lg text-caramel mb-6 leading-relaxed">
              {product.description}
            </p>

            {/* Keywords */}
            <div className="mb-6">
              <p className="text-sm font-medium text-dark-roast mb-2">Keywords</p>
              <div className="flex flex-wrap gap-2">
                {product.keywords.map((keyword, idx) => (
                  <span
                    key={idx}
                    className="px-3 py-1 bg-cream text-caramel text-sm rounded-full"
                  >
                    {keyword}
                  </span>
                ))}
              </div>
            </div>

            {/* Stock */}
            <div className="mb-6">
              <p className="text-sm font-medium text-dark-roast mb-1">Stock</p>
              <p className="text-lg text-green-600 font-semibold">
                {product.stock} available
              </p>
            </div>

            {/* Quantity Selector */}
            <div className="mb-6">
              <p className="text-sm font-medium text-dark-roast mb-3">Quantity:</p>
              <div className="flex items-center gap-4">
                <button
                  onClick={decrementQuantity}
                  className="w-12 h-12 bg-latte rounded-lg font-bold text-xl hover:bg-caramel hover:text-white transition-colors"
                >
                  −
                </button>
                <span className="text-2xl font-bold text-dark-roast w-12 text-center">
                  {quantity}
                </span>
                <button
                  onClick={incrementQuantity}
                  className="w-12 h-12 bg-latte rounded-lg font-bold text-xl hover:bg-caramel hover:text-white transition-colors"
                >
                  +
                </button>
              </div>
            </div>

            {/* Add to Cart Button */}
            <button
              onClick={handleAddToCart}
              className="w-full bg-chocolate text-white py-4 rounded-xl text-lg font-semibold btn-hover flex items-center justify-center gap-2"
            >
              <span>🛒</span> Add to Cart - ${(product.price * quantity).toFixed(2)}
            </button>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default ProductDetail;
