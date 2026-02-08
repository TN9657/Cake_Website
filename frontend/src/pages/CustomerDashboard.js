import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const CustomerDashboard = ({ user, cart, onLogout }) => {
  const navigate = useNavigate();
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedKeywords, setSelectedKeywords] = useState([]);

  const categories = ['All', 'Cakes', 'Pastries', 'Cookies', 'Rolls', 'Drinks'];
  const keywords = ['Chocolate', 'Sweet', 'Crunchy', 'Soft', 'Fresh', 'Premium'];

  useEffect(() => {
    // Load products from localStorage (same as OwnerProducts)
    const loadProducts = () => {
      const savedProducts = localStorage.getItem('products');
      
      if (savedProducts) {
        setProducts(JSON.parse(savedProducts));
      } else {
        // Mock products data as fallback
        const mockProducts = [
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
        setProducts(mockProducts);
        localStorage.setItem('products', JSON.stringify(mockProducts));
      }
    };

    // Load products initially
    loadProducts();

    // Reload products when window gains focus (e.g., switching back from owner page)
    const handleFocus = () => {
      loadProducts();
    };

    window.addEventListener('focus', handleFocus);

    return () => {
      window.removeEventListener('focus', handleFocus);
    };
  }, []);

  // Listen for product updates from owner dashboard
  useEffect(() => {
    const handleProductsUpdated = (event) => {
      if (event.detail && event.detail.products) {
        setProducts(event.detail.products);
      }
    };

    window.addEventListener('productsUpdated', handleProductsUpdated);

    return () => {
      window.removeEventListener('productsUpdated', handleProductsUpdated);
    };
  }, []);

  useEffect(() => {
    let filtered = products;

    // Filter by category
    if (selectedCategory !== 'All') {
      filtered = filtered.filter(p => p.category === selectedCategory);
    }

    // Filter by search query
    if (searchQuery) {
      filtered = filtered.filter(p =>
        p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.keywords.some(k => k.toLowerCase().includes(searchQuery.toLowerCase()))
      );
    }

    // Filter by keywords
    if (selectedKeywords.length > 0) {
      filtered = filtered.filter(p =>
        selectedKeywords.some(kw =>
          p.keywords.some(pk => pk.toLowerCase().includes(kw.toLowerCase()))
        )
      );
    }

    setFilteredProducts(filtered);
  }, [selectedCategory, searchQuery, selectedKeywords, products]);

  const toggleKeyword = (keyword) => {
    setSelectedKeywords(prev =>
      prev.includes(keyword)
        ? prev.filter(k => k !== keyword)
        : [...prev, keyword]
    );
  };

  return (
    <div className="min-h-screen bg-cream">
      <Navbar user={user} cart={cart} onLogout={onLogout} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-heading font-bold text-dark-roast mb-2">
            Browse Pastries
          </h1>
          <p className="text-caramel text-lg">
            Discover our delicious collection of handcrafted treats
          </p>
        </div>

        {/* Search Bar */}
        <div className="mb-6">
          <div className="relative">
            <span className="absolute left-4 top-1/2 transform -translate-y-1/2 text-2xl">
              🔍
            </span>
            <input
              type="text"
              placeholder="Search by name or keywords..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-4 bg-white border-2 border-latte rounded-xl focus:border-caramel focus:outline-none text-lg"
            />
          </div>
        </div>

        {/* Category Filter */}
        <div className="mb-6 flex flex-wrap gap-3">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-6 py-2 rounded-full font-medium transition-all ${
                selectedCategory === cat
                  ? 'bg-chocolate text-white'
                  : 'bg-white text-caramel hover:bg-latte'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Keyword Filter */}
        <div className="mb-8">
          <p className="text-sm text-caramel mb-2">Filter by keywords:</p>
          <div className="flex flex-wrap gap-2">
            {keywords.map(keyword => (
              <button
                key={keyword}
                onClick={() => toggleKeyword(keyword)}
                className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all ${
                  selectedKeywords.includes(keyword)
                    ? 'bg-dark-roast text-white'
                    : 'bg-white text-caramel hover:bg-latte border border-latte'
                }`}
              >
                {keyword} {selectedKeywords.includes(keyword) && '✕'}
              </button>
            ))}
          </div>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredProducts.map(product => (
            <div
              key={product.id}
              onClick={() => navigate(`/product/${product.id}`)}
              className="bg-white rounded-xl overflow-hidden shadow-md card-hover cursor-pointer"
            >
              <div className="image-zoom bg-gradient-to-br from-latte to-cream h-48 flex items-center justify-center overflow-hidden">
                {product.image && product.image.startsWith('data:image') ? (
                  <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
                ) : (
                  <span className="text-8xl">{product.image || '🧁'}</span>
                )}
              </div>
              <div className="p-5">
                <span className="inline-block px-3 py-1 bg-caramel bg-opacity-20 text-caramel text-xs font-medium rounded-full mb-2">
                  {product.category}
                </span>
                <h3 className="text-xl font-heading font-semibold text-dark-roast mb-2">
                  {product.name}
                </h3>
                <p className="text-2xl font-bold text-chocolate mb-3">
                  ${product.price.toFixed(2)}
                </p>
                <div className="flex flex-wrap gap-1 mb-3">
                  {product.keywords.slice(0, 3).map((kw, idx) => (
                    <span
                      key={idx}
                      className="px-2 py-1 bg-cream text-caramel text-xs rounded"
                    >
                      {kw}
                    </span>
                  ))}
                </div>
                <p className="text-sm text-green-600 mb-3">
                  {product.stock} available
                </p>
                <button className="w-full bg-chocolate text-white py-2 rounded-lg font-medium btn-hover flex items-center justify-center gap-2">
                  <span>🛒</span> Add to Cart
                </button>
              </div>
            </div>
          ))}
        </div>

        {filteredProducts.length === 0 && (
          <div className="text-center py-16">
            <p className="text-2xl text-caramel">No products found</p>
          </div>
        )}
      </div>

      <Footer />
    </div>
  );
};

export default CustomerDashboard;
