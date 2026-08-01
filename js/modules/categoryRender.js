// js/modules/categoryRender.js
// Kategori verisini alıp DOM'a kart olarak basar.

import { categories } from '../data/categories.js';

function createCategoryCard(category) {
  const card = document.createElement('a');
  card.href = `kategori.html?slug=${category.slug}`;
  card.className = 'category-card reveal';
  card.dataset.reveal = 'up';

  card.innerHTML = `
    <img src="${category.image}" alt="${category.name}" loading="lazy">
    <div class="category-card__overlay">
      <span class="category-card__name">${category.name}</span>
    </div>
  `;

  return card;
}

export function renderCategories() {
  const grid = document.getElementById('categories-grid');
  if (!grid) return;

  categories.forEach((category) => {
    grid.appendChild(createCategoryCard(category));
  });
}