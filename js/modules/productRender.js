// js/modules/productRender.js
// Ürün verisini kart HTML'ine dönüştürür ve favoriler/sepet modülleriyle bağlar.

import { products } from '../data/products.js';
import { isFavorite, toggleFavorite } from './favorites.js';
import { addToCart } from './cart.js';

function formatPrice(price) {
  return `${price.toLocaleString('tr-TR')} ₺`;
}

export function createProductCard(product) {
  const card = document.createElement('div');
  card.className = 'product-card';
  card.dataset.category = product.category;
  card.dataset.name = product.name.toLocaleLowerCase('tr-TR');

  const favActive = isFavorite(product.id) ? 'active' : '';
  const discountBadge = product.oldPrice
    ? `<span class="product-card__badge product-card__badge--sale">İndirim</span>`
    : '';

  card.innerHTML = `
    <a href="urun-detay.html?slug=${product.slug}" class="product-card__image-wrap">
      <img src="${product.image}" alt="${product.name}" loading="lazy" class="product-card__image">
      ${discountBadge}
    </a>

    <button class="product-card__fav ${favActive}" aria-label="Favorilere ekle" data-id="${product.id}">
      <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="${favActive ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="2"><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.6l-1-1a5.5 5.5 0 0 0-7.8 7.8l1 1L12 21l7.8-7.6 1-1a5.5 5.5 0 0 0 0-7.8z"/></svg>
    </button>

    <div class="product-card__body">
      <a href="urun-detay.html?slug=${product.slug}" class="product-card__name">${product.name}</a>
      <p class="product-card__desc">${product.description}</p>

      <div class="product-card__footer">
        <div class="product-card__price">
          ${product.oldPrice ? `<span class="product-card__old-price">${formatPrice(product.oldPrice)}</span>` : ''}
          <span class="product-card__current-price">${formatPrice(product.price)}</span>
        </div>
        <button class="product-card__add-btn" data-id="${product.id}" aria-label="Sepete ekle">
          <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.7 13.4a2 2 0 0 0 2 1.6h9.7a2 2 0 0 0 2-1.6L23 6H6"/></svg>
        </button>
      </div>
    </div>
  `;

  // --- Favori butonu ---
  const favBtn = card.querySelector('.product-card__fav');
  favBtn.addEventListener('click', (e) => {
    e.preventDefault(); // <a> içinde olsaydı yönlendirmeyi engellemek için
    const nowActive = toggleFavorite(product.id);
    favBtn.classList.toggle('active', nowActive);
    favBtn.querySelector('svg').setAttribute('fill', nowActive ? 'currentColor' : 'none');
  });

  // --- Sepete ekle butonu ---
  const addBtn = card.querySelector('.product-card__add-btn');
  addBtn.addEventListener('click', () => {
    addToCart(product);
    addBtn.classList.add('added');
    setTimeout(() => addBtn.classList.remove('added'), 700);
  });

  return card;
}

export function renderProducts(container, list = products) {
  if (!container) return;
  container.innerHTML = '';

  if (list.length === 0) {
    container.innerHTML = `<p class="product-grid__empty">Aradığınız kriterlere uygun ürün bulunamadı.</p>`;
    return;
  }

  list.forEach((product) => {
    container.appendChild(createProductCard(product));
  });
}