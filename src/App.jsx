import React, { useState } from 'react';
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
    image: headphoneImg 
  },
  { 
    id: 2, 
    name: 'Gaming Mouse', 
    price: 49.99, 
    image: mouseImg 
  },
  { 
    id: 3, 
    name: 'Mechanical Keyboard', 
    price: 129.99, 
    image: keyboardImg 
  },
  { 
    id: 4, 
    name: 'Smart Watch', 
    price: 199.99, 
    image: watchImg 
  },
  { 
    id: 5, 
    name: 'Bluetooth Speaker', 
    price: 79.99, 
    image: speakerImg 
  },
  { 
    id: 6, 
    name: 'DSLR Camera', 
    price: 499.99, 
    image: cameraImg 
  }
];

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
    <div className="app-container">
      <header className="header">
        <h1>Tech Shop</h1>
      </header>

      <div className="main-content">
        <section className="products-section">
          <h2>Products</h2>
          <div className="product-grid">
            {PRODUCTS.map((product) => (
              <div key={product.id} className="product-card">
                <img src={product.image} alt={product.name} className="product-img" />
                <h3>{product.name}</h3>
                <p className="product-price">${product.price.toFixed(2)}</p>
                <button className="add-btn" onClick={() => addToCart(product)}>
                  Add to Cart
                </button>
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
    </div>
  );
}