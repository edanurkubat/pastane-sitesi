// js/modules/testimonialRender.js

import { testimonials } from '../data/testimonials.js';

function createStarRating(rating) {
  let stars = '';
  for (let i = 1; i <= 5; i++) {
    stars += i <= rating ? '★' : '☆';
  }
  return `<span class="star-rating">${stars}</span>`;
}

function createTestimonialCard(item) {
  const card = document.createElement('div');
  card.className = 'testimonial-card reveal';
  card.dataset.reveal = 'up';

  const initial = item.name.charAt(0).toUpperCase();

  card.innerHTML = `
    ${createStarRating(item.rating)}
    <p class="testimonial-card__comment">"${item.comment}"</p>
    <div class="testimonial-card__author">
      <span class="testimonial-card__avatar">${initial}</span>
      <span class="testimonial-card__name">${item.name}</span>
    </div>
  `;

  return card;
}

export function renderTestimonials() {
  const container = document.getElementById('testimonials-grid');
  if (!container) return;

  testimonials.forEach((item) => {
    container.appendChild(createTestimonialCard(item));
  });
}