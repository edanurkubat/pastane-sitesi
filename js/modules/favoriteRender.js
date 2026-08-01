// js/modules/favoriteRender.js
// favoriler.html sayfasında, favori ürün ID'lerine karşılık gelen
// ürünleri products.js içinden bulup listeler.

import { products } from '../data/products.js';
import { getFavorites } from './favorites.js';
import { createProductCard } from './productRender.js';

export function renderFavoritesPage() {
  const grid = document.getElementById('favorites-grid');
  const emptyState = document.getElementById('favorites-empty');
  if (!grid) return;

  const renderList = () => {
    const favoriteIds = getFavorites();
    const favoriteProducts = products.filter((p) => favoriteIds.includes(p.id));

    grid.innerHTML = '';

    if (favoriteProducts.length === 0) {
      grid.style.display = 'none';
      emptyState.style.display = 'block';
      return;
    }

    grid.style.display = 'grid';
    emptyState.style.display = 'none';

    favoriteProducts.forEach((product) => {
      grid.appendChild(createProductCard(product));
    });
  };

  renderList();

  // Bir üründen favori kaldırılınca (bu sayfadaki kalp ikonuyla) listeyi anında güncelle
  document.addEventListener('favorites:updated', renderList);
}