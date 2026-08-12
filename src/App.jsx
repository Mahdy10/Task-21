import React, { useState } from 'react';
import { BrowserRouter, Routes, Route, Link, useParams, useNavigate } from 'react-router-dom';
import './App.css';
import cameraImg from './images/camera.jpg';
import headphoneImg from './images/headphone.jpg';
import keyboardImg from './images/keybpard.jpg';
import mouseImg from './images/mouse.jpg';
import speakerImg from './images/speaker.jpg';
import watchImg from './images/watch.jpg';

const PRODUCTS = [
  { 
    id: 1, 
    name: 'Wireless Headphones', 
    price: 99.99, 
    image: headphoneImg,
    description: 'Experience crystal-clear sound and active noise cancellation with these premium wireless headphones. Enjoy up to 30 hours of battery life and supreme comfort.' 
  },
  { 
    id: 2, 
    name: 'Gaming Mouse', 
    price: 49.99, 
    image: mouseImg,
    description: 'Precision gaming mouse featuring an ultra-accurate optical sensor, customizable RGB lighting, and programmable buttons for competitive play.' 
  },
  { 
    id: 3, 
    name: 'Mechanical Keyboard', 
    price: 129.99, 
    image: keyboardImg,
    description: 'Responsive mechanical switches with tactile feedback and vibrant backlighting. Built for both high-speed typing and immersive gaming sessions.' 
  },
  { 
    id: 4, 
    name: 'Smart Watch', 
    price: 199.99, 
    image: watchImg,
    description: 'Track your fitness goals, monitor heart rate, and stay connected on-the-go with notifications right on your wrist. Features a bright, vibrant touchscreen display.' 
  },
  { 
    id: 5, 
    name: 'Bluetooth Speaker', 
    price: 79.99, 
    image: speakerImg,
    description: 'Compact yet powerful Bluetooth speaker delivering deep bass and room-filling sound. Water-resistant design makes it perfect for outdoor adventures.' 
  },
  { 
    id: 6, 
    name: 'DSLR Camera', 
    price: 499.99, 
    image: cameraImg,
    description: 'Capture stunning high-resolution photos and 4K videos with this versatile DSLR camera. Comes equipped with interchangeable lens support and advanced autofocus.' 
  }
];

function Shop({ cart, addToCart, removeFromCart, totalPrice }) {
  return (
    <div className="main-content">
      <section className="products-section">
        <h2>Products</h2>
        <div className="product-grid">
          {PRODUCTS.map((product) => (
            <div key={product.id} className="product-card">
              <Link to={`/product/${product.id}`}>
                <img src={product.image} alt={product.name} className="product-img" />
              </Link>
              
              <h3>{product.name}</h3>
              <p className="product-price">${product.price.toFixed(2)}</p>
              
              <div className="card-buttons single-btn">
                <button className="add-btn" onClick={() => addToCart(product)}>
                  Add to Cart
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      <aside className="cart-section">
        <h2>Shopping Cart</h2>
        {cart.length === 0 ? (
          <p className="empty-cart">Your cart is empty</p>
        ) : (
          <div className="cart-list">
            {cart.map((item) => (
              <div key={item.id} className="cart-item">
                <div className="cart-item-info">
                  <img src={item.image} alt={item.name} className="cart-thumb" />
                  <div>
                    <h4>{item.name}</h4>
                    <p>${item.price.toFixed(2)} x {item.quantity}</p>
                  </div>
                </div>
                <button
                  className="remove-btn"
                  onClick={() => removeFromCart(item.id)}
                >
                  -
                </button>
              </div>
            ))}
            <div className="cart-total">
              <h3>Total: ${totalPrice.toFixed(2)}</h3>
            </div>
          </div>
        )}
      </aside>
    </div>
  );
}

function ProductDetails({ addToCart }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const product = PRODUCTS.find((p) => p.id === parseInt(id));

  if (!product) {
    return (
      <div className="not-found-container">
        <h2>Product not found</h2>
        <button className="back-btn" onClick={() => navigate('/')}>Back to Shop</button>
      </div>
    );
  }

  return (
    <div className="details-page-container">
      <button className="back-btn" onClick={() => navigate('/')}>← Back to Products</button>
      <div className="product-details-card">
        <img src={product.image} alt={product.name} className="details-main-img" />
        <div className="details-info">
          <h2>{product.name}</h2>
          <p className="details-price">${product.price.toFixed(2)}</p>
          <p className="details-description">{product.description}</p>
          <button className="add-btn-large" onClick={() => addToCart(product)}>
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
}

export default function App() {
  const [cart, setCart] = useState([]);

  const addToCart = (product) => {
    setCart((prevCart) => {
      const existingItem = prevCart.find((item) => item.id === product.id);
      if (existingItem) {
        return prevCart.map((item) =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prevCart, { ...product, quantity: 1 }];
    });
  };

  const removeFromCart = (productId) => {
    setCart((prevCart) => {
      return prevCart
        .map((item) =>
          item.id === productId ? { ...item, quantity: item.quantity - 1 } : item
        )
        .filter((item) => item.quantity > 0);
    });
  };

  const totalPrice = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <BrowserRouter>
      <div className="app-container">
        <header className="header">
          <Link to="/" style={{ textDecoration: 'none' }}>
            <h1>Tech Shop</h1>
          </Link>
          <p>Explore our latest tech collection</p>
        </header>

        <Routes>
          <Route 
            path="/" 
            element={
              <Shop 
                cart={cart} 
                addToCart={addToCart} 
                removeFromCart={removeFromCart} 
                totalPrice={totalPrice} 
              />
            } 
          />
          <Route 
            path="/product/:id" 
            element={<ProductDetails addToCart={addToCart} />} 
          />
        </Routes>
      </div>
    </BrowserRouter>
  );
}