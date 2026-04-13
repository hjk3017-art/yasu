/**
 * Checkit - Cart Module
 * localStorage ê¸°ë°˜ ?¥ë°”êµ¬ë‹ˆ ê´€ë¦? */

const Cart = (() => {
  const CART_KEY = 'checkit_cart';

  function getAll() {
    try {
      return JSON.parse(localStorage.getItem(CART_KEY)) || [];
    } catch {
      return [];
    }
  }

  function save(items) {
    localStorage.setItem(CART_KEY, JSON.stringify(items));
    updateCartBadge();
  }

  function add(productId, quantity = 1, options = {}) {
    const items = getAll();
    const key = productId + '-' + JSON.stringify(options);
    const existing = items.find(i => i.key === key);
    if (existing) {
      existing.quantity += quantity;
    } else {
      const product = getProductById(productId);
      if (!product) return false;
      items.push({
        key,
        productId,
        name: product.name,
        price: product.price,
        emoji: product.emoji,
        category: product.categoryName,
        quantity,
        options,
      });
    }
    save(items);
    return true;
  }

  function remove(key) {
    const items = getAll().filter(i => i.key !== key);
    save(items);
  }

  function updateQty(key, qty) {
    const items = getAll();
    const item = items.find(i => i.key === key);
    if (item) {
      item.quantity = Math.max(1, qty);
      save(items);
    }
  }

  function clear() {
    localStorage.removeItem(CART_KEY);
    updateCartBadge();
  }

  function getTotalItems() {
    return getAll().reduce((sum, i) => sum + i.quantity, 0);
  }

  function getSubtotal() {
    return getAll().reduce((sum, i) => sum + i.price * i.quantity, 0);
  }

  function updateCartBadge() {
    const badge = document.getElementById('cartCount');
    if (badge) {
      const count = getTotalItems();
      badge.textContent = count;
      badge.style.display = count > 0 ? 'flex' : 'none';
    }
  }

  return { getAll, add, remove, updateQty, clear, getTotalItems, getSubtotal, updateCartBadge };
})();

// ?€?€?€ Toast ?€?€?€?€?€?€?€?€?€?€?€?€?€?€?€?€?€?€?€?€?€?€?€?€?€?€?€?€?€?€?€?€?€?€?€?€?€?€?€?€?€?€?€?€?€?€?€?€?€?€
function showToast(message, type = 'success', duration = 2800) {
  const toast = document.getElementById('toast');
  if (!toast) return;
  toast.textContent = message;
  toast.className = `toast show ${type}`;
  clearTimeout(toast._timer);
  toast._timer = setTimeout(() => {
    toast.className = 'toast';
  }, duration);
}

// ?€?€?€ ê³µí†µ Header & Nav ë¡œì§ ?€?€?€?€?€?€?€?€?€?€?€?€?€?€?€?€?€?€?€?€?€?€?€?€?€?€?€?€?€?€?€?€?€?€
document.addEventListener('DOMContentLoaded', () => {
  // Cart badge
  Cart.updateCartBadge();

  // Header scroll effect
  const header = document.getElementById('header');
  if (header) {
    window.addEventListener('scroll', () => {
      header.classList.toggle('scrolled', window.scrollY > 20);
    });
  }

  // Hamburger menu
  const menuToggle = document.getElementById('menuToggle');
  const nav = document.getElementById('nav');
  if (menuToggle && nav) {
    menuToggle.addEventListener('click', () => {
      menuToggle.classList.toggle('open');
      nav.classList.toggle('open');
    });
    nav.querySelectorAll('.nav-link').forEach(link => {
      link.addEventListener('click', () => {
        menuToggle.classList.remove('open');
        nav.classList.remove('open');
      });
    });
  }

  // Search bar
  const searchToggle = document.getElementById('searchToggle');
  const searchBar = document.getElementById('searchBar');
  const searchClose = document.getElementById('searchClose');
  const searchInput = document.getElementById('searchInput');
  if (searchToggle && searchBar) {
    searchToggle.addEventListener('click', () => {
      searchBar.classList.toggle('open');
      if (searchBar.classList.contains('open') && searchInput) {
        setTimeout(() => searchInput.focus(), 100);
      }
    });
    if (searchClose) searchClose.addEventListener('click', () => searchBar.classList.remove('open'));
    if (searchInput) {
      searchInput.addEventListener('keydown', e => {
        if (e.key === 'Enter') {
          const q = searchInput.value.trim();
          if (q) window.location.href = `shop.html?q=${encodeURIComponent(q)}`;
        }
        if (e.key === 'Escape') searchBar.classList.remove('open');
      });
    }
  }

  // Newsletter
  const form = document.getElementById('newsletterForm');
  if (form) {
    form.addEventListener('submit', e => {
      e.preventDefault();
      showToast('?Ž‰ ?´ìŠ¤?ˆí„° êµ¬ë…???„ë£Œ?˜ì—ˆ?µë‹ˆ??');
      form.reset();
    });
  }

  // Intersection Observer reveal
  const revealEls = document.querySelectorAll('.reveal');
  if (revealEls.length) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry, i) => {
        if (entry.isIntersecting) {
          setTimeout(() => entry.target.classList.add('visible'), i * 80);
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1 });
    revealEls.forEach(el => observer.observe(el));
  }
});
