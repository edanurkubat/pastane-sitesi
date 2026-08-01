// js/main.js

import { initNavbar } from './modules/navbar.js';
import { initBackToTop } from './modules/backToTop.js';
import { initScrollAnimation } from './modules/scrollAnimation.js';
import { renderCategories } from './modules/categoryRender.js';
import { initCartBadge } from './modules/cartBadge.js';
import { initProductsPage } from './modules/filterSearch.js';
import { initProductDetail } from './modules/productDetail.js';
import { initCartPage } from './modules/cartRender.js';
import { renderTestimonials } from './modules/testimonialRender.js';
import { renderGalleryPreview, renderFullGallery } from './modules/galleryRender.js';
import { renderFaq } from './modules/accordion.js';
import { initContactForm } from './modules/contactForm.js';
import { renderFavoritesPage } from './modules/favoriteRender.js';
import { initThemeToggle } from './modules/themeToggle.js';

document.addEventListener('DOMContentLoaded', () => {
  const currentPage = document.body.dataset.page;

  initThemeToggle();
  initNavbar();
  initBackToTop();
  initCartBadge();

  if (currentPage === 'home') {
    renderCategories();
    renderTestimonials();
    renderGalleryPreview();
  }

  if (currentPage === 'products') {
    initProductsPage();
  }

  if (currentPage === 'product-detail') {
    initProductDetail();
  }

  if (currentPage === 'cart') {
    initCartPage();
  }

  if (currentPage === 'gallery') {
    renderFullGallery();
  }

  if (currentPage === 'faq') {
    renderFaq();
  }

  if (currentPage === 'contact') {
    initContactForm();
  }

  if (currentPage === 'favorites') {
    renderFavoritesPage();
  }

  initScrollAnimation();
});