// js/modules/cartBadge.js
// Navbar üzerindeki sepet sayacını, cart.js'in yaydığı event'i dinleyerek günceller.

import { getCartCount } from './cart.js';

export function initCartBadge() {
  const badge = document.getElementById('cart-count');
  if (!badge) return;

  const updateBadge = () => {
    const count = getCartCount();
    badge.textContent = count;
    badge.style.display = count > 0 ? 'flex' : 'none';
  };

  updateBadge(); // sayfa ilk yüklendiğinde mevcut sepeti göster

  document.addEventListener('cart:updated', updateBadge);
}