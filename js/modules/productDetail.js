// js/modules/productDetail.js
// URL'deki ?slug= parametresine göre ilgili ürünü bulup detay sayfasına basar.

import { products } from '../data/products.js';
import { isFavorite, toggleFavorite } from './favorites.js';
import { addToCart } from './cart.js';

function formatPrice(price) {
  return `${price.toLocaleString('tr-TR')} ₺`;
}

function getProductFromUrl() {
  const params = new URLSearchParams(window.location.search);
  const slug = params.get('slug');
  return products.find((p) => p.slug === slug) || null;
}

function renderIngredients(ingredients) {
  return ingredients.map((item) => `<li>${item}</li>`).join('');
}

export function initProductDetail() {
  const container = document.getElementById('product-detail');
  if (!container) return;

  const product = getProductFromUrl();

  // Ürün bulunamazsa (yanlış/eksik slug) kullanıcıya net bir mesaj göster
  if (!product) {
    container.innerHTML = `
      <div class="product-detail__not-found">
        <h2>Ürün bulunamadı</h2>
        <p>Aradığınız ürün kaldırılmış veya bağlantı hatalı olabilir.</p>
        <a href="urunler.html" class="btn btn--primary">Tüm Ürünlere Dön</a>
      </div>
    `;
    return;
  }

  document.title = `${product.name} | Ev'a Pastane`;

  const favActive = isFavorite(product.id) ? 'active' : '';

  container.innerHTML = `
    <div class="product-detail__image">
      <img src="${product.image}" alt="${product.name}" loading="eager">
    </div>

    <div class="product-detail__info">
      <a href="urunler.html?kategori=${product.category}" class="product-detail__category">
        ${product.category}
      </a>

      <h1>${product.name}</h1>

      <div class="product-detail__rating">
        ★★★★★ <span>(${product.rating})</span>
      </div>

      <p class="product-detail__desc">${product.description}</p>

      <div class="product-detail__price">
        ${product.oldPrice ? `<span class="product-detail__old-price">${formatPrice(product.oldPrice)}</span>` : ''}
        <span>${formatPrice(product.price)}</span>
      </div>

      <div class="product-detail__ingredients">
        <h3>İçindekiler</h3>
        <ul>${renderIngredients(product.ingredients)}</ul>
      </div>

      <div class="product-detail__actions">
        <div class="quantity-selector">
          <button id="qty-minus" aria-label="Azalt">−</button>
          <span id="qty-value">1</span>
          <button id="qty-plus" aria-label="Artır">+</button>
        </div>

        <button class="btn btn--primary" id="detail-add-cart">Sepete Ekle</button>

        <button class="product-detail__fav ${favActive}" id="detail-fav-btn" aria-label="Favorilere ekle">
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="${favActive ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="2"><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.6l-1-1a5.5 5.5 0 0 0-7.8 7.8l1 1L12 21l7.8-7.6 1-1a5.5 5.5 0 0 0 0-7.8z"/></svg>
        </button>
      </div>
    </div>
  `;

  // --- Miktar seçici ---
  let quantity = 1;
  const qtyValue = document.getElementById('qty-value');

  document.getElementById('qty-minus').addEventListener('click', () => {
    if (quantity > 1) {
      quantity -= 1;
      qtyValue.textContent = quantity;
    }
  });

  document.getElementById('qty-plus').addEventListener('click', () => {
    quantity += 1;
    qtyValue.textContent = quantity;
  });

  // --- Sepete ekle ---
  document.getElementById('detail-add-cart').addEventListener('click', () => {
    addToCart(product, quantity);
  });

  // --- Favori ---
  const favBtn = document.getElementById('detail-fav-btn');
  favBtn.addEventListener('click', () => {
    const nowActive = toggleFavorite(product.id);
    favBtn.classList.toggle('active', nowActive);
    favBtn.querySelector('svg').setAttribute('fill', nowActive ? 'currentColor' : 'none');
  });
}