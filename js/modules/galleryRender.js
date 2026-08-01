// js/modules/galleryRender.js

import { galleryImages } from '../data/gallery.js';

function createGalleryItem(image) {
  const item = document.createElement('div');
  item.className = 'gallery-item reveal';
  item.dataset.reveal = 'up';

  item.innerHTML = `<img src="${image.src}" alt="${image.alt}" loading="lazy">`;

  return item;
}

// Ana sayfa: sadece ilk 6 görsel
export function renderGalleryPreview() {
  const container = document.getElementById('gallery-preview-grid');
  if (!container) return;

  galleryImages.slice(0, 6).forEach((image) => {
    container.appendChild(createGalleryItem(image));
  });
}

// Tam galeri sayfası: tüm görseller
export function renderFullGallery() {
  const container = document.getElementById('gallery-full-grid');
  if (!container) return;

  galleryImages.forEach((image) => {
    container.appendChild(createGalleryItem(image));
  });
}