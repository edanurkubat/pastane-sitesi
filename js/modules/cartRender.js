// js/modules/cartRender.js
// Sepet sayfasındaki ürün listesini ve toplam tutarı render eder.

import { getCart, removeFromCart, updateQuantity, getCartTotal } from './cart.js';

function formatPrice(price) {
  return `${price.toLocaleString('tr-TR')} ₺`;
}

function createCartRow(item) {
  const row = document.createElement('div');
  row.className = 'cart-item';

  row.innerHTML = `
    <img src="${item.image}" alt="${item.name}" class="cart-item__image">

    <div class="cart-item__info">
      <h4>${item.name}</h4>
      <span class="cart-item__price">${formatPrice(item.price)}</span>
    </div>

    <div class="quantity-selector">
      <button class="cart-qty-minus" aria-label="Azalt">−</button>
      <span>${item.quantity}</span>
      <button class="cart-qty-plus" aria-label="Artır">+</button>
    </div>

    <span class="cart-item__subtotal">${formatPrice(item.price * item.quantity)}</span>

    <button class="cart-item__remove" aria-label="Ürünü kaldır">
      <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 6h18M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2m3 0-1 14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2L4 6h16z"/></svg>
    </button>
  `;

  row.querySelector('.cart-qty-minus').addEventListener('click', () => {
    updateQuantity(item.id, item.quantity - 1);
  });

  row.querySelector('.cart-qty-plus').addEventListener('click', () => {
    updateQuantity(item.id, item.quantity + 1);
  });

  row.querySelector('.cart-item__remove').addEventListener('click', () => {
    removeFromCart(item.id);
  });

  return row;
}

function renderCart() {
  const list = document.getElementById('cart-list');
  const emptyState = document.getElementById('cart-empty');
  const summary = document.getElementById('cart-summary');
  const totalEl = document.getElementById('cart-total');

  if (!list) return;

  const cart = getCart();
  list.innerHTML = '';

  if (cart.length === 0) {
    emptyState.style.display = 'block';
    summary.style.display = 'none';
    return;
  }

  emptyState.style.display = 'none';
  summary.style.display = 'flex';

  cart.forEach((item) => list.appendChild(createCartRow(item)));
  totalEl.textContent = formatPrice(getCartTotal());
}

export function initCartPage() {
  renderCart();
  // Sepet her değiştiğinde (bu sayfadaki miktar butonları dahil) yeniden render et
  document.addEventListener('cart:updated', renderCart);
}