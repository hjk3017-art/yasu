/**
 * Checkit - Product Detail Page
 */

document.addEventListener('DOMContentLoaded', () => {
  const params = new URLSearchParams(window.location.search);
  const productId = parseInt(params.get('id'));
  const product = getProductById(productId);

  if (!product) {
    document.getElementById('productDetailLayout').innerHTML = `
      <div style="text-align:center;padding:80px 0;grid-column:1/-1">
        <div style="font-size:4rem;margin-bottom:20px">?òï</div>
        <h2>?ÅÌíà??Ï∞æÏùÑ ???ÜÏäµ?àÎã§</h2>
        <a href="shop.html" class="btn btn-primary" style="margin-top:24px">?ºÌïë Í≥ÑÏÜç?òÍ∏∞</a>
      </div>`;
    return;
  }

  // Page title
  document.title = `${product.name} ??Checkit`;
  const breadcrumb = document.getElementById('productBreadcrumb');
  if (breadcrumb) breadcrumb.textContent = product.name;

  // ?Ä?Ä?Ä Render Detail Layout ?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä
  let selectedQty = 1;
  let selectedOptions = {};

  const imgHtml = product.images && product.images[0]
    ? product.images.map(src => `<img src="${src}" alt="${product.name}" />`).join('')
    : `<div class="gallery-main-placeholder">${product.emoji}</div>`;

  const thumbHtml = product.images && product.images.length > 1
    ? product.images.map((src, i) => `
        <div class="gallery-thumb ${i === 0 ? 'active' : ''}" data-index="${i}">
          <img src="${src}" alt="?¥Î?ÏßÄ ${i + 1}" />
        </div>`).join('')
    : `<div class="gallery-thumb active"><span style="font-size:1.5rem">${product.emoji}</span></div>`;

  const discount = getDiscountPercent(product.originalPrice, product.price);
  const priceHtml = product.originalPrice
    ? `<span class="product-detail-price">${formatPrice(product.price)}</span>
       <span class="product-detail-original">${formatPrice(product.originalPrice)}</span>
       <span class="product-discount" style="font-size:1.1rem;font-weight:800">${discount}% OFF</span>`
    : `<span class="product-detail-price">${formatPrice(product.price)}</span>`;

  const optionHtml = Object.entries(product.options || {}).map(([key, values]) => `
    <div class="product-option-group">
      <div class="option-label">${key}</div>
      <div class="option-btns">
        ${values.map(v => `
          <button class="option-btn" data-opt-key="${key}" data-opt-val="${v}">${v}</button>`).join('')}
      </div>
    </div>`).join('');

  document.getElementById('productDetailLayout').innerHTML = `
    <div class="product-gallery">
      <div class="gallery-main" id="galleryMain">${imgHtml}</div>
      <div class="gallery-thumbs" id="galleryThumbs">${thumbHtml}</div>
    </div>
    <div class="product-detail-info">
      <span class="product-detail-category">${product.categoryName}</span>
      <h1 class="product-detail-name">${product.name}</h1>
      <div class="product-detail-rating">
        <span class="stars" style="font-size:1rem">${'??.repeat(Math.round(product.rating))}</span>
        <span style="font-size:0.85rem;color:var(--text-muted)">${product.rating} (${product.reviewCount}Í∞?Íµ¨Îß§ ?ÑÍ∏∞)</span>
      </div>
      <div style="display:flex;align-items:baseline;gap:12px;flex-wrap:wrap">${priceHtml}</div>
      <p class="product-detail-desc">${product.description}</p>
      ${optionHtml}
      <div class="qty-row">
        <span class="option-label">?òÎüâ</span>
        <div class="qty-ctrl">
          <button class="qty-btn" id="qtyMinus">??/button>
          <span class="qty-num" id="qtyNum">1</span>
          <button class="qty-btn" id="qtyPlus">+</button>
        </div>
      </div>
      <div class="product-cta">
        <button class="btn btn-primary btn-lg" id="addToCartBtn">
          ?õí ?•Î∞îÍµ¨Îãà ?¥Í∏∞
        </button>
        <button class="btn btn-ghost btn-lg" id="buyNowBtn">Î∞îÎ°ú Íµ¨Îß§</button>
      </div>
      <div style="font-size:0.82rem;color:var(--text-faint);display:flex;gap:20px;flex-wrap:wrap;padding-top:8px">
        <span>?¨Í≥†: ${product.stock > 0 ? `${product.stock}Í∞??®Ïùå` : '?àÏ†à'}</span>
        <span>Î¨¥Î£å Î∞òÌíà 30???¥ÎÇ¥</span>
      </div>
    </div>
  `;

  // Gallery thumb click
  document.getElementById('galleryThumbs')?.querySelectorAll('.gallery-thumb').forEach((thumb, i) => {
    thumb.addEventListener('click', () => {
      document.querySelectorAll('.gallery-thumb').forEach(t => t.classList.remove('active'));
      thumb.classList.add('active');
      if (product.images && product.images[i]) {
        document.getElementById('galleryMain').innerHTML = `<img src="${product.images[i]}" alt="${product.name}" />`;
      }
    });
  });

  // Qty controls
  document.getElementById('qtyMinus')?.addEventListener('click', () => {
    if (selectedQty > 1) {
      selectedQty--;
      document.getElementById('qtyNum').textContent = selectedQty;
    }
  });
  document.getElementById('qtyPlus')?.addEventListener('click', () => {
    if (selectedQty < product.stock) {
      selectedQty++;
      document.getElementById('qtyNum').textContent = selectedQty;
    }
  });

  // Options
  document.querySelectorAll('.option-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll(`.option-btn[data-opt-key="${btn.dataset.optKey}"]`).forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      selectedOptions[btn.dataset.optKey] = btn.dataset.optVal;
    });
  });

  // Add to cart
  document.getElementById('addToCartBtn')?.addEventListener('click', () => {
    Cart.add(product.id, selectedQty, selectedOptions);
    showToast(`?õí ${product.name}??Î•? ?•Î∞îÍµ¨Îãà???¥Ïïò?µÎãà??`);
  });

  // Buy now
  document.getElementById('buyNowBtn')?.addEventListener('click', () => {
    Cart.add(product.id, selectedQty, selectedOptions);
    window.location.href = 'cart.html';
  });

  // ?Ä?Ä?Ä Reviews ?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä
  const reviewCount = document.getElementById('reviewCount');
  const reviewTotal = document.getElementById('reviewTotal');
  const avgScore = document.getElementById('avgScore');
  const avgStars = document.getElementById('avgStars');

  function renderReviews() {
    const reviews = product.reviews || [];
    if (reviewCount) reviewCount.textContent = reviews.length;
    if (reviewTotal) reviewTotal.textContent = reviews.length;
    if (avgScore) {
      const avg = reviews.length ? (reviews.reduce((s, r) => s + r.rating, 0) / reviews.length).toFixed(1) : '0.0';
      avgScore.textContent = avg;
    }
    if (avgStars) avgStars.textContent = reviews.length ? '??.repeat(Math.round(parseFloat(avgScore.textContent))) : '?Ü‚òÜ?Ü‚òÜ??;

    const list = document.getElementById('reviewsList');
    if (list) {
      list.innerHTML = reviews.length ? reviews.map(r => `
        <div class="review-item">
          <div class="review-header">
            <span class="reviewer-name">${r.name}</span>
            <span class="stars" style="font-size:0.9rem">${'??.repeat(r.rating)}</span>
            <span class="review-date">${r.date}</span>
          </div>
          <p class="review-text">${r.text}</p>
        </div>`).join('')
        : '<p style="color:var(--text-faint);text-align:center;padding:32px">?ÑÏßÅ Î¶¨Î∑∞Í∞Ä ?ÜÏäµ?àÎã§. Ï≤?Î¶¨Î∑∞Î•??®Í≤®Î≥¥ÏÑ∏??</p>';
    }
  }

  renderReviews();

  // Star rating
  let selectedRating = 5;
  const starRating = document.getElementById('starRating');
  if (starRating) {
    const stars = starRating.querySelectorAll('span');
    stars.forEach(star => {
      star.addEventListener('click', () => {
        selectedRating = parseInt(star.dataset.val);
        updateStarDisplay();
      });
    });
    function updateStarDisplay() {
      stars.forEach(s => {
        s.style.color = parseInt(s.dataset.val) <= selectedRating ? 'var(--accent)' : 'var(--text-faint)';
      });
    }
    updateStarDisplay();
  }

  // Review form
  document.getElementById('reviewForm')?.addEventListener('submit', e => {
    e.preventDefault();
    const name = document.getElementById('reviewName').value.trim() || '?µÎ™Ö';
    const text = document.getElementById('reviewText').value.trim();
    if (!text) return;
    const review = {
      name,
      rating: selectedRating,
      text,
      date: new Date().toLocaleDateString('ko-KR'),
    };
    product.reviews.unshift(review);
    product.reviewCount = product.reviews.length;
    renderReviews();
    e.target.reset();
    selectedRating = 5;
    if (starRating) starRating.querySelectorAll('span').forEach(s => s.style.color = 'var(--accent)');
    showToast('??Î¶¨Î∑∞Í∞Ä ?±Î°ù?òÏóà?µÎãà??');
  });

  // ?Ä?Ä?Ä Tabs ?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä
  document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
      document.querySelectorAll('.tab-content').forEach(c => c.classList.remove('active'));
      btn.classList.add('active');
      document.getElementById(`tab-${btn.dataset.tab}`)?.classList.add('active');
    });
  });

  // Product description
  const descEl = document.getElementById('productDescription');
  if (descEl) descEl.innerHTML = `<p>${product.description}</p>`;

  // ?Ä?Ä?Ä Related Products ?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä?Ä
  const relatedGrid = document.getElementById('relatedGrid');
  if (relatedGrid) {
    const related = getRelatedProducts(product, 4);
    relatedGrid.innerHTML = related.length
      ? related.map(p => `
        <div class="product-card reveal" data-id="${p.id}">
          <div class="product-img-wrap">
            ${p.images && p.images[0] ? `<img class="product-img" src="${p.images[0]}" alt="${p.name}" />` : `<div class="product-img-placeholder">${p.emoji}</div>`}
          </div>
          <div class="product-info">
            <span class="product-category">${p.categoryName}</span>
            <h3 class="product-name">${p.name}</h3>
            <div class="product-price-row"><span class="product-price">${formatPrice(p.price)}</span></div>
            <div class="product-actions">
              <a href="product.html?id=${p.id}" class="btn btn-ghost btn-sm">Î≥¥Í∏∞</a>
              <button class="btn btn-primary btn-sm" onclick="Cart.add(${p.id},1);showToast('?õí ?¥Ïïò?µÎãà??')">?¥Í∏∞</button>
            </div>
          </div>
        </div>`).join('')
      : '<p style="color:var(--text-faint);text-align:center;padding:40px;grid-column:1/-1">Í¥Ä???ÅÌíà???ÜÏäµ?àÎã§.</p>';

    setTimeout(() => {
      relatedGrid.querySelectorAll('.reveal').forEach((el, i) => {
        setTimeout(() => el.classList.add('visible'), i * 80);
      });
    }, 100);
  }
});
