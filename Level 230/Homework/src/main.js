import "./style.css";

const products = [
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

let activeCategory = "All";
let searchQuery = "";
let cart = [];

const productGrid = document.getElementById("productGrid");
const categoryFilters = document.getElementById("categoryFilters");
const searchInput = document.getElementById("searchInput");
const cartBtn = document.getElementById("cartBtn");
const cartOverlay = document.getElementById("cartOverlay");
const closeCartBtn = document.getElementById("closeCartBtn");
const cartItemsEl = document.getElementById("cartItems");
const cartCountEl = document.getElementById("cartCount");
const cartTotalEl = document.getElementById("cartTotal");
const checkoutBtn = document.getElementById("checkoutBtn");

function renderProducts() {
  const filtered = products.filter((p) => {
    const matchesCat = activeCategory === "All" || p.category === activeCategory;
    const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCat && matchesSearch;
  });

  if (filtered.length === 0) {
    productGrid.innerHTML = `<p style="grid-column: 1/-1; text-align:center; color:#64748b;">No products found.</p>`;
    return;
  }

  productGrid.innerHTML = filtered
    .map(
      (p) => `
      <article class="card">
        <div class="card-img">${p.emoji}</div>
        <div class="card-body">
          <span class="card-cat">${p.category}</span>
          <h3 class="card-title">${p.name}</h3>
          <p class="card-desc">${p.desc}</p>
          <div class="card-footer">
            <span class="price">$${p.price.toFixed(2)}</span>
            <button class="add-btn" data-id="${p.id}">Add to Cart</button>
          </div>
        </div>
      </article>
    `
    )
    .join("");
}

function renderCart() {
  const totalQty = cart.reduce((sum, item) => sum + item.qty, 0);
  const totalPrice = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  cartCountEl.textContent = totalQty;
  cartTotalEl.textContent = `$${totalPrice.toFixed(2)}`;

  if (cart.length === 0) {
    cartItemsEl.innerHTML = `<p style="color:#64748b; text-align:center; margin-top:20px;">Your cart is empty.</p>`;
    return;
  }

  cartItemsEl.innerHTML = cart
    .map(
      (item) => `
      <div class="cart-item">
        <div class="cart-item-info">
          <h4>${item.emoji} ${item.name}</h4>
          <p>$${item.price.toFixed(2)} × ${item.qty}</p>
        </div>
        <button class="remove-btn" data-id="${item.id}">Remove</button>
      </div>
    `
    )
    .join("");
}

productGrid.addEventListener("click", (e) => {
  if (!e.target.classList.contains("add-btn")) return;
  const id = Number(e.target.dataset.id);
  const product = products.find((p) => p.id === id);
  const existing = cart.find((item) => item.id === id);
  if (existing) {
    existing.qty++;
  } else {
    cart.push({ ...product, qty: 1 });
  }
  renderCart();
});

cartItemsEl.addEventListener("click", (e) => {
  if (!e.target.classList.contains("remove-btn")) return;
  const id = Number(e.target.dataset.id);
  cart = cart.filter((item) => item.id !== id);
  renderCart();
});

categoryFilters.addEventListener("click", (e) => {
  if (!e.target.classList.contains("filter-btn")) return;
  document.querySelectorAll(".filter-btn").forEach((btn) => btn.classList.remove("active"));
  e.target.classList.add("active");
  activeCategory = e.target.dataset.category;
  renderProducts();
});

searchInput.addEventListener("input", (e) => {
  searchQuery = e.target.value;
  renderProducts();
});

cartBtn.addEventListener("click", () => cartOverlay.classList.remove("hidden"));
closeCartBtn.addEventListener("click", () => cartOverlay.classList.add("hidden"));
cartOverlay.addEventListener("click", (e) => {
  if (e.target === cartOverlay) cartOverlay.classList.add("hidden");
});

checkoutBtn.addEventListener("click", () => {
  if (cart.length === 0) return;
  alert("Thank you for your order!");
  cart = [];
  renderCart();
  cartOverlay.classList.add("hidden");
});

renderProducts();
renderCart();
