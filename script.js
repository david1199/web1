// Database Produk HP
const products = [
  {
    id: 1,
    name: "iPhone 15 Pro Max",
    merek: "apple",
    kebutuhan: "kamera",
    price: 20999000,
    image: "img/iphone-15-pro-max.jpg",
    colors: ["#535c68", "#2c3e50", "#dcdde1"],
    specs: "RAM 8GB | 256GB | A17 Pro",
    rating: 4.9,
    reviews: 128,
    badge: "Fokus: Kamera & Performa",
    stock: "in-stock",
    stockText: "Ready Stock",
    pros: ["Kamera zoom optic 5x & video pro", "Bodi titanium kokoh dan ringan"],
    cons: ["Harga relatif tinggi", "Pengisian daya kurang cepat"],
    simData: { genshin: "60 FPS (Ultra)", mlbb: "120 FPS (Ultra)", pubg: "90 FPS (Extreme)", temp: "41°C" }
  },
  {
    id: 2,
    name: "Samsung S24 Ultra",
    merek: "samsung",
    kebutuhan: "gaming",
    price: 21499000,
    image: "img/samsung-galaxy-s24-ultra.jpg",
    colors: ["#2c3e50", "#f1c40f", "#8e44ad"],
    specs: "RAM 12GB | 512GB | Snapdragon 8 Gen 3",
    rating: 4.8,
    reviews: 95,
    badge: "Fokus: Gaming & Produktivitas",
    stock: "in-stock",
    stockText: "Ready Stock",
    pros: ["Chipset super cepat & Galaxy AI", "Layar datar dan stylus S-Pen"],
    cons: ["Ukuran bodi cukup besar", "Bobot lumayan berat"],
    simData: { genshin: "60 FPS (Ultra)", mlbb: "120 FPS (Ultra)", pubg: "90 FPS (Extreme)", temp: "42°C" }
  },
  {
    id: 3,
    name: "Xiaomi 14",
    merek: "xiaomi",
    kebutuhan: "kamera",
    price: 11999000,
    image: "img/xiomi-14.jpg",
    colors: ["#000000", "#ffffff", "#27ae60"],
    specs: "RAM 12GB | 256GB | Leica Camera",
    rating: 4.7,
    reviews: 74,
    badge: "Fokus: Kamera & Compact",
    stock: "in-stock",
    stockText: "Ready Stock",
    pros: ["Lensa kamera Leica profesional", "Ukuran compact & nyaman"],
    cons: ["Baterai standar untuk pemakaian ekstrim", "Terdapat bloatware"],
    simData: { genshin: "58 FPS (High)", mlbb: "120 FPS (Ultra)", pubg: "90 FPS (Extreme)", temp: "43°C" }
  },
  {
    id: 4,
    name: "Nubia Focus Pro 5G",
    merek: "nubia",
    kebutuhan: "kamera",
    price: 2899000,
    image: "img/nubia.jpg",
    colors: ["#000000", "#dcdde1"],
    specs: "RAM 8GB | 256GB | 108MP OIS Camera",
    rating: 4.5,
    reviews: 41,
    badge: "Fokus: Kamera & Desain",
    stock: "low-stock",
    stockText: "Stok Terbatas",
    pros: ["Desain ala kamera klasik", "Kamera 108MP OIS murah"],
    cons: ["Chipset standar untuk game berat", "Update software tergolong minim"],
    simData: { genshin: "35 FPS (Medium)", mlbb: "60 FPS (High)", pubg: "40 FPS (Medium)", temp: "39°C" }
  },
  {
    id: 5,
    name: "Red Magic 9 Pro",
    merek: "redmagic",
    kebutuhan: "gaming",
    price: 12499000,
    image: "img/red_magic.jpg",
    colors: ["#000000", "#7f8c8d"],
    specs: "RAM 16GB | 512GB | Snapdragon 8 Gen 3",
    rating: 4.9,
    reviews: 110,
    badge: "Fokus: Gaming & Baterai",
    stock: "in-stock",
    stockText: "Ready Stock",
    pros: ["Kipas pendingin internal (ICE system)", "Baterai jumbo 6500 mAh"],
    cons: ["Kamera tergolong biasa saja", "Bodi tebal & agak berat"],
    simData: { genshin: "60 FPS (Ultra - Stable)", mlbb: "120 FPS (Ultra)", pubg: "90 FPS (Extreme)", temp: "37°C" }
  },
  {
    id: 6,
    name: "Infinix GT 20 Pro",
    merek: "infinix",
    kebutuhan: "gaming",
    price: 4399000,
    image: "img/infinix.jpg",
    colors: ["#e67e22", "#2c3e50"],
    specs: "RAM 12GB | 256GB | Dimensity 8200",
    rating: 4.6,
    reviews: 88,
    badge: "Fokus: Gaming & Harian",
    stock: "in-stock",
    stockText: "Ready Stock",
    pros: ["Desain Cyber Mecha RGB", "Layar AMOLED 144Hz super mulus"],
    cons: ["Tidak ada lensa Ultrawide", "Suhu hangat saat gaming lama"],
    simData: { genshin: "50 FPS (High)", mlbb: "120 FPS (Ultra)", pubg: "60 FPS (Ultra)", temp: "44°C" }
  },
  {
    id: 7,
    name: "ASUS ROG Phone 6",
    merek: "asus",
    kebutuhan: "gaming",
    price: 8999000,
    image: "img/ROG_Phone_6.png",
    colors: ["#ffffff", "#000000"],
    specs: "RAM 12GB | 256GB | Snapdragon 8+ Gen 1",
    rating: 4.8,
    reviews: 102,
    badge: "Fokus: Gaming & Baterai",
    stock: "low-stock",
    stockText: "Stok Terbatas",
    pros: ["AirTrigger & dual port charging", "Baterai 6000 mAh & stereo speaker"],
    cons: ["Bodi besar dan berat", "Kamera tergolong standar"],
    simData: { genshin: "60 FPS (High)", mlbb: "120 FPS (Ultra)", pubg: "90 FPS (Extreme)", temp: "39°C" }
  },
  {
    id: 8,
    name: "Tecno Pova 6 Pro 5G",
    merek: "tecno",
    kebutuhan: "baterai",
    price: 3199000,
    image: "img/tekno_pova.jpg",
    colors: ["#27ae60", "#2c3e50"],
    specs: "RAM 12GB | 256GB | Dimensity 6080 5G",
    rating: 4.7,
    reviews: 65,
    badge: "Fokus: Baterai & Harian",
    stock: "in-stock",
    stockText: "Ready Stock",
    pros: ["Baterai 6000 mAh + Fast Charge 70W", "Desain futuristik Dynamic Light"],
    cons: ["Kamera sekunder pelengkap", "Chipset menengah untuk game berat"],
    simData: { genshin: "40 FPS (Medium)", mlbb: "90 FPS (High)", pubg: "60 FPS (Medium)", temp: "38°C" }
  },
  {
    id: 9,
    name: "iQOO Z10 5G",
    merek: "iqoo",
    kebutuhan: "gaming",
    price: 3699000,
    image: "img/Vivo-iQOO-Z10.jpg",
    colors: ["#000000", "#3498db"],
    specs: "RAM 12GB | 256GB | Snapdragon 7s Gen 2",
    rating: 4.8,
    reviews: 52,
    badge: "Fokus: Gaming & Performa",
    stock: "in-stock",
    stockText: "Ready Stock",
    pros: ["Performa ngebut di kelasnya", "Layar AMOLED 120Hz jernih"],
    cons: ["Bodi bahan plastik", "Tanpa IP rating tinggi"],
    simData: { genshin: "45 FPS (Medium)", mlbb: "90 FPS (Ultra)", pubg: "60 FPS (High)", temp: "40°C" }
  }
];

// Database Top Up Game
const topupCatalog = {
  mlbb: [
    { name: "86 Diamonds", price: 20000 },
    { name: "172 Diamonds", price: 40000 },
    { name: "257 Diamonds", price: 60000 },
    { name: "706 Diamonds", price: 160000 },
    { name: "Weekly Diamond Pass", price: 28000 }
  ],
  pubg: [
    { name: "60 UC", price: 15000 },
    { name: "325 UC", price: 75000 },
    { name: "660 UC", price: 145000 },
    { name: "1800 UC", price: 380000 }
  ],
  genshin: [
    { name: "60 Genesis Crystals", price: 16000 },
    { name: "300 Genesis Crystals", price: 79000 },
    { name: "980 Genesis Crystals", price: 249000 },
    { name: "Welkin Moon", price: 79000 }
  ],
  ff: [
    { name: "140 Diamonds", price: 20000 },
    { name: "355 Diamonds", price: 50000 },
    { name: "720 Diamonds", price: 100000 },
    { name: "1440 Diamonds", price: 200000 }
  ]
};

// State
let cart = JSON.parse(localStorage.getItem('cart')) || [];
let wishlist = JSON.parse(localStorage.getItem('wishlist')) || [];
let discount = 0;
let bundlePrice = 0;
let currentSelectedProductForSim = null;

let selectedTopupGame = 'mlbb';
let selectedTopupItem = null;

function saveToLocalStorage() {
  localStorage.setItem('cart', JSON.stringify(cart));
  localStorage.setItem('wishlist', JSON.stringify(wishlist));
}

function formatRupiah(num) {
  return 'Rp ' + num.toLocaleString('id-ID');
}

function showToast(msg) {
  const toast = document.getElementById('toast');
  toast.innerText = msg;
  toast.className = "toast show";
  setTimeout(() => { toast.className = toast.className.replace("show", ""); }, 3000);
}

// Top Up Game Logic
function openTopUpModal() {
  document.getElementById('topup-modal').style.display = 'flex';
  renderTopUpItems();
}

function closeTopUpModal() {
  document.getElementById('topup-modal').style.display = 'none';
}

function selectTopUpGame(game, event) {
  selectedTopupGame = game;
  selectedTopupItem = null;
  
  document.querySelectorAll('.topup-game-btn').forEach(btn => btn.classList.remove('active'));
  if(event) event.target.classList.add('active');

  renderTopUpItems();
  updateTopUpSummary();
}

function renderTopUpItems() {
  const grid = document.getElementById('topup-items-grid');
  const items = topupCatalog[selectedTopupGame];
  grid.innerHTML = items.map((item, index) => {
    const isSelected = selectedTopupItem && selectedTopupItem.name === item.name ? 'selected' : '';
    return `
      <div class="topup-card ${isSelected}" onclick="selectTopUpItem(${index})">
        <div class="item-name">${item.name}</div>
        <div class="item-price">${formatRupiah(item.price)}</div>
      </div>
    `;
  }).join('');
}

function selectTopUpItem(index) {
  selectedTopupItem = topupCatalog[selectedTopupGame][index];
  renderTopUpItems();
  updateTopUpSummary();
}

function updateTopUpSummary() {
  if (selectedTopupItem) {
    document.getElementById('selected-topup-item-text').innerText = `${selectedTopupGame.toUpperCase()} - ${selectedTopupItem.name}`;
    document.getElementById('selected-topup-price').innerText = formatRupiah(selectedTopupItem.price);
  } else {
    document.getElementById('selected-topup-item-text').innerText = "-";
    document.getElementById('selected-topup-price').innerText = "Rp 0";
  }
}

function checkoutTopUpWA() {
  const userId = document.getElementById('topup-userid').value.trim();
  const zoneId = document.getElementById('topup-zoneid').value.trim();

  if (!userId) return alert('Silakan masukkan User ID akun game kamu!');
  if (!selectedTopupItem) return alert('Silakan pilih nominal top up!');

  const adminNumber = "6289523423361";
  let text = `Halo GadgetStore, saya mau order Top Up Game:\n\n`;
  text += `🎮 Game: ${selectedTopupGame.toUpperCase()}\n`;
  text += `🆔 User ID: ${userId} ${zoneId ? `(${zoneId})` : ''}\n`;
  text += `💎 Nominal: ${selectedTopupItem.name}\n`;
  text += `💰 Harga: *${formatRupiah(selectedTopupItem.price)}*\n\n`;
  text += `Mohon diproses, terima kasih!`;

  window.open(`https://wa.me/${adminNumber}?text=${encodeURIComponent(text)}`, '_blank');
}

// Render Produk ke Halaman
function renderProducts(items) {
  const container = document.getElementById('product-container');
  container.innerHTML = items.map(p => {
    const isWishlist = wishlist.includes(p.name) ? 'active' : '';
    const colorsHTML = p.colors ? p.colors.map((c, i) => `<span class="swatch ${i===0?'active':''}" style="background-color:${c}"></span>`).join('') : '';

    return `
      <div class="card">
        <div class="card-header">
          <span class="stock-badge ${p.stock}">${p.stockText}</span>
          <button class="wishlist-btn ${isWishlist}" onclick="toggleWishlist('${p.name}')">❤️</button>
        </div>
        <img src="${p.image}" alt="${p.name}">
        <div class="color-swatches">${colorsHTML}</div>
        <h3>${p.name}</h3>
        <div class="rating">⭐ ${p.rating} <small>(${p.reviews} ulasan)</small></div>
        <p class="specs">${p.specs}</p>
        <span class="badge-kebutuhan">${p.badge}</span>
        <p class="price">${formatRupiah(p.price)}</p>

        <button class="btn-sim" onclick="openSimulatorModal('${p.name}')">🎮 Tes FPS & Suhu</button>
        
        <div class="pros-cons">
          <strong>Kelebihan:</strong>
          <ul>${p.pros.map(pro => `<li>${pro}</li>`).join('')}</ul>
          <strong>Kekurangan:</strong>
          <ul>${p.cons.map(con => `<li>${con}</li>`).join('')}</ul>
        </div>

        <button class="btn-buy" onclick="addToCart('${p.name}', ${p.price})">Beli Sekarang</button>
      </div>
    `;
  }).join('');
}

// Filter dan Sort
function filterAndSortProducts() {
  const search = document.getElementById('search-input').value.toLowerCase();
  const merek = document.getElementById('filter-merek').value;
  const kebutuhan = document.getElementById('filter-kebutuhan').value;
  const maxPrice = parseFloat(document.getElementById('price-range').value);
  const sortBy = document.getElementById('sort-by').value;

  document.getElementById('price-limit-text').innerText = formatRupiah(maxPrice);

  let filtered = products.filter(p => {
    const matchSearch = p.name.toLowerCase().includes(search);
    const matchMerek = merek === 'semua' || p.merek === merek;
    const matchKebutuhan = kebutuhan === 'semua' || p.kebutuhan === kebutuhan;
    const matchPrice = p.price <= maxPrice;
    return matchSearch && matchMerek && matchKebutuhan && matchPrice;
  });

  if (sortBy === 'low-high') filtered.sort((a, b) => a.price - b.price);
  if (sortBy === 'high-low') filtered.sort((a, b) => b.price - a.price);
  if (sortBy === 'name-az') filtered.sort((a, b) => a.name.localeCompare(b.name));

  renderProducts(filtered);
}

// Simulator Gaming Logic
function openSimulatorModal(name) {
  currentSelectedProductForSim = products.find(p => p.name === name);
  document.getElementById('sim-phone-name').innerText = `Simulasi Gaming: ${currentSelectedProductForSim.name}`;
  runGamingSim('genshin');
  document.getElementById('simulator-modal').style.display = 'flex';
}

function closeSimulatorModal() {
  document.getElementById('simulator-modal').style.display = 'none';
}

function runGamingSim(game) {
  if (!currentSelectedProductForSim) return;
  const sim = currentSelectedProductForSim.simData;
  if (game === 'genshin') {
    document.getElementById('sim-fps').innerText = sim.genshin;
    document.getElementById('sim-graphic').innerText = "Highest / 60 FPS";
  } else if (game === 'mlbb') {
    document.getElementById('sim-fps').innerText = sim.mlbb;
    document.getElementById('sim-graphic').innerText = "Ultra / 120 FPS";
  } else if (game === 'pubg') {
    document.getElementById('sim-fps').innerText = sim.pubg;
    document.getElementById('sim-graphic').innerText = "Smooth Extreme";
  }
  document.getElementById('sim-temp').innerText = sim.temp;
}

// Blind Test Camera Modal Logic
function openCameraModal() { document.getElementById('camera-modal').style.display = 'flex'; }
function closeCameraModal() { document.getElementById('camera-modal').style.display = 'none'; }
function moveComparisonSlider(val) {
  const beforeImg = document.querySelector('.before-img');
  beforeImg.style.width = val + '%';
}

// Wheel Spin Modal Logic
function openWheelModal() { document.getElementById('wheel-modal').style.display = 'flex'; }
function closeWheelModal() { document.getElementById('wheel-modal').style.display = 'none'; }
function spinWheel() {
  const wheel = document.getElementById('wheel');
  const btn = document.getElementById('spin-btn');
  btn.disabled = true;
  const randomDeg = Math.floor(1800 + Math.random() * 360);
  wheel.style.transform = `rotate(${randomDeg}deg)`;
  
  setTimeout(() => {
    discount = 0.15; // Diskon 15%
    document.getElementById('wheel-result').innerText = "🎉 Selamat! Kamu dapat Diskon 15% (Otomatis Terpasang)!";
    calculateTotal();
    btn.disabled = false;
  }, 3000);
}

// Smart Bundle Builder Logic
function updateBundleDiscount() {
  const tws = document.getElementById('bundle-tws').checked;
  const charger = document.getElementById('bundle-charger').checked;
  bundlePrice = (tws ? 250000 : 0) + (charger ? 150000 : 0);
  calculateTotal();
}

// Wishlist Logic
function toggleWishlist(name) {
  if (wishlist.includes(name)) {
    wishlist = wishlist.filter(item => item !== name);
    showToast(`${name} dihapus dari wishlist`);
  } else {
    wishlist.push(name);
    showToast(`${name} ditambahkan ke wishlist! ❤️`);
  }
  saveToLocalStorage();
  updateWishlistUI();
  filterAndSortProducts();
}

function updateWishlistUI() {
  document.getElementById('wishlist-count').innerText = wishlist.length;
  const container = document.getElementById('wishlist-items');
  if (wishlist.length === 0) {
    container.innerHTML = '<p class="empty-msg">Wishlist kamu masih kosong.</p>';
  } else {
    container.innerHTML = wishlist.map(name => {
      const item = products.find(p => p.name === name);
      return `
        <div class="cart-item">
          <div><strong>${item.name}</strong><br><small>${formatRupiah(item.price)}</small></div>
          <div>
            <button onclick="addToCart('${item.name}', ${item.price})">🛒 + Keranjang</button>
            <button onclick="toggleWishlist('${item.name}')">❌</button>
          </div>
        </div>
      `;
    }).join('');
  }
}

// Cart Logic
function addToCart(name, price) {
  const existing = cart.find(item => item.name === name);
  if (existing) existing.qty += 1;
  else cart.push({ name, price, qty: 1 });
  
  saveToLocalStorage();
  updateCartUI();
  showToast(`${name} ditambahkan ke keranjang! 🛒`);
}

function updateCartUI() {
  const container = document.getElementById('cart-items');
  const count = cart.reduce((sum, item) => sum + item.qty, 0);
  document.getElementById('cart-count').innerText = count;

  if (cart.length === 0) {
    container.innerHTML = '<p class="empty-msg">Keranjang kamu masih kosong.</p>';
  } else {
    container.innerHTML = cart.map((item, index) => `
      <div class="cart-item">
        <div><strong>${item.name}</strong><br><small>${formatRupiah(item.price)} x ${item.qty}</small></div>
        <div class="cart-item-actions">
          <button onclick="changeQty(${index}, -1)">-</button>
          <button onclick="changeQty(${index}, 1)">+</button>
        </div>
      </div>
    `).join('');
  }
  calculateTotal();
}

function changeQty(index, amt) {
  cart[index].qty += amt;
  if (cart[index].qty <= 0) cart.splice(index, 1);
  saveToLocalStorage();
  updateCartUI();
}

function calculateTotal() {
  const subtotal = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);
  const totalSubtotal = subtotal + bundlePrice;
  const discountAmount = totalSubtotal * discount;
  const total = totalSubtotal - discountAmount;

  document.getElementById('cart-subtotal').innerText = formatRupiah(subtotal);
  document.getElementById('cart-bundle-price').innerText = formatRupiah(bundlePrice);
  document.getElementById('cart-discount').innerText = '- ' + formatRupiah(discountAmount);
  document.getElementById('cart-total').innerText = formatRupiah(total);
}

function applyCoupon() {
  const code = document.getElementById('coupon-input').value.trim().toUpperCase();
  const msg = document.getElementById('coupon-message');
  if (code === 'HEMAT10') {
    discount = 0.1;
    msg.style.color = 'green';
    msg.innerText = 'Kupon Diskon 10% Berhasil!';
  } else {
    discount = 0;
    msg.style.color = 'red';
    msg.innerText = 'Kode tidak valid.';
  }
  calculateTotal();
}

// Checkout via WhatsApp
function checkoutWA() {
  if (cart.length === 0) return alert('Keranjang kamu kosong!');
  
  const adminNumber = "6289523423361"; 
  let text = "Halo GadgetStore, saya mau order:\n\n";
  
  cart.forEach(item => {
    text += `- ${item.name} (${item.qty}x) = ${formatRupiah(item.price * item.qty)}\n`;
  });

  if (bundlePrice > 0) {
    text += `\nAksesori Tambahan (Bundle): ${formatRupiah(bundlePrice)}\n`;
  }

  const subtotal = cart.reduce((sum, item) => sum + (item.price * item.qty), 0) + bundlePrice;
  const total = subtotal - (subtotal * discount);
  
  text += `\nTotal Bayar: *${formatRupiah(total)}*`;
  
  window.open(`https://wa.me/${adminNumber}?text=${encodeURIComponent(text)}`, '_blank');
}

// Modals Toggle
function toggleCartModal() {
  const m = document.getElementById('cart-modal');
  m.style.display = m.style.display === 'flex' ? 'none' : 'flex';
}

function toggleWishlistModal() {
  const m = document.getElementById('wishlist-modal');
  m.style.display = m.style.display === 'flex' ? 'none' : 'flex';
}

// Dark Mode Toggle
function toggleDarkMode() {
  document.body.classList.toggle('dark-mode');
  const btn = document.getElementById('theme-toggle');
  btn.innerText = document.body.classList.contains('dark-mode') ? '☀️ Light Mode' : '🌙 Dark Mode';
}

// Inisialisasi awal saat halaman dibuka
document.addEventListener('DOMContentLoaded', () => {
  renderProducts(products);
  updateCartUI();
  updateWishlistUI();
});