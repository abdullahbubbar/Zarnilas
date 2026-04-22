const products = [
  { id:1, name:"Butterfly Anja", category:"bracelet", categoryLabel:"Bracelet", image:"assets/jwellery/categories/bracelets S.Steel/Butterfly Anja.png", price:700, oldPrice:null, badge:"New", desc:"Stainless steel bracelet with a polished finish for everyday styling.", isNew:true },
  { id:2, name:"Celestial Layered Anja", category:"bracelet", categoryLabel:"Bracelet", image:"assets/jwellery/categories/bracelets S.Steel/Celestial Layered Anja.jpeg", price:500, oldPrice:null, badge:"New", desc:"Stainless steel bracelet with a polished finish for everyday styling.", isNew:true },
  { id:3, name:"Crystal Link Elegance Bracelet", category:"bracelet", categoryLabel:"Bracelet", image:"assets/jwellery/categories/bracelets S.Steel/Crystal Link Elegance Bracele.png", price:750, oldPrice:null, badge:"New", desc:"Stainless steel bracelet with a polished finish for everyday styling.", isNew:true },
  { id:4, name:"Dainty Anja", category:"bracelet", categoryLabel:"Bracelet", image:"assets/jwellery/categories/bracelets S.Steel/Dainty Anja.png", price:500, oldPrice:null, badge:"New", desc:"Stainless steel bracelet with a polished finish for everyday styling.", isNew:true },
  { id:5, name:"Dainty Charm Gold Bracelet", category:"bracelet", categoryLabel:"Bracelet", image:"assets/jwellery/categories/bracelets S.Steel/Dainty Charm Gold Bracelet.png", price:500, oldPrice:null, badge:"New", desc:"Stainless steel bracelet with a polished finish for everyday styling.", isNew:true },
  { id:6, name:"Floral Charm Drop Bracelet", category:"bracelet", categoryLabel:"Bracelet", image:"assets/jwellery/categories/bracelets S.Steel/Floral Charm Drop Bracelet.png", price:750, oldPrice:null, badge:"New", desc:"Stainless steel bracelet with a polished finish for everyday styling.", isNew:true },
  { id:7, name:"Flower Anja", category:"bracelet", categoryLabel:"Bracelet", image:"assets/jwellery/categories/bracelets S.Steel/Flower Anja.png", price:700, oldPrice:null, badge:"New", desc:"Stainless steel bracelet with a polished finish for everyday styling.", isNew:true },
  { id:8, name:"Golden Bead Cascade Bangles", category:"bracelet", categoryLabel:"Bracelet", image:"assets/jwellery/categories/bracelets S.Steel/Golden Bead Cascade bangles.jpeg", price:800, oldPrice:null, badge:"New", desc:"Stainless steel bracelet with a polished finish for everyday styling.", isNew:true },
  { id:9, name:"Luxe Logo Statement Bracelet", category:"bracelet", categoryLabel:"Bracelet", image:"assets/jwellery/categories/bracelets S.Steel/Luxe Logo Statement Bracelet.png", price:750, oldPrice:null, badge:"New", desc:"Stainless steel bracelet with a polished finish for everyday styling.", isNew:true },
  { id:10, name:"Midnight Heart Anja", category:"bracelet", categoryLabel:"Bracelet", image:"assets/jwellery/categories/bracelets S.Steel/Midnight Heart Anja.png", price:700, oldPrice:null, badge:"New", desc:"Stainless steel bracelet with a polished finish for everyday styling.", isNew:true },
  { id:11, name:"Minimal Nail Gold Bracelet", category:"bracelet", categoryLabel:"Bracelet", image:"assets/jwellery/categories/bracelets S.Steel/Minimal Nail Gold Bracelet.png", price:650, oldPrice:null, badge:"New", desc:"Stainless steel bracelet with a polished finish for everyday styling.", isNew:true },
  { id:12, name:"Noir Luxe Cuff Bracelet", category:"bracelet", categoryLabel:"Bracelet", image:"assets/jwellery/categories/bracelets S.Steel/Noir Luxe Cuff Bracelet.png", price:650, oldPrice:null, badge:"New", desc:"Stainless steel bracelet with a polished finish for everyday styling.", isNew:true },
  { id:13, name:"Royal Weave Gold Bracelet", category:"bracelet", categoryLabel:"Bracelet", image:"assets/jwellery/categories/bracelets S.Steel/Royal Weave Gold Bracelet.png", price:750, oldPrice:null, badge:"New", desc:"Stainless steel bracelet with a polished finish for everyday styling.", isNew:true },
  { id:14, name:"Silver Blossom Charm Bangles", category:"bracelet", categoryLabel:"Bracelet", image:"assets/jwellery/categories/bracelets S.Steel/Silver Blossom Charm Bangles.png", price:650, oldPrice:null, badge:"New", desc:"Stainless steel bracelet with a polished finish for everyday styling.", isNew:true },
  { id:15, name:"Star Charm Layer Bracelet", category:"bracelet", categoryLabel:"Bracelet", image:"assets/jwellery/categories/bracelets S.Steel/Star Charm Layer Bracelet.png", price:750, oldPrice:null, badge:"New", desc:"Stainless steel bracelet with a polished finish for everyday styling.", isNew:true },
  { id:16, name:"Swan Sparkle Open Cuff", category:"bracelet", categoryLabel:"Bracelet", image:"assets/jwellery/categories/bracelets S.Steel/Swan Sparkle Open Cuff.png", price:650, oldPrice:null, badge:"New", desc:"Stainless steel bracelet with a polished finish for everyday styling.", isNew:true },
  { id:17, name:"Textured Gold Classic Bracelet", category:"bracelet", categoryLabel:"Bracelet", image:"assets/jwellery/categories/bracelets S.Steel/Textured Gold Classic Bracelet.png", price:750, oldPrice:null, badge:"New", desc:"Stainless steel bracelet with a polished finish for everyday styling.", isNew:true },
  { id:18, name:"Vintage Coin Charm Bracelet", category:"bracelet", categoryLabel:"Bracelet", image:"assets/jwellery/categories/bracelets S.Steel/Vintage Coin Charm Bracele.png", price:650, oldPrice:null, badge:"New", desc:"Stainless steel bracelet with a polished finish for everyday styling.", isNew:true },
  { id:19, name:"White Heart Anja", category:"bracelet", categoryLabel:"Bracelet", image:"assets/jwellery/categories/bracelets S.Steel/White Heart Anja.png", price:700, oldPrice:null, badge:"New", desc:"Stainless steel bracelet with a polished finish for everyday styling.", isNew:true },
  { id:20, name:"Black Clover Stud Earrings", category:"earring", categoryLabel:"Earring", image:"assets/jwellery/categories/Earrings S.Steel/Black Clover Stud Earrings.png", price:200, oldPrice:null, badge:"New", desc:"Stainless steel earrings designed to add a neat sparkle to your look.", isNew:true },
  { id:21, name:"Classic Diamond Cut Hoops", category:"earring", categoryLabel:"Earring", image:"assets/jwellery/categories/Earrings S.Steel/Classic Diamond Cut Hoops.jpeg", price:350, oldPrice:null, badge:"New", desc:"Stainless steel earrings designed to add a neat sparkle to your look.", isNew:true },
  { id:22, name:"Crystal Heart Hoop Earrings", category:"earring", categoryLabel:"Earring", image:"assets/jwellery/categories/Earrings S.Steel/Crystal Heart Hoop Earrings.png", price:350, oldPrice:null, badge:"New", desc:"Stainless steel earrings designed to add a neat sparkle to your look.", isNew:true },
  { id:23, name:"Luxe Crystal Oval Hoops", category:"earring", categoryLabel:"Earring", image:"assets/jwellery/categories/Earrings S.Steel/Luxe Crystal Oval Hoops.jpeg", price:350, oldPrice:null, badge:"New", desc:"Stainless steel earrings designed to add a neat sparkle to your look.", isNew:true },
  { id:24, name:"Marble Clover Stud Earrings", category:"earring", categoryLabel:"Earring", image:"assets/jwellery/categories/Earrings S.Steel/Marble Clover Stud Earrings.png", price:200, oldPrice:null, badge:"New", desc:"Stainless steel earrings designed to add a neat sparkle to your look.", isNew:true },
  { id:25, name:"Ocean Breeze Silk Roses", category:"bouquet", categoryLabel:"Bouquet", image:"assets/jwellery/categories/Forever bouquet/Ocean Breeze Silk Roses.jpeg", price:850, oldPrice:null, badge:"New", desc:"Forever bouquet arrangement, perfect for gifting and special moments.", isNew:true },
  { id:26, name:"Pink Forever Bouquet", category:"bouquet", categoryLabel:"Bouquet", image:"assets/jwellery/categories/Forever bouquet/Pink Forever Bouquet.jpeg", price:800, oldPrice:null, badge:"New", desc:"Forever bouquet arrangement, perfect for gifting and special moments.", isNew:true },
  { id:27, name:"Black Enamel Heart Necklace", category:"necklace", categoryLabel:"Necklace", image:"assets/jwellery/categories/necklaces S.Steel/Black Enamel Heart Necklace.png", price:650, oldPrice:null, badge:"New", desc:"Stainless steel necklace set with a graceful design for casual and festive wear.", isNew:true },
  { id:28, name:"Blue Cat-Eye Sphere Pendant", category:"necklace", categoryLabel:"Necklace", image:"assets/jwellery/categories/necklaces S.Steel/Blue Cat-Eye Sphere Pendant.png", price:550, oldPrice:null, badge:"New", desc:"Stainless steel necklace set with a graceful design for casual and festive wear.", isNew:true },
  { id:29, name:"Bow-Knot Necklace", category:"necklace", categoryLabel:"Necklace", image:"assets/jwellery/categories/necklaces S.Steel/Bow-Knot Necklace.png", price:750, oldPrice:null, badge:"New", desc:"Stainless steel necklace set with a graceful design for casual and festive wear.", isNew:true },
  { id:30, name:"Crescent Moon & Butterfly Pendant", category:"necklace", categoryLabel:"Necklace", image:"assets/jwellery/categories/necklaces S.Steel/Crescent Moon & Butterfly Pendant.jpeg", price:750, oldPrice:null, badge:"New", desc:"Stainless steel necklace set with a graceful design for casual and festive wear.", isNew:true },
  { id:31, name:"Crystal Pave Halo Set", category:"necklace", categoryLabel:"Necklace", image:"assets/jwellery/categories/necklaces S.Steel/Crystal Pavé Halo Set.png", price:800, oldPrice:null, badge:"New", desc:"Stainless steel necklace set with a graceful design for casual and festive wear.", isNew:true },
  { id:32, name:"Emerald-Cut Purple Crystal Set", category:"necklace", categoryLabel:"Necklace", image:"assets/jwellery/categories/necklaces S.Steel/Emerald-Cut Purple Crystal Set.png", price:800, oldPrice:null, badge:"New", desc:"Stainless steel necklace set with a graceful design for casual and festive wear.", isNew:true },
  { id:33, name:"Floral Gold Pendant", category:"necklace", categoryLabel:"Necklace", image:"assets/jwellery/categories/necklaces S.Steel/Floral Gold Pendant.png", price:600, oldPrice:null, badge:"New", desc:"Stainless steel necklace set with a graceful design for casual and festive wear.", isNew:true },
  { id:34, name:"Green Crystal Tassel Necklace", category:"necklace", categoryLabel:"Necklace", image:"assets/jwellery/categories/necklaces S.Steel/Green Crystal Tassel Necklace.png", price:650, oldPrice:null, badge:"New", desc:"Stainless steel necklace set with a graceful design for casual and festive wear.", isNew:true },
  { id:35, name:"Infinity Symbol Necklace", category:"necklace", categoryLabel:"Necklace", image:"assets/jwellery/categories/necklaces S.Steel/Infinity Symbol Necklace.jpeg", price:750, oldPrice:null, badge:"New", desc:"Stainless steel necklace set with a graceful design for casual and festive wear.", isNew:true },
  { id:36, name:"Minimalist Cube Pendant", category:"necklace", categoryLabel:"Necklace", image:"assets/jwellery/categories/necklaces S.Steel/Minimalist Cube Pendant.png", price:750, oldPrice:null, badge:"New", desc:"Stainless steel necklace set with a graceful design for casual and festive wear.", isNew:true },
  { id:37, name:"Mother of Pearl Heart Necklace", category:"necklace", categoryLabel:"Necklace", image:"assets/jwellery/categories/necklaces S.Steel/Mother of Pearl Heart Necklace.png", price:650, oldPrice:null, badge:"New", desc:"Stainless steel necklace set with a graceful design for casual and festive wear.", isNew:true },
  { id:38, name:"Open Gold Oval Locket (2)", category:"necklace", categoryLabel:"Necklace", image:"assets/jwellery/categories/necklaces S.Steel/Open Gold Oval Locket (2).png", price:1500, oldPrice:null, badge:"New", desc:"Stainless steel necklace set with a graceful design for casual and festive wear.", isNew:true },
  { id:39, name:"Open Gold Oval Locket (3)", category:"necklace", categoryLabel:"Necklace", image:"assets/jwellery/categories/necklaces S.Steel/Open Gold Oval Locket (3).png", price:1500, oldPrice:null, badge:"New", desc:"Stainless steel necklace set with a graceful design for casual and festive wear.", isNew:true },
  { id:40, name:"Open Gold Oval Locket", category:"necklace", categoryLabel:"Necklace", image:"assets/jwellery/categories/necklaces S.Steel/Open Gold Oval Locket.png", price:1500, oldPrice:null, badge:"New", desc:"Stainless steel necklace set with a graceful design for casual and festive wear.", isNew:true },
  { id:41, name:"Oval Amethyst Drop Necklace", category:"necklace", categoryLabel:"Necklace", image:"assets/jwellery/categories/necklaces S.Steel/Oval Amethyst Drop Necklace.png", price:550, oldPrice:null, badge:"New", desc:"Stainless steel necklace set with a graceful design for casual and festive wear.", isNew:true },
  { id:42, name:"Pink Crystal Clover Set", category:"necklace", categoryLabel:"Necklace", image:"assets/jwellery/categories/necklaces S.Steel/Pink Crystal Clover Set.png", price:800, oldPrice:null, badge:"New", desc:"Stainless steel necklace set with a graceful design for casual and festive wear.", isNew:true },
  { id:43, name:"Sparkling Whale Tail Pendant", category:"necklace", categoryLabel:"Necklace", image:"assets/jwellery/categories/necklaces S.Steel/Sparkling Whale Tail Pendant.png", price:750, oldPrice:null, badge:"New", desc:"Stainless steel necklace set with a graceful design for casual and festive wear.", isNew:true },
  { id:44, name:"Square Black Onyx Pendant", category:"necklace", categoryLabel:"Necklace", image:"assets/jwellery/categories/necklaces S.Steel/Square Black Onyx Pendant.png", price:600, oldPrice:null, badge:"New", desc:"Stainless steel necklace set with a graceful design for casual and festive wear.", isNew:true },
  { id:45, name:"Traditional Butterfly Set", category:"necklace", categoryLabel:"Necklace", image:"assets/jwellery/categories/necklaces S.Steel/Traditional Butterfly Set.png", price:500, oldPrice:null, badge:"New", desc:"Stainless steel necklace set with a graceful design for casual and festive wear.", isNew:true },
  { id:46, name:"Traditional Geometric Crown Set", category:"necklace", categoryLabel:"Necklace", image:"assets/jwellery/categories/necklaces S.Steel/Traditional Geometric Crown Set.png", price:500, oldPrice:null, badge:"New", desc:"Stainless steel necklace set with a graceful design for casual and festive wear.", isNew:true },
  { id:47, name:"Turquoise Oval Pendant", category:"necklace", categoryLabel:"Necklace", image:"assets/jwellery/categories/necklaces S.Steel/Turquoise Oval Pendant.png", price:550, oldPrice:null, badge:"New", desc:"Stainless steel necklace set with a graceful design for casual and festive wear.", isNew:true },
  { id:48, name:"Amber Princess Cut Ring", category:"ring", categoryLabel:"Ring", image:"assets/jwellery/categories/rings/Amber Princess Cut Ring.png", price:250, oldPrice:null, badge:"New", desc:"Elegant ring with a stylish statement design for daily and occasion wear.", isNew:true },
  { id:49, name:"Blush Pink Charm Ring", category:"ring", categoryLabel:"Ring", image:"assets/jwellery/categories/rings/Blush Pink Charm Ring.png", price:250, oldPrice:null, badge:"New", desc:"Elegant ring with a stylish statement design for daily and occasion wear.", isNew:true },
  { id:50, name:"Crystal Bloom Statement Ring", category:"ring", categoryLabel:"Ring", image:"assets/jwellery/categories/rings/Crystal Bloom Statement Ring.png", price:250, oldPrice:null, badge:"New", desc:"Elegant ring with a stylish statement design for daily and occasion wear.", isNew:true },
  { id:51, name:"Midnight Queen Ring", category:"ring", categoryLabel:"Ring", image:"assets/jwellery/categories/rings/Midnight Queen Ring.png", price:250, oldPrice:null, badge:"New", desc:"Elegant ring with a stylish statement design for daily and occasion wear.", isNew:true },
  { id:52, name:"Rose Sparkle Infinity Ring", category:"ring", categoryLabel:"Ring", image:"assets/jwellery/categories/rings/Rose Sparkle Infinity Ring.png", price:300, oldPrice:null, badge:"New", desc:"Elegant ring with a stylish statement design for daily and occasion wear.", isNew:true },
  { id:53, name:"Silver Crown Diamond Ring", category:"ring", categoryLabel:"Ring", image:"assets/jwellery/categories/rings/Silver Crown Diamond Ring.png", price:300, oldPrice:null, badge:"New", desc:"Elegant ring with a stylish statement design for daily and occasion wear.", isNew:true },
  { id:54, name:"Black Stone Elegance Ring", category:"ring", categoryLabel:"Ring", image:"assets/jwellery/categories/stainless steel rings/Black Stone Elegance Ring.png", price:500, oldPrice:null, badge:"New", desc:"Elegant ring with a stylish statement design for daily and occasion wear.", isNew:true },
  { id:55, name:"Clover Luxe Band", category:"ring", categoryLabel:"Ring", image:"assets/jwellery/categories/stainless steel rings/Clover Luxe Band.png", price:500, oldPrice:null, badge:"New", desc:"Elegant ring with a stylish statement design for daily and occasion wear.", isNew:true },
  { id:56, name:"Golden Pearl Duo Ring", category:"ring", categoryLabel:"Ring", image:"assets/jwellery/categories/stainless steel rings/Golden Pearl Duo Ring.png", price:500, oldPrice:null, badge:"New", desc:"Elegant ring with a stylish statement design for daily and occasion wear.", isNew:true },
  { id:57, name:"Honeycomb Gold Statement Ring", category:"ring", categoryLabel:"Ring", image:"assets/jwellery/categories/stainless steel rings/Honeycomb Gold Statement Ring.png", price:500, oldPrice:null, badge:"New", desc:"Elegant ring with a stylish statement design for daily and occasion wear.", isNew:true },
  { id:58, name:"Minimal Pearl Glow Ring", category:"ring", categoryLabel:"Ring", image:"assets/jwellery/categories/stainless steel rings/Minimal Pearl Glow Ring.png", price:500, oldPrice:null, badge:"New", desc:"Elegant ring with a stylish statement design for daily and occasion wear.", isNew:true },
  { id:59, name:"Royal Mesh Gold Ring", category:"ring", categoryLabel:"Ring", image:"assets/jwellery/categories/stainless steel rings/Royal Mesh Gold Ring.png", price:500, oldPrice:null, badge:"New", desc:"Elegant ring with a stylish statement design for daily and occasion wear.", isNew:true },
  { id:60, name:"RoseBouquet", category:"bouquet", categoryLabel:"Bouquet", image:"assets/jwellery/categories/Forever bouquet/RoseBouquet.png", price:650, oldPrice:null, badge:"New", desc:"Forever bouquet arrangement, perfect for gifting and special moments.", isNew:true },
  { id:61, name:"RoseGlow", category:"bouquet", categoryLabel:"Bouquet", image:"assets/jwellery/categories/Forever bouquet/RoseGlow.jpeg", price:250, oldPrice:null, badge:"New", desc:"Forever bouquet arrangement, perfect for gifting and special moments.", isNew:true },
];

const soldProductIds = new Set([2, 3, 4, 5, 6, 9, 10, 11, 15, 16, 17, 21, 22, 29, 35, 41, 50, 51]);

let cart = [];
let currentCategory = 'all';
let currentMaxPrice = 1500;
let wishlist = new Set();
let activeProductId = null;
const bankIban = 'PK67TMFB0000000093360370';
let selectedProvince = '';
const deliveryCharges = {
  sindh: 250,
  punjab: 300,
  kpk: 300,
  balochistan: 300
};

function getWishlistProducts() {
  return products.filter(p => wishlist.has(p.id));
}

function renderProducts(list) {
  const grid = document.getElementById('productsGrid');
  if (!list.length) {
    grid.innerHTML = `<div style="grid-column:1/-1;text-align:center;padding:3rem;color:#a07850;font-size:14px;letter-spacing:2px;">No products found in this category.</div>`;
    return;
  }
  grid.innerHTML = list.map(p => `
    <div class="product-card" onclick="openProductModal(${p.id})">
      ${p.badge ? `<div class="product-badge ${p.badge.toLowerCase()}">${p.badge}</div>` : ''}
      <div class="product-img">
        <img src="${p.image}" alt="${p.name}" class="${p.isSold ? 'is-sold' : ''}">
        <button class="wishlist-btn ${wishlist.has(p.id)?'liked':''}" onclick="event.stopPropagation();toggleWishlist(${p.id},this)" title="Wishlist">
          ${wishlist.has(p.id)?'&#10084;':'&#9825;'}
        </button>
      </div>
      <div class="product-info">
        <p class="product-category">${p.categoryLabel}</p>
        <p class="product-name">${p.name}</p>
        <p class="product-desc">${p.desc}</p>
        <div class="product-footer">
          <div>
            <span class="price">PKR ${p.price.toLocaleString()}</span>
            ${p.oldPrice ? `<span class="price-old">PKR ${p.oldPrice.toLocaleString()}</span>` : ''}
          </div>
          <button class="add-to-cart ${p.isSold ? 'disabled' : ''}" ${p.isSold ? 'disabled' : ''} onclick="event.stopPropagation();addToCart(${p.id})">${p.isSold ? 'Sold' : 'Add +'}</button>
        </div>
      </div>
    </div>
  `).join('');
}

function openProductModal(id) {
  const p = products.find(x => x.id === id);
  if (!p) return;

  activeProductId = id;
  document.getElementById('productModalInner').innerHTML = `
    <div class="product-modal-visual">
      <img src="${p.image}" alt="${p.name}">
    </div>
    <div class="product-modal-content">
      <p class="product-modal-category">${p.categoryLabel}</p>
      <h3 class="product-modal-title">${p.name}</h3>
      <p class="product-modal-desc">${p.desc}</p>
      <div class="product-modal-price">
        <strong>PKR ${p.price.toLocaleString()}</strong>
        ${p.oldPrice ? `<span class="price-old">PKR ${p.oldPrice.toLocaleString()}</span>` : ''}
      </div>
      <div class="product-modal-meta">
        <div class="product-meta-box">
          <span>Collection</span>
          <strong>${p.categoryLabel}</strong>
        </div>
        <div class="product-meta-box">
          <span>Status</span>
          <strong>${p.isSold ? 'Sold Out' : (p.badge || (p.isNew ? 'New Arrival' : 'Signature Piece'))}</strong>
        </div>
      </div>
      <div class="product-modal-actions">
        <button class="btn-primary ${p.isSold ? 'disabled' : ''}" ${p.isSold ? 'disabled' : ''} onclick="addToCart(${p.id})">${p.isSold ? 'Sold Out' : 'Add to Cart'}</button>
        <button class="btn-outline" onclick="toggleWishlistFromModal(${p.id})">${wishlist.has(p.id) ? 'Remove Wishlist' : 'Add to Wishlist'}</button>
      </div>
    </div>
  `;
  document.getElementById('productModalOverlay').classList.add('open');
  document.getElementById('productModal').classList.add('open');
}

function closeProductModal() {
  activeProductId = null;
  document.getElementById('productModalOverlay').classList.remove('open');
  document.getElementById('productModal').classList.remove('open');
}

function getFiltered() {
  return products.filter(p =>
    (currentCategory === 'all' || p.category === currentCategory) &&
    p.price <= currentMaxPrice
  );
}

products.forEach(product => {
  if (soldProductIds.has(product.id)) {
    product.isSold = true;
    product.badge = 'Sold';
    product.isNew = false;
  }
});

function filterCategory(cat, btn) {
  currentCategory = cat;
  document.querySelectorAll('.category-btn').forEach(b => b.classList.remove('active'));
  if (btn) btn.classList.add('active');
  const labels = {all:'All Collections',necklace:'Necklaces',bracelet:'Bracelets',earring:'Earrings',ring:'Rings',bouquet:'Bouquets'};
  document.getElementById('sectionLabel').textContent = labels[cat] || 'All Collections';
  const mobileCategorySelect = document.getElementById('mobileCategorySelect');
  if (mobileCategorySelect && mobileCategorySelect.value !== cat) {
    mobileCategorySelect.value = cat;
  }
  renderProducts(getFiltered());
}

function filterPrice(val) {
  currentMaxPrice = parseInt(val);
  document.getElementById('priceDisplay').textContent = 'PKR ' + parseInt(val).toLocaleString();
  renderProducts(getFiltered());
}

function sortProducts(order) {
  let list = getFiltered();
  if (order === 'low') list.sort((a,b) => a.price - b.price);
  else if (order === 'high') list.sort((a,b) => b.price - a.price);
  else if (order === 'new') list.sort((a,b) => (b.isNew?1:0) - (a.isNew?1:0));
  renderProducts(list);
}

function handleMobileSort(order) {
  if (!order) {
    renderProducts(getFiltered());
    return;
  }
  sortProducts(order);
}

function toggleWishlist(id, btn) {
  if (wishlist.has(id)) {
    wishlist.delete(id);
    btn.innerHTML = '&#9825;';
    btn.classList.remove('liked');
  } else {
    wishlist.add(id);
    btn.innerHTML = '&#10084;';
    btn.classList.add('liked');
  }
  updateWishlistUI();
}

function toggleWishlistFromModal(id) {
  if (wishlist.has(id)) wishlist.delete(id);
  else wishlist.add(id);

  renderProducts(getFiltered());
  updateWishlistUI();
  if (activeProductId === id) openProductModal(id);
}

function addToCart(id) {
  const p = products.find(x => x.id === id);
  const existing = cart.find(x => x.id === id);
  if (existing) existing.qty++;
  else cart.push({...p, qty:1});
  updateCartUI();
  showNotif(`\u2713 ${p.name} added to cart!`);
}

function removeFromCart(id) {
  cart = cart.filter(x => x.id !== id);
  updateCartUI();
}

function showBankDetails() {
  if (!selectedProvince || !deliveryCharges[selectedProvince]) {
    showNotif('Please select your province first.');
    const provinceSelect = document.getElementById('provinceSelect');
    if (provinceSelect) provinceSelect.focus();
    return;
  }
  const paymentEl = document.getElementById('bankPayment');
  if (!paymentEl) return;
  paymentEl.classList.add('open');
  showNotif('Bank details opened below checkout.');
}

function setProvince(province) {
  selectedProvince = province;
  updateCartUI();
}

function copyIban() {
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(bankIban)
      .then(() => showNotif('IBAN copied successfully.'))
      .catch(() => fallbackCopyIban());
    return;
  }
  fallbackCopyIban();
}

function fallbackCopyIban() {
  const tempInput = document.createElement('input');
  tempInput.value = bankIban;
  document.body.appendChild(tempInput);
  tempInput.select();
  document.execCommand('copy');
  document.body.removeChild(tempInput);
  showNotif('IBAN copied successfully.');
}

function updateCartUI() {
  const itemsTotal = cart.reduce((s,x) => s + x.price * x.qty, 0);
  const deliveryCharge = deliveryCharges[selectedProvince] || 0;
  const total = itemsTotal + deliveryCharge;
  document.getElementById('cartCount').textContent = cart.reduce((s,x)=>s+x.qty,0);
  document.getElementById('itemsTotal').textContent = 'PKR ' + itemsTotal.toLocaleString();
  document.getElementById('deliveryCharge').textContent = deliveryCharge
    ? 'PKR ' + deliveryCharge.toLocaleString()
    : 'Select province';
  document.getElementById('cartTotal').textContent = 'PKR ' + total.toLocaleString();

  const itemsEl = document.getElementById('cartItems');
  const footerEl = document.getElementById('cartFooter');
  const paymentEl = document.getElementById('bankPayment');
  const provinceSelect = document.getElementById('provinceSelect');
  const deliveryHelp = document.getElementById('deliveryHelp');

  if (provinceSelect && provinceSelect.value !== selectedProvince) {
    provinceSelect.value = selectedProvince;
  }
  if (deliveryHelp) {
    deliveryHelp.textContent = selectedProvince
      ? `Delivery charges for ${selectedProvince.charAt(0).toUpperCase() + selectedProvince.slice(1)}: PKR ${deliveryCharge.toLocaleString()}`
      : 'Sindh: PKR 250, Punjab/KPK/Balochistan: PKR 300';
  }

  if (!cart.length) {
    itemsEl.innerHTML = `<div class="cart-empty"><span class="big-emoji">Cart</span><p>Your cart is empty</p><p style="font-size:12px;margin-top:8px;letter-spacing:2px;">Add some beautiful pieces!</p></div>`;
    footerEl.style.display = 'none';
    if (paymentEl) paymentEl.classList.remove('open');
  } else {
    itemsEl.innerHTML = cart.map(x => `
      <div class="cart-item">
        <div class="cart-item-emoji"><img src="${x.image}" alt="${x.name}"></div>
        <div class="cart-item-info">
          <p class="cart-item-name">${x.name} ${x.qty > 1 ? `x${x.qty}` : ''}</p>
          <p class="cart-item-price">PKR ${(x.price * x.qty).toLocaleString()}</p>
        </div>
        <button class="cart-item-remove" onclick="removeFromCart(${x.id})">X</button>
      </div>
    `).join('');
    footerEl.style.display = 'block';
  }
}

function updateWishlistUI() {
  const wishlistItems = getWishlistProducts();
  const countEl = document.getElementById('wishlistCount');
  const itemsEl = document.getElementById('wishlistItems');

  if (countEl) countEl.textContent = wishlistItems.length;
  if (!itemsEl) return;

  if (!wishlistItems.length) {
    itemsEl.innerHTML = `<div class="cart-empty"><span class="big-emoji">Wish</span><p>Your wishlist is empty</p><p style="font-size:12px;margin-top:8px;letter-spacing:2px;">Tap the heart on any item to save it here.</p></div>`;
    return;
  }

  itemsEl.innerHTML = wishlistItems.map(item => `
    <div class="cart-item">
      <div class="cart-item-emoji"><img src="${item.image}" alt="${item.name}"></div>
      <div class="cart-item-info">
        <p class="cart-item-name">${item.name}</p>
        <p class="cart-item-price">PKR ${item.price.toLocaleString()}</p>
        <div class="wishlist-item-actions">
          <button class="add-to-cart" onclick="addToCart(${item.id})">Add to Cart</button>
          <button class="btn-outline" onclick="toggleWishlistFromPanel(${item.id})">Remove</button>
        </div>
      </div>
    </div>
  `).join('');
}

function toggleWishlistFromPanel(id) {
  if (wishlist.has(id)) wishlist.delete(id);
  else wishlist.add(id);

  renderProducts(getFiltered());
  updateWishlistUI();
  if (activeProductId === id) openProductModal(id);
}

function openCart() {
  closeWishlist();
  document.getElementById('cartOverlay').classList.add('open');
  document.getElementById('cartPanel').classList.add('open');
}
function closeCart() {
  document.getElementById('cartOverlay').classList.remove('open');
  document.getElementById('cartPanel').classList.remove('open');
}

function openWishlist() {
  closeCart();
  updateWishlistUI();
  document.getElementById('wishlistOverlay').classList.add('open');
  document.getElementById('wishlistPanel').classList.add('open');
}

function closeWishlist() {
  document.getElementById('wishlistOverlay').classList.remove('open');
  document.getElementById('wishlistPanel').classList.remove('open');
}

function showNotif(msg) {
  const el = document.getElementById('notif');
  el.textContent = msg;
  el.classList.add('show');
  setTimeout(() => el.classList.remove('show'), 2500);
}

// INIT
renderProducts(products);
updateCartUI();
updateWishlistUI();


