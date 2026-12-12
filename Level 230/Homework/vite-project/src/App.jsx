import { useState } from "react";
import "./App.css";

const PRODUCTS = [
  {
    id: 1,
    name: "Mechanical Keyboard",
    category: "Tech",
    price: 89.99,
    emoji: "⌨️",
    desc: "Compact 75% wireless mechanical keyboard with tactile switches.",
  },
  {
    id: 2,
    name: "Minimalist Desk Lamp",
    category: "Desk",
    price: 45.0,
    emoji: "💡",
    desc: "Warm-to-cool dimmable LED lamp for late-night coding.",
  },
  {
    id: 3,
    name: "Noise-Canceling Headphones",
    category: "Tech",
    price: 149.5,
    emoji: "🎧",
    desc: "Crisp studio sound with 30-hour battery life.",
  },
  {
    id: 4,
    name: "Leather Desk Mat",
    category: "Desk",
    price: 29.99,
    emoji: "🪵",
    desc: "Smooth water-resistant surface for mouse and keyboard.",
  },
  {
    id: 5,
    name: "Insulated Coffee Mug",
    category: "Accessories",
    price: 22.0,
    emoji: "☕",
    desc: "Keeps your coffee hot for up to 6 hours.",
  },
  {
    id: 6,
    name: "USB-C Hub",
    category: "Accessories",
    price: 34.99,
    emoji: "🔌",
    desc: "7-in-1 aluminum adapter with HDMI and SD card reader.",
  },
];

const CATEGORIES = ["All", "Tech", "Desk", "Accessories"];

export default function App() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [cart, setCart] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);

  const filteredProducts = PRODUCTS.filter((p) => {
    const matchesCat = activeCategory === "All" || p.category === activeCategory;
    const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCat && matchesSearch;
  });

  const addToCart = (product) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.id === product.id ? { ...item, qty: item.qty + 1 } : item
        );
      }
      return [...prev, { ...product, qty: 1 }];
    });
  };

  const removeFromCart = (id) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
  };

  const totalQty = cart.reduce((sum, item) => sum + item.qty, 0);
  const totalPrice = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  const handleCheckout = () => {
    if (cart.length === 0) return;
    alert("Thank you for your order!");
    setCart([]);
    setIsCartOpen(false);
  };

  return (
    <>
      <header className="navbar">
        <div className="container nav-content">
          <div className="logo">
            🛍️ <span>LittleShop</span>
          </div>
          <div className="nav-actions">
            <input
              type="text"
              className="search-input"
              placeholder="Search products..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            <button className="cart-btn" onClick={() => setIsCartOpen(true)}>
              Cart <span className="badge">{totalQty}</span>
            </button>
          </div>
        </div>
      </header>

      <main className="container">
        <section className="hero">
          <h1>Curated Everyday Essentials</h1>
          <p>Minimalist desk gear, accessories, and tech made for daily focus.</p>
          <div className="filters">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                className={`filter-btn ${activeCategory === cat ? "active" : ""}`}
                onClick={() => setActiveCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>
        </section>

        <section className="product-grid">
          {filteredProducts.length === 0 ? (
            <p style={{ gridColumn: "1/-1", textAlign: "center", color: "#64748b" }}>
              No products found.
            </p>
          ) : (
            filteredProducts.map((p) => (
              <article key={p.id} className="card">
                <div className="card-img">{p.emoji}</div>
                <div className="card-body">
                  <span className="card-cat">{p.category}</span>
                  <h3 className="card-title">{p.name}</h3>
                  <p className="card-desc">{p.desc}</p>
                  <div className="card-footer">
                    <span className="price">${p.price.toFixed(2)}</span>
                    <button className="add-btn" onClick={() => addToCart(p)}>
                      Add to Cart
                    </button>
                  </div>
                </div>
              </article>
            ))
          )}
        </section>
      </main>

      {isCartOpen && (
        <div
          className="cart-overlay"
          onClick={(e) => {
            if (e.target.className === "cart-overlay") setIsCartOpen(false);
          }}
        >
          <aside className="cart-drawer">
            <div className="cart-header">
              <h2>Your Cart</h2>
              <button className="close-btn" onClick={() => setIsCartOpen(false)}>
                &times;
              </button>
            </div>
            <div className="cart-items">
              {cart.length === 0 ? (
                <p style={{ color: "#64748b", textAlign: "center", marginTop: "20px" }}>
                  Your cart is empty.
                </p>
              ) : (
                cart.map((item) => (
                  <div key={item.id} className="cart-item">
                    <div className="cart-item-info">
                      <h4>
                        {item.emoji} {item.name}
                      </h4>
                      <p>
                        ${item.price.toFixed(2)} × {item.qty}
                      </p>
                    </div>
                    <button
                      className="remove-btn"
                      onClick={() => removeFromCart(item.id)}
                    >
                      Remove
                    </button>
                  </div>
                ))
              )}
            </div>
            <div className="cart-footer">
              <div className="cart-total">
                <span>Total</span>
                <strong>${totalPrice.toFixed(2)}</strong>
              </div>
              <button className="checkout-btn" onClick={handleCheckout}>
                Checkout
              </button>
            </div>
          </aside>
        </div>
      )}
    </>
  );
}
