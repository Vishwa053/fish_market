// App.js
import React, { useState } from 'react';
import './App.css';

// Sample fish data
const fishData = [
  {
    id: 1,
    name: "Atlantic Salmon",
    price: 24.99,
    image: "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2",
    origin: "Norway",
    description: "Fresh Atlantic salmon, perfect for grilling or baking.",
    category: "saltwater",
    fresh: true
  },
  {
    id: 2,
    name: "Rainbow Trout",
    price: 18.50,
    image: "https://images.unsplash.com/photo-1525183112343-7c7e4a8d7c4b",
    origin: "Local Farm",
    description: "Freshwater trout with delicate flavor.",
    category: "freshwater",
    fresh: true
  },
  {
    id: 3,
    name: "Tuna Steak",
    price: 29.99,
    image: "https://images.unsplash.com/photo-1467003909585-2f8a72700288",
    origin: "Pacific Ocean",
    description: "Premium yellowfin tuna steaks.",
    category: "saltwater",
    fresh: true
  },
  {
    id: 4,
    name: "Sea Bass",
    price: 22.75,
    image: "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0",
    origin: "Mediterranean",
    description: "Wild-caught European sea bass.",
    category: "saltwater",
    fresh: true
  },
  {
    id: 5,
    name: "Catfish",
    price: 15.99,
    image: "https://images.unsplash.com/photo-1574784356174-7c413f532489",
    origin: "Local Farm",
    description: "Freshwater catfish, great for frying.",
    category: "freshwater",
    fresh: true
  },
  {
    id: 6,
    name: "Shrimp",
    price: 19.99,
    image: "https://images.unsplash.com/photo-1553621042-f6e147245754",
    origin: "Gulf of Mexico",
    description: "Jumbo wild-caught shrimp.",
    category: "shellfish",
    fresh: true
  }
];

function App() {
  const [cart, setCart] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [view, setView] = useState('products'); // 'products', 'cart', 'checkout'
  const [selectedProduct, setSelectedProduct] = useState(null);

  const addToCart = (product) => {
    const existingItem = cart.find(item => item.id === product.id);
    if (existingItem) {
      setCart(cart.map(item => 
        item.id === product.id 
          ? { ...item, quantity: item.quantity + 1 } 
          : item
      ));
    } else {
      setCart([...cart, { ...product, quantity: 1 }]);
    }
  };

  const removeFromCart = (productId) => {
    setCart(cart.filter(item => item.id !== productId));
  };

  const updateQuantity = (productId, newQuantity) => {
    if (newQuantity < 1) {
      removeFromCart(productId);
      return;
    }
    setCart(cart.map(item => 
      item.id === productId 
        ? { ...item, quantity: newQuantity } 
        : item
    ));
  };

  const getTotalPrice = () => {
    return cart.reduce((total, item) => total + (item.price * item.quantity), 0).toFixed(2);
  };

  const getTotalItems = () => {
    return cart.reduce((total, item) => total + item.quantity, 0);
  };

  const filteredProducts = selectedCategory === 'all' 
    ? fishData 
    : fishData.filter(fish => fish.category === selectedCategory);

  return (
    <div className="App">
      <Header 
        cartItemsCount={getTotalItems()} 
        setView={setView} 
        setSelectedCategory={setSelectedCategory}
      />
      
      <main className="main-content">
        {view === 'products' && (
          <>
            <CategoryFilter 
              selectedCategory={selectedCategory} 
              setSelectedCategory={setSelectedCategory} 
            />
            <ProductGrid 
              products={filteredProducts} 
              addToCart={addToCart}
              setSelectedProduct={setSelectedProduct}
              setView={setView}
            />
          </>
        )}
        
        {view === 'cart' && (
          <ShoppingCart 
            cart={cart} 
            updateQuantity={updateQuantity} 
            removeFromCart={removeFromCart}
            setView={setView}
          />
        )}
        
        {view === 'checkout' && (
          <Checkout 
            cart={cart} 
            totalPrice={getTotalPrice()} 
            setView={setView}
          />
        )}
        
        {view === 'product-detail' && selectedProduct && (
          <ProductDetail 
            product={selectedProduct} 
            addToCart={addToCart}
            setView={setView}
          />
        )}
      </main>
      
      <Footer />
    </div>
  );
}

// Header Component
function Header({ cartItemsCount, setView, setSelectedCategory }) {
  return (
    <header className="header">
      <div className="container">
        <div className="logo" onClick={() => { setView('products'); setSelectedCategory('all'); }}>
          <span className="fish-emoji">🐟</span>
          <h1>FreshFish Market</h1>
        </div>
        <nav className="nav">
          <button onClick={() => setView('products')}>Products</button>
          <button onClick={() => setView('cart')}>
            Cart ({cartItemsCount})
          </button>
        </nav>
      </div>
    </header>
  );
}

// Category Filter Component
function CategoryFilter({ selectedCategory, setSelectedCategory }) {
  const categories = [
    { id: 'all', name: 'All Fish' },
    { id: 'saltwater', name: 'Saltwater' },
    { id: 'freshwater', name: 'Freshwater' },
    { id: 'shellfish', name: 'Shellfish' }
  ];

  return (
    <div className="category-filter">
      <div className="container">
        <h2>Browse by Category</h2>
        <div className="category-buttons">
          {categories.map(category => (
            <button
              key={category.id}
              className={selectedCategory === category.id ? 'active' : ''}
              onClick={() => setSelectedCategory(category.id)}
            >
              {category.name}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

// Product Grid Component
function ProductGrid({ products, addToCart, setSelectedProduct, setView }) {
  return (
    <div className="product-grid">
      <div className="container">
        <h2>Our Fresh Selection</h2>
        <div className="products">
          {products.map(product => (
            <ProductCard 
              key={product.id} 
              product={product} 
              addToCart={addToCart}
              setSelectedProduct={setSelectedProduct}
              setView={setView}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

// Product Card Component
function ProductCard({ product, addToCart, setSelectedProduct, setView }) {
  return (
    <div className="product-card">
      <div 
        className="product-image"
        onClick={() => {
          setSelectedProduct(product);
          setView('product-detail');
        }}
      >
        <img src={product.image} alt={product.name} />
        <span className="fresh-badge">FRESH</span>
      </div>
      <div className="product-info">
        <h3>{product.name}</h3>
        <p className="origin">{product.origin}</p>
        <p className="description">{product.description}</p>
        <div className="price-add">
          <span className="price">${product.price}</span>
          <button 
            className="add-to-cart-btn"
            onClick={() => addToCart(product)}
          >
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
}

// Shopping Cart Component
function ShoppingCart({ cart, updateQuantity, removeFromCart, setView }) {
  return (
    <div className="shopping-cart">
      <div className="container">
        <h2>Your Shopping Cart</h2>
        {cart.length === 0 ? (
          <div className="empty-cart">
            <p>Your cart is empty</p>
            <button onClick={() => setView('products')}>Continue Shopping</button>
          </div>
        ) : (
          <>
            <div className="cart-items">
              {cart.map(item => (
                <div key={item.id} className="cart-item">
                  <img src={item.image} alt={item.name} />
                  <div className="item-details">
                    <h3>{item.name}</h3>
                    <p>Origin: {item.origin}</p>
                  </div>
                  <div className="quantity-controls">
                    <button onClick={() => updateQuantity(item.id, item.quantity - 1)}>-</button>
                    <span>{item.quantity}</span>
                    <button onClick={() => updateQuantity(item.id, item.quantity + 1)}>+</button>
                  </div>
                  <div className="item-price">
                    ${(item.price * item.quantity).toFixed(2)}
                  </div>
                  <button 
                    className="remove-btn"
                    onClick={() => removeFromCart(item.id)}
                  >
                    Remove
                  </button>
                </div>
              ))}
            </div>
            <div className="cart-total">
              <h3>Total: ${cart.reduce((total, item) => total + (item.price * item.quantity), 0).toFixed(2)}</h3>
              <button 
                className="checkout-btn"
                onClick={() => setView('checkout')}
              >
                Proceed to Checkout
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

// Checkout Component
function Checkout({ cart, totalPrice, setView }) {
  return (
    <div className="checkout">
      <div className="container">
        <h2>Checkout</h2>
        <div className="checkout-content">
          <div className="order-summary">
            <h3>Order Summary</h3>
            {cart.map(item => (
              <div key={item.id} className="checkout-item">
                <span>{item.name} x {item.quantity}</span>
                <span>${(item.price * item.quantity).toFixed(2)}</span>
              </div>
            ))}
            <div className="checkout-total">
              <h3>Total: ${totalPrice}</h3>
            </div>
          </div>
          
          <div className="checkout-form">
            <h3>Shipping Information</h3>
            <form>
              <div className="form-group">
                <label>Full Name</label>
                <input type="text" placeholder="John Doe" />
              </div>
              <div className="form-group">
                <label>Email</label>
                <input type="email" placeholder="john@example.com" />
              </div>
              <div className="form-group">
                <label>Address</label>
                <input type="text" placeholder="123 Main St" />
              </div>
              <div className="form-group">
                <label>City</label>
                <input type="text" placeholder="New York" />
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label>State</label>
                  <input type="text" placeholder="NY" />
                </div>
                <div className="form-group">
                  <label>ZIP Code</label>
                  <input type="text" placeholder="10001" />
                </div>
              </div>
              <button type="button" className="place-order-btn">Place Order</button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}

// Product Detail Component
function ProductDetail({ product, addToCart, setView }) {
  return (
    <div className="product-detail">
      <div className="container">
        <button className="back-btn" onClick={() => setView('products')}>
          &larr; Back to Products
        </button>
        <div className="detail-content">
          <div className="detail-image">
            <img src={product.image} alt={product.name} />
          </div>
          <div className="detail-info">
            <h1>{product.name}</h1>
            <p className="origin">Origin: {product.origin}</p>
            <p className="category">Category: {product.category}</p>
            <p className="description">{product.description}</p>
            <div className="detail-price">${product.price}</div>
            <button 
              className="add-to-cart-btn large"
              onClick={() => {
                addToCart(product);
                setView('cart');
              }}
            >
              Add to Cart
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

// Footer Component
function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-section">
            <h3>FreshFish Market</h3>
            <p>The freshest seafood delivered to your doorstep.</p>
          </div>
          <div className="footer-section">
            <h4>Contact Us</h4>
            <p>Email: info@freshfishmarket.com</p>
            <p>Phone: (555) 123-FISH</p>
          </div>
          <div className="footer-section">
            <h4>Quick Links</h4>
            <ul>
              <li><a href="#about">About Us</a></li>
              <li><a href="#shipping">Shipping Policy</a></li>
              <li><a href="#privacy">Privacy Policy</a></li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <p>&copy; 2023 FreshFish Market. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}

export default App;