/**
 * YASU - Cart Page Script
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
        <div style="font-size:5rem;margin-bottom:24px">🛒</div>
        <h2 style="font-family:var(--font-display);margin-bottom:12px">장바구니가 비어있습니다</h2>
        <p style="color:var(--text-muted);margin-bottom:32px">마음에 드는 상품을 담아보세요!</p>
        <a href="shop.html" class="btn btn-primary btn-lg">쇼핑 시작하기</a>
      </div>`;
    return;
  }

  const subtotal = Cart.getSubtotal();
  const shipping = subtotal >= 50000 ? 0 : 3000;
  const total = subtotal + shipping;

  const itemsHtml = items.map(item => `
    <div class="cart-item" data-key="${item.key}">
      <div class="cart-item-img">
        ${item.image ? `<img src="${item.image}" alt="${item.name}" />` : `<span>${item.emoji || '📦'}</span>`}
      </div>
      <div class="cart-item-info">
        <div class="cart-item-name">${item.name}</div>
        <div class="cart-item-category">${item.category}</div>
        ${Object.entries(item.options || {}).map(([k,v]) => `<span style="font-size:0.8rem;color:var(--text-faint)">${k}: ${v}</span>`).join(' ')}
        <div class="cart-item-price">${formatPrice(item.price)}</div>
      </div>
      <div class="cart-item-actions">
        <div class="qty-ctrl">
          <button class="qty-btn" onclick="changeQty('${item.key}', ${item.quantity - 1})">−</button>
          <span class="qty-num">${item.quantity}</span>
          <button class="qty-btn" onclick="changeQty('${item.key}', ${item.quantity + 1})">+</button>
        </div>
        <div style="font-family:var(--font-display);font-weight:700;min-width:80px;text-align:right">${formatPrice(item.price * item.quantity)}</div>
        <button class="cart-item-remove" onclick="removeItem('${item.key}')" aria-label="삭제">✕ 삭제</button>
      </div>
    </div>`).join('');

  layout.innerHTML = `
    <div class="cart-items-section">
      <div class="cart-items-header" style="display:flex;justify-content:space-between;align-items:center">
        <h3>상품 (${items.length})</h3>
        <button onclick="clearAll()" style="font-size:0.82rem;color:var(--text-faint);padding:6px;transition:color 0.2s" onmouseover="this.style.color='var(--secondary)'" onmouseout="this.style.color='var(--text-faint)'">전체 삭제</button>
      </div>
      ${itemsHtml}
    </div>
    <div class="cart-summary">
      <h3>주문 요약</h3>
      <div class="summary-row"><span>상품 합계</span><span>${formatPrice(subtotal)}</span></div>
      <div class="summary-row"><span>배송비</span><span>${shipping === 0 ? '<span style="color:var(--success)">무료</span>' : formatPrice(shipping)}</span></div>
      ${shipping > 0 ? `<div style="font-size:0.78rem;color:var(--text-faint);text-align:right;margin-top:-6px">₩50,000 이상 구매 시 무료 배송</div>` : ''}
      <div class="summary-row total"><span>총 결제금액</span><span style="color:var(--primary-light)">${formatPrice(total)}</span></div>
      <button class="btn btn-primary btn-lg checkout-btn" onclick="checkout()">결제하기</button>
      <a href="shop.html" class="btn btn-ghost" style="width:100%;justify-content:center;margin-top:10px">쇼핑 계속하기</a>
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
  showToast('상품이 삭제되었습니다.');
  renderCart();
}

function clearAll() {
  if (confirm('장바구니를 모두 비울까요?')) {
    Cart.clear();
    renderCart();
  }
}

function checkout() {
  showToast('💳 결제 페이지는 준비 중입니다!', 'success');
}
