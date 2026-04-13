/**
 * Checkit - Shop Page Script
 */

let currentPage = 1;
const ITEMS_PER_PAGE = 12;
let filteredProducts = [...PRODUCTS];
let activeCategory = 'all';
let maxPrice = 500000;
let sortBy = 'default';
let searchQuery = '';

// ?Ä?Ä?Ä URL Params ?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä
function readUrlParams() {
  const params = new URLSearchParams(window.location.search);
  const cat = params.get('category');
  const q = params.get('q');
  const filter = params.get('filter');

  if (cat) activeCategory = cat;
  if (q) searchQuery = q;
  if (filter === 'new') sortBy = 'newest';
  if (filter === 'best') sortBy = 'popular';
  if (filter === 'sale') {
    // Mark sale filter
  }
}

// ?Ä?Ä?Ä Filter & Sort ?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä
function applyFilters() {
  filteredProducts = PRODUCTS.filter(p => {
    const matchCat = activeCategory === 'all' || p.category === activeCategory;
    const matchPrice = p.price <= maxPrice;
    const matchSearch = !searchQuery || p.name.toLowerCase().includes(searchQuery.toLowerCase());
    return matchCat && matchPrice && matchSearch;
  });

  if (sortBy === 'price-asc') filteredProducts.sort((a, b) => a.price - b.price);
  else if (sortBy === 'price-desc') filteredProducts.sort((a, b) => b.price - a.price);
  else if (sortBy === 'newest') filteredProducts.sort((a, b) => b.id - a.id);
  else if (sortBy === 'popular') filteredProducts.sort((a, b) => b.reviewCount - a.reviewCount);

  currentPage = 1;
  renderProducts();
  renderPagination();
  updateCount();
}

// ?Ä?Ä?Ä Render ?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä
function renderProducts() {
  const grid = document.getElementById('shopProductsGrid');
  const empty = document.getElementById('emptyState');
  if (!grid) return;

  const start = (currentPage - 1) * ITEMS_PER_PAGE;
  const pageProducts = filteredProducts.slice(start, start + ITEMS_PER_PAGE);

  if (pageProducts.length === 0) {
    grid.innerHTML = '';
    if (empty) empty.classList.remove('hidden');
    return;
  }
  if (empty) empty.classList.add('hidden');

  grid.innerHTML = pageProducts.map(p => createProductCard(p)).join('');

  // Trigger reveal
  setTimeout(() => {
    grid.querySelectorAll('.reveal').forEach((el, i) => {
      setTimeout(() => el.classList.add('visible'), i * 60);
    });
  }, 50);
}

function createProductCard(product) {
  const discount = getDiscountPercent(product.originalPrice, product.price);
  const badgeHtml = product.badge
    ? `<span class="product-badge ${product.badge}">${
        product.badge === 'new' ? 'NEW' :
        product.badge === 'best' ? 'BEST' : `${discount}% OFF`
      }</span>`
    : '';
  const priceHtml = product.originalPrice
    ? `<span class="product-price">${formatPrice(product.price)}</span>
       <span class="product-original-price">${formatPrice(product.originalPrice)}</span>
       <span class="product-discount">${discount}%??/span>`
    : `<span class="product-price">${formatPrice(product.price)}</span>`;
  const imgHtml = product.images && product.images[0]
    ? `<img class="product-img" src="${product.images[0]}" alt="${product.name}" loading="lazy" />`
    : `<div class="product-img-placeholder">${product.emoji}</div>`;

  return `
    <div class="product-card reveal" data-id="${product.id}">
      <div class="product-img-wrap">
        ${imgHtml}
        ${badgeHtml}
        <button class="product-wishlist" data-id="${product.id}" aria-label="Ï∞úÌïòÍ∏?>??/button>
      </div>
      <div class="product-info">
        <span class="product-category">${product.categoryName}</span>
        <h3 class="product-name">${product.name}</h3>
        <div class="product-rating">
          <span class="stars-sm">${'??.repeat(Math.round(product.rating))}</span>
          <span class="rating-count">(${product.reviewCount})</span>
        </div>
        <div class="product-price-row">${priceHtml}</div>
        <div class="product-actions">
          <a href="product.html?id=${product.id}" class="btn btn-ghost btn-sm">?ÅÏÑ∏Î≥¥Í∏∞</a>
          <button class="btn btn-primary btn-sm" onclick="addToCart(${product.id})">?¥Í∏∞</button>
        </div>
      </div>
    </div>
  `;
}

function addToCart(id) {
  Cart.add(id, 1);
  showToast('?õí ?•Î∞îÍµ¨Îãà???¥Ïïò?µÎãà??');
}

function updateCount() {
  const el = document.getElementById('productCountText');
  if (el) el.textContent = filteredProducts.length;
}

// ?Ä?Ä?Ä Pagination ?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä
function renderPagination() {
  const el = document.getElementById('pagination');
  if (!el) return;
  const total = Math.ceil(filteredProducts.length / ITEMS_PER_PAGE);
  if (total <= 1) { el.innerHTML = ''; return; }

  let html = '';
  for (let i = 1; i <= total; i++) {
    html += `<button class="page-btn ${i === currentPage ? 'active' : ''}" onclick="goPage(${i})">${i}</button>`;
  }
  el.innerHTML = html;
}

function goPage(p) {
  currentPage = p;
  renderProducts();
  renderPagination();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// ?Ä?Ä?Ä Category Filter Render ?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä
function renderCategoryFilters() {
  const el = document.getElementById('categoryFilters');
  if (!el) return;
  el.innerHTML = CATEGORIES.map(cat => `
    <label class="filter-option ${activeCategory === cat.id ? 'active' : ''}" data-cat="${cat.id}">
      <input type="radio" name="category" value="${cat.id}" ${activeCategory === cat.id ? 'checked' : ''} />
      <span>${cat.icon} ${cat.name}</span>
      <span style="margin-left:auto;font-size:0.78rem;color:var(--text-faint)">${cat.count}</span>
    </label>
  `).join('');

  el.querySelectorAll('.filter-option').forEach(opt => {
    opt.addEventListener('click', () => {
      activeCategory = opt.dataset.cat;
      renderCategoryFilters();
      applyFilters();
    });
  });
}

// ?Ä?Ä?Ä Init ?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä
document.addEventListener('DOMContentLoaded', () => {
  readUrlParams();

  renderCategoryFilters();
  applyFilters();

  // Price range
  const range = document.getElementById('priceRange');
  const rangeVal = document.getElementById('priceRangeVal');
  if (range) {
    range.addEventListener('input', () => {
      maxPrice = parseInt(range.value);
      if (rangeVal) rangeVal.textContent = `??{maxPrice.toLocaleString()} ?¥Ìïò`;
      applyFilters();
    });
  }

  // Sort
  const sort = document.getElementById('sortSelect');
  if (sort) {
    sort.value = sortBy;
    sort.addEventListener('change', () => {
      sortBy = sort.value;
      applyFilters();
    });
  }

  // Filter reset
  const reset = document.getElementById('filterReset');
  if (reset) {
    reset.addEventListener('click', () => {
      activeCategory = 'all';
      maxPrice = 500000;
      sortBy = 'default';
      searchQuery = '';
      if (range) { range.value = 500000; }
      if (rangeVal) rangeVal.textContent = '??00,000 ?¥Ìïò';
      if (sort) sort.value = 'default';
      renderCategoryFilters();
      applyFilters();
    });
  }

  // View toggle
  const gridViewBtn = document.getElementById('gridView');
  const listViewBtn = document.getElementById('listView');
  const grid = document.getElementById('shopProductsGrid');
  if (gridViewBtn && listViewBtn && grid) {
    gridViewBtn.addEventListener('click', () => {
      grid.classList.remove('list-view');
      gridViewBtn.classList.add('active');
      listViewBtn.classList.remove('active');
    });
    listViewBtn.addEventListener('click', () => {
      grid.classList.add('list-view');
      listViewBtn.classList.add('active');
      gridViewBtn.classList.remove('active');
    });
  }

  // Mobile filter
  const mobileFilterBtn = document.getElementById('mobileFilterBtn');
  const sidebar = document.getElementById('shopSidebar');
  if (mobileFilterBtn && sidebar) {
    mobileFilterBtn.addEventListener('click', () => {
      sidebar.classList.toggle('mobile-open');
    });
  }

  // Wishlist
  document.addEventListener('click', e => {
    if (e.target.classList.contains('product-wishlist')) {
      e.target.classList.toggle('active');
      e.target.textContent = e.target.classList.contains('active') ? '?? : '??;
    }
  });
});
