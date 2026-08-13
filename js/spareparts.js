import { qs, qsa } from './utils/helpers.js';

const CART_KEY = 'spareCart';

let products = [];
let activeFilter = 'all';

function formatPrice(n) {
  return n.toLocaleString('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  });
}

function getCart() {
  try {
    return JSON.parse(localStorage.getItem(CART_KEY)) || {};
  } catch {
    return {};
  }
}

function setCart(cart) {
  try {
    localStorage.setItem(CART_KEY, JSON.stringify(cart));
  } catch {}
  updateCartUI();
}

function cartCount() {
  return Object.values(getCart()).reduce((sum, qty) => sum + qty, 0);
}

/* ---- Toast ---- */
let toastTimer;
function showToast(msg) {
  const el = qs('[data-toast]');
  if (!el) return;
  el.textContent = msg;
  el.classList.add('is-visible');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove('is-visible'), 2200);
}

/* ---- Catalog: filters + grid ---- */
function renderFilters() {
  const bar = qs('[data-parts-filter]');
  if (!bar) return;
  const cats = ['all', ...new Set(products.map((p) => p.category))];
  bar.innerHTML = cats
    .map(
      (c) => `
      <button class="chip${c === activeFilter ? ' is-active' : ''}" data-filter="${c}">
        ${c === 'all' ? 'All Parts' : c}
      </button>`
    )
    .join('');
  bar.querySelectorAll('[data-filter]').forEach((btn) => {
    btn.addEventListener('click', () => {
      activeFilter = btn.dataset.filter;
      renderFilters();
      renderGrid();
    });
  });
}

function renderGrid() {
  const grid = qs('[data-spare-grid]');
  if (!grid) return;

  const list =
    activeFilter === 'all'
      ? products
      : products.filter((p) => p.category === activeFilter);

  if (!list.length) {
    grid.innerHTML = '<p class="empty-state">No parts in this category yet.</p>';
    return;
  }

  grid.innerHTML = list
    .map(
      (p) => `
      <article class="spare-card reveal">
        <div class="spare-card__media">
          ${p.badge ? `<span class="spare-card__badge">${p.badge}</span>` : ''}
          <img src="${p.image}" alt="${p.name}" loading="lazy" width="800" height="560">
        </div>
        <div class="spare-card__body">
          <span class="spare-card__category">${p.category}</span>
          <h3 class="spare-card__name">${p.name}</h3>
          <p class="spare-card__desc">${p.desc}</p>
          <div class="spare-card__footer">
            <span class="spare-card__price">${formatPrice(p.price)}</span>
            <button class="btn btn--primary btn--sm" data-add="${p.id}">Add to cart</button>
          </div>
        </div>
      </article>`
    )
    .join('');

  grid.querySelectorAll('[data-add]').forEach((btn) => {
    btn.addEventListener('click', () => addToCart(btn.dataset.add));
  });
}

/* ---- Cart ---- */
function addToCart(id) {
  const part = products.find((p) => p.id === id);
  if (!part) return;
  const cart = getCart();
  cart[id] = (cart[id] || 0) + 1;
  setCart(cart);
  showToast(`${part.name} added to cart`);
}

function changeQty(id, delta) {
  const cart = getCart();
  if (!cart[id]) return;
  cart[id] += delta;
  if (cart[id] <= 0) delete cart[id];
  setCart(cart);
  renderCartItems();
}

function removeItem(id) {
  const cart = getCart();
  delete cart[id];
  setCart(cart);
  renderCartItems();
}

function subtotal() {
  const cart = getCart();
  return Object.entries(cart).reduce((sum, [id, qty]) => {
    const part = products.find((p) => p.id === id);
    return sum + (part ? part.price * qty : 0);
  }, 0);
}

function renderCartItems() {
  const list = qs('[data-cart-items]');
  if (!list) return;

  const cart = getCart();
  const ids = Object.keys(cart);

  if (!ids.length) {
    list.innerHTML = '<p class="cart-empty">Your cart is empty.</p>';
    const totalEl = qs('[data-cart-total]');
    if (totalEl) totalEl.textContent = formatPrice(0);
    return;
  }

  list.innerHTML = ids
    .map((id) => {
      const part = products.find((p) => p.id === id);
      if (!part) return '';
      return `
      <div class="cart-item">
        <img src="${part.image}" alt="${part.name}" width="72" height="48" loading="lazy">
        <div class="cart-item__info">
          <span class="cart-item__name">${part.name}</span>
          <span class="cart-item__price">${formatPrice(part.price)}</span>
        </div>
        <div class="cart-item__qty">
          <button data-dec="${id}" aria-label="Decrease quantity">&#8722;</button>
          <span>${cart[id]}</span>
          <button data-inc="${id}" aria-label="Increase quantity">+</button>
        </div>
        <button class="cart-item__remove" data-remove="${id}" aria-label="Remove item">&times;</button>
      </div>`;
    })
    .join('');

  const totalEl = qs('[data-cart-total]');
  if (totalEl) totalEl.textContent = formatPrice(subtotal());

  list.querySelectorAll('[data-inc]').forEach((b) =>
    b.addEventListener('click', () => changeQty(b.dataset.inc, 1))
  );
  list.querySelectorAll('[data-dec]').forEach((b) =>
    b.addEventListener('click', () => changeQty(b.dataset.dec, -1))
  );
  list.querySelectorAll('[data-remove]').forEach((b) =>
    b.addEventListener('click', () => removeItem(b.dataset.remove))
  );
}

function updateCartUI() {
  const el = qs('[data-cart-count]');
  if (el) el.textContent = String(cartCount());
}

/* ---- Drawer ---- */
function openCart() {
  const drawer = qs('[data-cart-drawer]');
  const backdrop = qs('[data-cart-backdrop]');
  renderCartItems();
  drawer?.classList.add('is-open');
  drawer?.setAttribute('aria-hidden', 'false');
  if (backdrop) backdrop.hidden = false;
  document.body.classList.add('cart-open');
}

function closeCart() {
  const drawer = qs('[data-cart-drawer]');
  const backdrop = qs('[data-cart-backdrop]');
  drawer?.classList.remove('is-open');
  drawer?.setAttribute('aria-hidden', 'true');
  if (backdrop) backdrop.hidden = true;
  document.body.classList.remove('cart-open');
}

function initCartDrawer() {
  qs('[data-cart-open]')?.addEventListener('click', openCart);
  qs('[data-cart-close]')?.addEventListener('click', closeCart);
  qs('[data-cart-backdrop]')?.addEventListener('click', closeCart);
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeCart();
  });
}

function initCheckout() {
  qs('[data-checkout]')?.addEventListener('click', () => {
    if (!cartCount()) {
      showToast('Your cart is empty');
      return;
    }
    showToast(`Order total ${formatPrice(subtotal())} — checkout is a demo for now.`);
  });
}

/* ---- Boot ---- */
async function init() {
  const grid = qs('[data-spare-grid]');
  try {
    const res = await fetch(`${import.meta.env.BASE_URL}data/parts.json`);
    products = await res.json();
  } catch (err) {
    console.error('Could not load parts.json', err);
    if (grid) grid.innerHTML = '<p>Parts catalog is temporarily unavailable. Please refresh.</p>';
    return;
  }
  renderFilters();
  renderGrid();
  updateCartUI();
}

document.addEventListener('DOMContentLoaded', () => {
  initCartDrawer();
  initCheckout();
  init();
});
