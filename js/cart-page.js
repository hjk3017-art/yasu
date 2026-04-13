/**
 * Checkit - Cart Page Script
 */

document.addEventListener('DOMContentLoaded', () => {
  renderCart();
});

function renderCart() {
  const layout = document.getElementById('cartLayout');
  const items = Cart.getAll();

  if (items.length === 0) {
    layout.innerHTML = `
      <div class="cart-empty-state" style="grid-column:1/-1;text-align:center;padding:100px 0">
        <div style="font-size:5rem;margin-bottom:24px">?›’</div>
        <h2 style="font-family:var(--font-display);margin-bottom:12px">?¥ë°”êµ¬ë‹ˆê°€ ë¹„ì–´?ˆìŠµ?ˆë‹¤</h2>
        <p style="color:var(--text-muted);margin-bottom:32px">ë§ˆìŒ???œëŠ” ?í’ˆ???´ì•„ë³´ì„¸??</p>
        <a href="shop.html" class="btn btn-primary btn-lg">?¼í•‘ ?œì‘?˜ê¸°</a>
      </div>`;
    return;
  }

  const subtotal = Cart.getSubtotal();
  const shipping = subtotal >= 50000 ? 0 : 3000;
  const total = subtotal + shipping;

  const itemsHtml = items.map(item => `
    <div class="cart-item" data-key="${item.key}">
      <div class="cart-item-img">
        ${item.image ? `<img src="${item.image}" alt="${item.name}" />` : `<span>${item.emoji || '?“¦'}</span>`}
      </div>
      <div class="cart-item-info">
        <div class="cart-item-name">${item.name}</div>
        <div class="cart-item-category">${item.category}</div>
        ${Object.entries(item.options || {}).map(([k,v]) => `<span style="font-size:0.8rem;color:var(--text-faint)">${k}: ${v}</span>`).join(' ')}
        <div class="cart-item-price">${formatPrice(item.price)}</div>
      </div>
      <div class="cart-item-actions">
        <div class="qty-ctrl">
          <button class="qty-btn" onclick="changeQty('${item.key}', ${item.quantity - 1})">??/button>
          <span class="qty-num">${item.quantity}</span>
          <button class="qty-btn" onclick="changeQty('${item.key}', ${item.quantity + 1})">+</button>
        </div>
        <div style="font-family:var(--font-display);font-weight:700;min-width:80px;text-align:right">${formatPrice(item.price * item.quantity)}</div>
        <button class="cart-item-remove" onclick="removeItem('${item.key}')" aria-label="?? œ">???? œ</button>
      </div>
    </div>`).join('');

  layout.innerHTML = `
    <div class="cart-items-section">
      <div class="cart-items-header" style="display:flex;justify-content:space-between;align-items:center">
        <h3>?í’ˆ (${items.length})</h3>
        <button onclick="clearAll()" style="font-size:0.82rem;color:var(--text-faint);padding:6px;transition:color 0.2s" onmouseover="this.style.color='var(--secondary)'" onmouseout="this.style.color='var(--text-faint)'">?„ì²´ ?? œ</button>
      </div>
      ${itemsHtml}
    </div>
    <div class="cart-summary">
      <h3>ì£¼ë¬¸ ?”ì•½</h3>
      <div class="summary-row"><span>?í’ˆ ?©ê³„</span><span>${formatPrice(subtotal)}</span></div>
      <div class="summary-row"><span>ë°°ì†¡ë¹?/span><span>${shipping === 0 ? '<span style="color:var(--success)">ë¬´ë£Œ</span>' : formatPrice(shipping)}</span></div>
      ${shipping > 0 ? `<div style="font-size:0.78rem;color:var(--text-faint);text-align:right;margin-top:-6px">??0,000 ?´ìƒ êµ¬ë§¤ ??ë¬´ë£Œ ë°°ì†¡</div>` : ''}
      <div class="summary-row total"><span>ì´?ê²°ì œê¸ˆì•¡</span><span style="color:var(--primary-light)">${formatPrice(total)}</span></div>
      <button class="btn btn-primary btn-lg checkout-btn" onclick="checkout()">ê²°ì œ?˜ê¸°</button>
      <a href="shop.html" class="btn btn-ghost" style="width:100%;justify-content:center;margin-top:10px">?¼í•‘ ê³„ì†?˜ê¸°</a>
    </div>
  `;
}

function changeQty(key, qty) {
  if (qty < 1) return;
  Cart.updateQty(key, qty);
  renderCart();
}

function removeItem(key) {
  Cart.remove(key);
  showToast('?í’ˆ???? œ?˜ì—ˆ?µë‹ˆ??');
  renderCart();
}

function clearAll() {
  if (confirm('?¥ë°”êµ¬ë‹ˆë¥?ëª¨ë‘ ë¹„ìš¸ê¹Œìš”?')) {
    Cart.clear();
    renderCart();
  }
}

function checkout() {
  showToast('?’³ ê²°ì œ ?˜ì´ì§€??ì¤€ë¹?ì¤‘ì…?ˆë‹¤!', 'success');
}
