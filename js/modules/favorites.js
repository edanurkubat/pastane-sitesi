// js/modules/favorites.js
// Favori ürünleri localStorage üzerinden yönetir.
// Diğer modüller (productRender, navbar vb.) bu fonksiyonları import ederek kullanır.

import { getFromStorage, saveToStorage } from '../utils/storage.js';

const STORAGE_KEY = 'eva_favorites';

export function getFavorites() {
  return getFromStorage(STORAGE_KEY, []);
}

export function isFavorite(productId) {
  return getFavorites().includes(productId);
}

export function toggleFavorite(productId) {
  const favorites = getFavorites();
  const index = favorites.indexOf(productId);

  if (index === -1) {
    favorites.push(productId);
  } else {
    favorites.splice(index, 1);
  }

  saveToStorage(STORAGE_KEY, favorites);
  document.dispatchEvent(new CustomEvent('favorites:updated', { detail: favorites }));
  return favorites.includes(productId); // yeni durumu geri döndür (true/false)
}