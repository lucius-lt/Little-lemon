import React, { useState } from 'react';
import { useCart } from './cart';
import { Search, Star } from 'lucide-react';
import './orderOnline.css';


const productsData = [
  { id: 1, name: 'Greek Salad', price: 250, rating: 4.7, category: 'lunch', type: 'Salad', img: 'https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?w=400&h=300&fit=crop' },
  { id: 2, name: 'Bruschetta', price: 150, rating: 4.3, category: 'breakfast', type: 'Appetizer', img: 'https://images.unsplash.com/photo-1572695157366-5e585ab2b69f?w=400&h=300&fit=crop' },
  { id: 3, name: 'Lemon Dessert', price: 200, rating: 4.5, category: 'dinner', type: 'Dessert', img: 'https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=400&h=300&fit=crop' },
  { id: 4, name: 'Pizza', price: 350, rating: 4.8, category: 'dinner', type: 'Main Course', img: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=400&h=300&fit=crop' },
  { id: 5, name: 'Coffee', price: 100, rating: 4.6, category: 'breakfast', type: 'Beverage', img: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=400&h=300&fit=crop' },
  { id: 6, name: 'Milkshake', price: 180, rating: 4.4, category: 'shakes', type: 'Shake', img: 'https://images.unsplash.com/photo-1577805947697-89e18249d767?w=400&h=300&fit=crop' },
];

export default function OrderOnline() {
  const { cart, addToCart } = useCart();
  
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [toastMessage, setToastMessage] = useState('');

  const categories = ['all', 'breakfast', 'lunch', 'dinner', 'shakes'];

  // Filter logic
  const filteredProducts = productsData.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  // Add to cart + toast
  const handleAddToCart = (product) => {
    addToCart(product);
    setToastMessage(`${product.name} added to cart 🛒`);
    setTimeout(() => setToastMessage(''), 2000);
  };
  


  const totalPrice = cart.reduce(
  (sum, item) => sum + Number(item.price || 0) * (item.quantity || 1),
  0
);


  return (
    <div className="container">
      <h1>Order Your Favourite Food!</h1>

      {/* Toast Notification */}
      {toastMessage && <div className="toast">{toastMessage}</div>}

      {/* Search Bar */}
      <div className="search-section">
        <div className="search-wrapper">
          <Search className="search-icon" />
          <input
            type="text"
            placeholder="Search for food..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="search-input"
          />
        </div>
        <button className="search-btn">Search</button>
      </div>

      {/* Category Buttons */}
      <div className="categories">
        {categories.map(category => (
          <button
            key={category}
            onClick={() => setSelectedCategory(category)}
            className={`category-btn ${selectedCategory === category ? 'active' : ''}`}
          >
            {category}
          </button>
        ))}
      </div>

      {/* Products Grid */}
      <div className="products-grid">
        {filteredProducts.map(product => (
          <div key={product.id} className="product-card">
            <img src={product.img} alt={product.name} className="product-img" />
            <div className="product-info">
              <div className="product-header">
                <h3 className="product-name">{product.name}</h3>
                <div className="rating-badge">
                  <span>{product.rating}</span>
                  <Star className="star-icon" />
                </div>
              </div>
              <p className="product-type">{product.type}</p>
              <div className="product-footer">
                <p className="product-price">₹ {product.price} for one</p>
                <button onClick={() => handleAddToCart(product)} className="add-btn">
                  Add +
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Cart Summary */}
      {cart.length > 0 && (
        <div className="cart-summary show">
          <h3 className="cart-title">Your Cart ({cart.length})</h3>
          <div className="cart-items">
            {cart.map((item, idx) => (
              <div key={idx} className="cart-item">
                <span>{item.name}</span>
                <span>₹{item.price}</span>
              </div>
            ))}
          </div>
          <div className="cart-total">
            <span>Total:</span>
            <span>₹{totalPrice}</span>
          </div>
          <button className="checkout-btn">Checkout</button>
        </div>
      )}
    </div>
  );
}
