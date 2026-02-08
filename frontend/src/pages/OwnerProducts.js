import React, { useState, useEffect } from 'react';
import OwnerSidebar from '../components/OwnerSidebar';

const OwnerProducts = ({ user, onLogout, showToast }) => {
  const [products, setProducts] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    price: '',
    category: 'Cakes',
    description: '',
    keywords: '',
    stock: '',
    image: '',
  });
  const [imagePreview, setImagePreview] = useState('');
  const [imageType, setImageType] = useState('emoji'); // 'emoji' or 'upload'

  const categories = ['Cakes', 'Pastries', 'Cookies', 'Rolls', 'Drinks'];
  const imageEmojis = ['🍰', '🧁', '🍩', '🍪', '🥐', '☕', '🎂', '🥧'];

  useEffect(() => {
    loadProducts();
  }, []);

  const loadProducts = () => {
    // Mock products (in real app, fetch from API)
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
    ];

    const savedProducts = localStorage.getItem('products');
    if (savedProducts) {
      setProducts(JSON.parse(savedProducts));
    } else {
      setProducts(mockProducts);
      localStorage.setItem('products', JSON.stringify(mockProducts));
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      // Check file size (limit to 5MB)
      if (file.size > 5 * 1024 * 1024) {
        showToast('Image size should be less than 5MB', 'error');
        return;
      }

      // Check file type
      if (!file.type.startsWith('image/')) {
        showToast('Please upload an image file', 'error');
        return;
      }

      const reader = new FileReader();
      reader.onloadend = () => {
        const base64String = reader.result;
        setFormData({ ...formData, image: base64String });
        setImagePreview(base64String);
        setImageType('upload');
      };
      reader.readAsDataURL(file);
    }
  };

  const selectEmoji = (emoji) => {
    setFormData({ ...formData, image: emoji });
    setImageType('emoji');
    setImagePreview('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.name || !formData.price || !formData.stock) {
      showToast('Please fill in all required fields', 'error');
      return;
    }

    const keywordsArray = formData.keywords
      .split(',')
      .map(k => k.trim())
      .filter(k => k);

    const productData = {
      id: editingProduct ? editingProduct.id : Date.now(),
      name: formData.name,
      price: parseFloat(formData.price),
      category: formData.category,
      description: formData.description,
      keywords: keywordsArray,
      stock: parseInt(formData.stock),
      image: formData.image || '🧁',
    };

    let updatedProducts;
    if (editingProduct) {
      updatedProducts = products.map(p => p.id === editingProduct.id ? productData : p);
      showToast('Product updated successfully!', 'success');
    } else {
      updatedProducts = [...products, productData];
      showToast('Product created successfully!', 'success');
    }

    setProducts(updatedProducts);
    localStorage.setItem('products', JSON.stringify(updatedProducts));
    
    // Dispatch custom event to notify other components
    window.dispatchEvent(new CustomEvent('productsUpdated', { 
      detail: { products: updatedProducts } 
    }));
    
    closeModal();
  };

  const openModal = (product = null) => {
    if (product) {
      setEditingProduct(product);
      setFormData({
        name: product.name,
        price: product.price.toString(),
        category: product.category,
        description: product.description,
        keywords: product.keywords.join(', '),
        stock: product.stock.toString(),
        image: product.image,
      });
      // Check if image is base64 or emoji
      if (product.image && product.image.startsWith('data:image')) {
        setImageType('upload');
        setImagePreview(product.image);
      } else {
        setImageType('emoji');
        setImagePreview('');
      }
    } else {
      setEditingProduct(null);
      setFormData({
        name: '',
        price: '',
        category: 'Cakes',
        description: '',
        keywords: '',
        stock: '',
        image: '🧁',
      });
      setImageType('emoji');
      setImagePreview('');
    }
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setEditingProduct(null);
    setImageType('emoji');
    setImagePreview('');
  };

  const handleDelete = (productId) => {
    if (window.confirm('Are you sure you want to delete this product?')) {
      const updatedProducts = products.filter(p => p.id !== productId);
      setProducts(updatedProducts);
      localStorage.setItem('products', JSON.stringify(updatedProducts));
      
      // Dispatch custom event to notify other components
      window.dispatchEvent(new CustomEvent('productsUpdated', { 
        detail: { products: updatedProducts } 
      }));
      
      showToast('Product deleted successfully!', 'success');
    }
  };

  return (
    <div className="flex min-h-screen bg-cream">
      <OwnerSidebar onLogout={onLogout} />

      <main className="ml-64 flex-1 p-8">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="flex justify-between items-center mb-8">
            <div>
              <h1 className="text-4xl font-heading font-bold text-dark-roast mb-2">
                Products
              </h1>
              <p className="text-caramel text-lg">
                Manage your pastry inventory
              </p>
            </div>
            <button
              onClick={() => openModal()}
              className="bg-chocolate text-white px-6 py-3 rounded-lg font-semibold btn-hover flex items-center gap-2"
            >
              <span>➕</span> Add Product
            </button>
          </div>

          {/* Products Table */}
          <div className="bg-white rounded-xl shadow-lg overflow-hidden">
            <table className="w-full">
              <thead className="bg-caramel text-white">
                <tr>
                  <th className="px-6 py-4 text-left">Image</th>
                  <th className="px-6 py-4 text-left">Name</th>
                  <th className="px-6 py-4 text-left">Category</th>
                  <th className="px-6 py-4 text-left">Price</th>
                  <th className="px-6 py-4 text-left">Stock</th>
                  <th className="px-6 py-4 text-left">Actions</th>
                </tr>
              </thead>
              <tbody>
                {products.map((product, index) => (
                  <tr
                    key={product.id}
                    className={`border-b border-latte ${index % 2 === 0 ? 'bg-white' : 'bg-cream'}`}
                  >
                    <td className="px-6 py-4">
                      <div className="w-12 h-12 bg-gradient-to-br from-latte to-cream rounded-lg flex items-center justify-center overflow-hidden">
                        {product.image && product.image.startsWith('data:image') ? (
                          <img src={product.image} alt={product.name} className="w-full h-full object-cover rounded-lg" />
                        ) : (
                          <span className="text-3xl">{product.image || '🧁'}</span>
                        )}
                      </div>
                    </td>
                    <td className="px-6 py-4 font-semibold text-dark-roast">
                      {product.name}
                    </td>
                    <td className="px-6 py-4 text-caramel">
                      {product.category}
                    </td>
                    <td className="px-6 py-4 font-bold text-chocolate">
                      ${product.price.toFixed(2)}
                    </td>
                    <td className="px-6 py-4">
                      <span className={`font-semibold ${product.stock < 10 ? 'text-red-600' : 'text-green-600'}`}>
                        {product.stock}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex gap-2">
                        <button
                          onClick={() => openModal(product)}
                          className="text-blue-600 hover:text-blue-700 text-xl"
                          title="Edit"
                        >
                          ✏️
                        </button>
                        <button
                          onClick={() => handleDelete(product.id)}
                          className="text-red-600 hover:text-red-700 text-xl"
                          title="Delete"
                        >
                          ❌
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            {products.length === 0 && (
              <div className="text-center py-12 text-caramel">
                No products found. Add your first product!
              </div>
            )}
          </div>
        </div>
      </main>

      {/* Add/Edit Product Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="sticky top-0 bg-white border-b border-latte p-6 flex justify-between items-center">
              <h2 className="text-2xl font-heading font-bold text-dark-roast">
                {editingProduct ? 'Edit Product' : 'Add Product'}
              </h2>
              <button
                onClick={closeModal}
                className="text-caramel hover:text-dark-roast text-2xl"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleSubmit} className="p-6 space-y-5">
              {/* Image Selection */}
              <div>
                <label className="block text-dark-roast font-medium mb-2">
                  Product Image
                </label>
                
                {/* Image Type Toggle */}
                <div className="flex gap-4 mb-4">
                  <button
                    type="button"
                    onClick={() => setImageType('emoji')}
                    className={`px-4 py-2 rounded-lg font-medium transition-all ${
                      imageType === 'emoji'
                        ? 'bg-chocolate text-white'
                        : 'bg-latte text-caramel hover:bg-caramel hover:text-white'
                    }`}
                  >
                    Use Emoji
                  </button>
                  <button
                    type="button"
                    onClick={() => setImageType('upload')}
                    className={`px-4 py-2 rounded-lg font-medium transition-all ${
                      imageType === 'upload'
                        ? 'bg-chocolate text-white'
                        : 'bg-latte text-caramel hover:bg-caramel hover:text-white'
                    }`}
                  >
                    Upload Image
                  </button>
                </div>

                {/* Emoji Selection */}
                {imageType === 'emoji' && (
                  <div className="flex flex-wrap gap-3">
                    {imageEmojis.map(emoji => (
                      <button
                        key={emoji}
                        type="button"
                        onClick={() => selectEmoji(emoji)}
                        className={`w-16 h-16 rounded-lg text-4xl flex items-center justify-center transition-all ${
                          formData.image === emoji && imageType === 'emoji'
                            ? 'bg-chocolate scale-110'
                            : 'bg-latte hover:bg-caramel'
                        }`}
                      >
                        {emoji}
                      </button>
                    ))}
                  </div>
                )}

                {/* Image Upload */}
                {imageType === 'upload' && (
                  <div>
                    <div className="border-2 border-dashed border-caramel rounded-lg p-6 text-center">
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handleImageUpload}
                        className="hidden"
                        id="imageUpload"
                      />
                      <label
                        htmlFor="imageUpload"
                        className="cursor-pointer flex flex-col items-center gap-3"
                      >
                        {imagePreview ? (
                          <div className="relative">
                            <img
                              src={imagePreview}
                              alt="Preview"
                              className="w-32 h-32 object-cover rounded-lg"
                            />
                            <div className="mt-2 text-sm text-caramel">
                              Click to change image
                            </div>
                          </div>
                        ) : (
                          <>
                            <div className="w-16 h-16 bg-latte rounded-full flex items-center justify-center text-3xl">
                              📷
                            </div>
                            <div>
                              <p className="text-chocolate font-medium">
                                Click to upload image
                              </p>
                              <p className="text-sm text-caramel mt-1">
                                PNG, JPG, JPEG (Max 5MB)
                              </p>
                            </div>
                          </>
                        )}
                      </label>
                    </div>
                  </div>
                )}
              </div>

              {/* Name */}
              <div>
                <label className="block text-dark-roast font-medium mb-2">
                  Name <span className="text-red-600">*</span>
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="chocolate cake"
                  className="w-full px-4 py-3 border-2 border-latte rounded-lg focus:border-caramel focus:outline-none"
                  required
                />
              </div>

              {/* Category */}
              <div>
                <label className="block text-dark-roast font-medium mb-2">
                  Category <span className="text-red-600">*</span>
                </label>
                <select
                  name="category"
                  value={formData.category}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border-2 border-latte rounded-lg focus:border-caramel focus:outline-none"
                >
                  {categories.map(cat => (
                    <option key={cat} value={cat}>{cat}</option>
                  ))}
                </select>
              </div>

              {/* Description */}
              <div>
                <label className="block text-dark-roast font-medium mb-2">
                  Description
                </label>
                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  placeholder="add the cake"
                  rows="3"
                  className="w-full px-4 py-3 border-2 border-latte rounded-lg focus:border-caramel focus:outline-none resize-none"
                />
              </div>

              {/* Price and Stock */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-dark-roast font-medium mb-2">
                    Price <span className="text-red-600">*</span>
                  </label>
                  <input
                    type="number"
                    name="price"
                    value={formData.price}
                    onChange={handleChange}
                    placeholder="14"
                    step="0.01"
                    className="w-full px-4 py-3 border-2 border-latte rounded-lg focus:border-caramel focus:outline-none"
                    required
                  />
                </div>
                <div>
                  <label className="block text-dark-roast font-medium mb-2">
                    Stock <span className="text-red-600">*</span>
                  </label>
                  <input
                    type="number"
                    name="stock"
                    value={formData.stock}
                    onChange={handleChange}
                    placeholder="55"
                    className="w-full px-4 py-3 border-2 border-latte rounded-lg focus:border-caramel focus:outline-none"
                    required
                  />
                </div>
              </div>

              {/* Keywords */}
              <div>
                <label className="block text-dark-roast font-medium mb-2">
                  Keywords (comma-separated)
                </label>
                <input
                  type="text"
                  name="keywords"
                  value={formData.keywords}
                  onChange={handleChange}
                  placeholder="nice cake, chocolate, sweet"
                  className="w-full px-4 py-3 border-2 border-latte rounded-lg focus:border-caramel focus:outline-none"
                />
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                className="w-full bg-chocolate text-white py-3 rounded-lg font-semibold btn-hover"
              >
                {editingProduct ? 'Update Product' : 'Create Product'}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default OwnerProducts;
