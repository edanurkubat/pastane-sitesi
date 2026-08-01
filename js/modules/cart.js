// js/modules/cart.js
// Sepet mantığını (ekleme, çıkarma, miktar güncelleme) ve
// localStorage senkronizasyonunu yönetir.

import { getFromStorage, saveToStorage } from '../utils/storage.js';

const STORAGE_KEY = 'eva_cart';

export function getCart() {
  return getFromStorage(STORAGE_KEY, []);
}

function saveCart(cart) {
  saveToStorage(STORAGE_KEY, cart);
  document.dispatchEvent(new CustomEvent('cart:updated', { detail: cart }));
}

export function addToCart(product, quantity = 1) {
  const cart = getCart();
  const existing = cart.find((item) => item.id === product.id);

  if (existing) {
    existing.quantity += quantity;
  } else {
    cart.push({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      quantity
    });
  }

  saveCart(cart);
}

export function removeFromCart(productId) {
  const cart = getCart().filter((item) => item.id !== productId);
  saveCart(cart);
}

export function updateQuantity(productId, quantity) {
  const cart = getCart();
  const item = cart.find((item) => item.id === productId);
  if (!item) return;

  if (quantity <= 0) {
    removeFromCart(productId);
    return;
  }

  item.quantity = quantity;
  saveCart(cart);
}

export function getCartTotal() {
  return getCart().reduce((total, item) => total + item.price * item.quantity, 0);
}

export function getCartCount() {
  return getCart().reduce((count, item) => count + item.quantity, 0);
}

export function clearCart() {
  saveCart([]);
}