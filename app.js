const PRODUCTS = [
  {
    id: 1,
    name: "Aether75 Pro Keyboard",
    category: "keyboards",
    price: 149,
    desc: "75% CNC aluminum gasket-mount board with pre-lubed linear violet switches.",
    specs: ["Layout: 75% (82 Keys)", "Polling: 8000Hz Wired / 2.4GHz", "Battery: 4000mAh (120 hrs)", "Hot-Swap: 5-pin South-Facing PCB"],
    icon: `<svg width="96" height="60" viewBox="0 0 120 72"><rect x="6" y="10" width="108" height="52" rx="8" fill="#6D28D9"/><rect x="14" y="18" width="92" height="36" rx="4" fill="#EDE9FE"/><rect x="20" y="24" width="16" height="10" rx="2" fill="#FFFFFF"/><rect x="40" y="24" width="16" height="10" rx="2" fill="#FFFFFF"/><rect x="60" y="24" width="16" height="10" rx="2" fill="#FFFFFF"/><rect x="80" y="24" width="20" height="10" rx="2" fill="#7C3AED"/><rect x="20" y="38" width="56" height="10" rx="2" fill="#FFFFFF"/><rect x="80" y="38" width="20" height="10" rx="2" fill="#C4B5FD"/></svg>`
  },
  {
    id: 2,
    name: "PulseZero 49g Mouse",
    category: "mice",
    price: 89,
    desc: "Ultralight symmetrical esports mouse with PAW3950 sensor and optical switches.",
    specs: ["Weight: 49g Honeycomb-Free", "Sensor: PixArt PAW3950 (30K DPI)", "Polling: True 8K Dongle Included", "Switches: 100M Optical"],
    icon: `<svg width="72" height="72" viewBox="0 0 80 80"><rect x="22" y="10" width="36" height="60" rx="18" fill="#FFFFFF" stroke="#6D28D9" stroke-width="3"/><line x1="40" y1="10" x2="40" y2="34" stroke="#C4B5FD" stroke-width="2"/><rect x="37" y="18" width="6" height="11" rx="3" fill="#6D28D9"/></svg>`
  },
  {
    id: 3,
    name: "NovaPlanar Studio Headset",
    category: "audio",
    price: 179,
    desc: "Open-back planar magnetic headphones tuned for crisp spatial imaging.",
    specs: ["Drivers: 90mm Planar Magnetic", "Impedance: 32 Ohms", "Weight: 295g Magnesium Frame", "Cable: Detachable OFC Braided"],
    icon: `<svg width="80" height="72" viewBox="0 0 90 80"><path d="M20 46V38a25 25 0 0 1 50 0v8" fill="none" stroke="#6D28D9" stroke-width="5" stroke-linecap="round"/><rect x="13" y="40" width="14" height="24" rx="7" fill="#7C3AED"/><rect x="63" y="40" width="14" height="24" rx="7" fill="#7C3AED"/></svg>`
  },
  {
    id: 4,
    name: "KuroPad 65 Wireless",
    category: "keyboards",
    price: 119,
    desc: "Compact 65% polycarbonate travel keyboard with tri-mode Bluetooth & 2.4GHz.",
    specs: ["Case: Frosted Polycarbonate", "Switches: Tactile Lavender 55g", "Keycaps: Double-Shot PBT", "Weight: 680g"],
    icon: `<svg width="96" height="60" viewBox="0 0 120 72"><rect x="10" y="14" width="100" height="44" rx="8" fill="#EDE9FE" stroke="#6D28D9" stroke-width="2.5"/><rect x="18" y="22" width="84" height="10" rx="3" fill="#FFFFFF"/><rect x="18" y="38" width="62" height="10" rx="3" fill="#FFFFFF"/><rect x="84" y="38" width="18" height="10" rx="3" fill="#6D28D9"/></svg>`
  },
  {
    id: 5,
    name: "GlassGlide Control Pad",
    category: "mice",
    price: 49,
    desc: "Micro-etched aluminosilicate glass mousepad with full silicone anti-slip base.",
    specs: ["Dimensions: 490mm x 420mm", "Thickness: 3.2mm Tempered", "Surface: Low-Friction Micro-Etch", "Base: Full-Coverage Silicone"],
    icon: `<svg width="84" height="64" viewBox="0 0 100 72"><rect x="12" y="14" width="76" height="44" rx="6" fill="#F5F3FF" stroke="#7C3AED" stroke-width="2.5"/><circle cx="72" cy="44" r="5" fill="#6D28D9"/></svg>`
  },
  {
    id: 6,
    name: "AetherDAC Mini Amp",
    category: "audio",
    price: 95,
    desc: "Pocket-sized dual-CS43131 balanced USB-C DAC/Amp with 4.4mm & 3.5mm outputs.",
    specs: ["DAC Chip: Dual Cirrus Logic CS43131", "Output: 280mW @ 32 Ohms", "SNR: 130dB Ultra-Low Noise", "Chassis: Milled Purple Aluminum"],
    icon: `<svg width="80" height="64" viewBox="0 0 96 72"><rect x="22" y="20" width="52" height="32" rx="6" fill="#6D28D9"/><circle cx="34" cy="36" r="4" fill="#EDE9FE"/><circle cx="48" cy="36" r="3" fill="#C4B5FD"/><rect x="60" y="31" width="8" height="10" rx="2" fill="#FFFFFF"/></svg>`
  }
];

let cart = [];
const productGrid = document.getElementById("productGrid");
const cartItemsEl = document.getElementById("cartItems");
const cartCountEl = document.getElementById("cartCount");
const cartSubtotalEl = document.getElementById("cartSubtotal");

function renderProducts(filter = "all") {
  const list = filter === "all" ? PRODUCTS : PRODUCTS.filter(p => p.category === filter);
  productGrid.innerHTML = list.map(product => `
    <article class="product-card">
      <div>
        <div class="product-art" onclick="openSpecs(${product.id})" title="Click for full specs">
          ${product.icon}
        </div>
        <span class="product-cat">${product.category}</span>
        <h3 class="product-title">${product.name}</h3>
        <p class="product-desc">${product.desc}</p>
      </div>
      <div class="product-bottom">
        <span class="product-price">$${product.price}</span>
        <div class="card-actions">
          <button class="btn btn-sm btn-ghost" onclick="openSpecs(${product.id})">Specs</button>
          <button class="btn btn-sm btn-primary" onclick="addToCart(${product.id})">Add</button>
        </div>
      </div>
    </article>
  `).join("");
}

function addToCart(id) {
  const existing = cart.find(item => item.id === id);
  if (existing) {
    existing.qty += 1;
  } else {
    const product = PRODUCTS.find(p => p.id === id);
    cart.push({ ...product, qty: 1 });
  }
  updateCartUI();
  toggleCart(true);
}

function changeQty(id, delta) {
  const item = cart.find(i => i.id === id);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) {
    cart = cart.filter(i => i.id !== id);
  }
  updateCartUI();
}

function updateCartUI() {
  const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  cartCountEl.textContent = totalItems;
  cartSubtotalEl.textContent = `$${subtotal.toFixed(2)}`;

  if (cart.length === 0) {
    cartItemsEl.innerHTML = `<p style="color: var(--muted); text-align:center; margin-top:2rem;">Your cart is empty.</p>`;
    return;
  }

  cartItemsEl.innerHTML = cart.map(item => `
    <div class="cart-item">
      <div>
        <strong style="display:block; font-size:0.95rem;">${item.name}</strong>
        <span style="font-size:0.85rem; color:var(--muted);">$${item.price} each</span>
      </div>
      <div class="qty-controls">
        <button class="qty-btn" onclick="changeQty(${item.id}, -1)">-</button>
        <span>${item.qty}</span>
        <button class="qty-btn" onclick="changeQty(${item.id}, 1)">+</button>
      </div>
    </div>
  `).join("");
}

function openSpecs(id) {
  const p = PRODUCTS.find(item => item.id === id);
  if (!p) return;
  document.getElementById("modalContent").innerHTML = `
    <span class="product-cat">${p.category}</span>
    <h3 style="font-size:1.35rem; margin:0.25rem 0 0.5rem;">${p.name}</h3>
    <p style="color:var(--muted); font-size:0.92rem; margin-bottom:1rem;">${p.desc}</p>
    <ul style="padding-left:1.1rem; margin-bottom:1.35rem; font-size:0.9rem; color:var(--text);">
      ${p.specs.map(s => `<li style="margin-bottom:0.35rem;">${s}</li>`).join("")}
    </ul>
    <div style="display:flex; justify-content:space-between; align-items:center;">
      <strong style="font-size:1.25rem;">$${p.price}</strong>
      <button class="btn btn-primary" onclick="addToCart(${p.id}); closeModal();">Add to Cart</button>
    </div>
  `;
  document.getElementById("specModal").classList.add("open");
}

function closeModal() {
  document.getElementById("specModal").classList.remove("open");
}

function toggleCart(open) {
  document.getElementById("cartDrawer").classList.toggle("open", open);
  document.getElementById("cartBackdrop").classList.toggle("open", open);
}

// Event Listeners
document.querySelectorAll(".filter-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".filter-btn").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    renderProducts(btn.dataset.filter);
  });
});

document.getElementById("openCartBtn").addEventListener("click", () => toggleCart(true));
document.getElementById("closeCartBtn").addEventListener("click", () => toggleCart(false));
document.getElementById("cartBackdrop").addEventListener("click", () => toggleCart(false));
document.getElementById("closeModalBtn").addEventListener("click", closeModal);
document.getElementById("specModal").addEventListener("click", e => {
  if (e.target.id === "specModal") closeModal();
});
document.getElementById("checkoutBtn").addEventListener("click", () => {
  if (!cart.length) return;
  alert("Demo Checkout Complete! In production, this connects to Stripe, LemonSqueezy, or a Web3 crypto checkout.");
  cart = [];
  updateCartUI();
  toggleCart(false);
});

// Init
renderProducts();
updateCartUI();