/**
 * Checkit - Main Page Script
 */

// ?Ä?Ä?Ä Product Card HTML ?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä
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
        <button class="product-wishlist" data-id="${product.id}" aria-label="Ï∞úÌïòÍ∏? title="Ï∞úÌïòÍ∏?>??/button>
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
          <button class="btn btn-primary btn-sm" onclick="addToCartFromCard(${product.id})">?¥Í∏∞</button>
        </div>
      </div>
    </div>
  `;
}

function addToCartFromCard(id) {
  const ok = Cart.add(id, 1);
  if (ok) showToast('?õí ?•Î∞îÍµ¨Îãà???¥Ïïò?µÎãà??');
}

// ?Ä?Ä?Ä Category Card HTML ?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä
function createCategoryCard(cat) {
  return `
    <a href="shop.html?category=${cat.id}" class="category-card reveal">
      <div class="category-icon">${cat.icon}</div>
      <div class="category-name">${cat.name}</div>
      <div class="category-count">${cat.count}Í∞??ÅÌíà</div>
    </a>
  `;
}

// ?Ä?Ä?Ä Particles ?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä
function initParticles() {
  const container = document.getElementById('particles');
  if (!container) return;
  for (let i = 0; i < 18; i++) {
    const el = document.createElement('div');
    el.className = 'particle';
    const size = Math.random() * 60 + 20;
    el.style.cssText = `
      width: ${size}px;
      height: ${size}px;
      left: ${Math.random() * 100}%;
      animation-duration: ${Math.random() * 15 + 10}s;
      animation-delay: ${Math.random() * 10}s;
    `;
    container.appendChild(el);
  }
}

// ?Ä?Ä?Ä Main Init ?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä
document.addEventListener('DOMContentLoaded', () => {
  initParticles();

  // Render categories
  const catGrid = document.getElementById('categoriesGrid');
  if (catGrid) {
    catGrid.innerHTML = CATEGORIES.filter(c => c.id !== 'all').map(createCategoryCard).join('');
  }

  // Render featured products
  const featuredGrid = document.getElementById('featuredGrid');
  if (featuredGrid) {
    const products = getFeaturedProducts(4);
    featuredGrid.innerHTML = products.length
      ? products.map(createProductCard).join('')
      : '<p style="color:var(--text-faint);text-align:center;padding:40px">?ÅÌíà??Ï∂îÍ???Ï£ºÏÑ∏??/p>';
  }

  // Render new arrivals
  const newGrid = document.getElementById('newArrivalsGrid');
  if (newGrid) {
    const products = getNewProducts(4);
    newGrid.innerHTML = products.length
      ? products.map(createProductCard).join('')
      : '<p style="color:var(--text-faint);text-align:center;padding:40px">?†ÏÉÅ?àÏùÑ Ï∂îÍ???Ï£ºÏÑ∏??/p>';
  }

  // Intersection Observer reveal (after dynamic render)
  setTimeout(() => {
    const revealEls = document.querySelectorAll('.reveal:not(.visible)');
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry, i) => {
        if (entry.isIntersecting) {
          setTimeout(() => entry.target.classList.add('visible'), i * 80);
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08 });
    revealEls.forEach(el => observer.observe(el));
  }, 100);

  // Wishlist toggle
  document.addEventListener('click', e => {
    if (e.target.classList.contains('product-wishlist')) {
      e.preventDefault();
      e.target.classList.toggle('active');
      e.target.textContent = e.target.classList.contains('active') ? '?? : '??;
    }
  });
});
